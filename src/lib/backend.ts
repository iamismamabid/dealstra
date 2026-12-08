import { DEFAULT_VAULT_LICENSES, getDealBySlug } from "@/data/deals";
import { hashPassword } from "@/lib/auth";
import { getPrisma, isDatabaseConfigured } from "@/lib/prisma";
import { applySelectDiscount, generateLicenseKey } from "@/lib/utils";
import {
  CartItem,
  DealCategory,
  FounderQA,
  PartnerApplication,
  VaultLicense,
} from "@/types/deal";

export interface SafeUser {
  id: string;
  email: string;
  name: string;
  role: string;
  isSelectMember: boolean;
}

interface StoredUser extends SafeUser {
  passwordHash: string;
}

interface MemoryStore {
  seeded: boolean;
  users: StoredUser[];
  licensesByUser: Record<string, VaultLicense[]>;
  applications: PartnerApplication[];
  questionsBySlug: Record<string, FounderQA[]>;
}

const globalForMemory = globalThis as unknown as {
  dealstraMemoryStore?: MemoryStore;
};

async function getMemoryStore(): Promise<MemoryStore> {
  if (!globalForMemory.dealstraMemoryStore) {
    globalForMemory.dealstraMemoryStore = {
      seeded: false,
      users: [],
      licensesByUser: {},
      applications: [],
      questionsBySlug: {},
    };
  }

  const mem = globalForMemory.dealstraMemoryStore;
  if (!mem.seeded) {
    const demoPasswordHash = await hashPassword("Dealstra2026!");
    const demoId = "user-demo-dealstra";
    mem.users.push({
      id: demoId,
      email: "demo@dealstra.io",
      name: "Alex Morgan",
      role: "BUYER",
      isSelectMember: false,
      passwordHash: demoPasswordHash,
    });
    mem.licensesByUser[demoId] = DEFAULT_VAULT_LICENSES.map((l) => ({ ...l }));
    mem.seeded = true;
  }

  return mem;
}

export function getBackendCapabilities() {
  return {
    databaseConnected: isDatabaseConfigured(),
    stripeConfigured: Boolean(process.env.STRIPE_SECRET_KEY),
  };
}

export async function findUserByEmail(email: string): Promise<StoredUser | null> {
  const normalized = email.trim().toLowerCase();
  const prisma = getPrisma();
  if (prisma) {
    const row = await prisma.user.findUnique({ where: { email: normalized } });
    if (!row) return null;
    return {
      id: row.id,
      email: row.email,
      name: row.name,
      role: row.role,
      isSelectMember: row.isSelectMember,
      passwordHash: row.passwordHash,
    };
  }

  const mem = await getMemoryStore();
  return mem.users.find((u) => u.email === normalized) ?? null;
}

export async function findUserById(userId: string): Promise<SafeUser | null> {
  const prisma = getPrisma();
  if (prisma) {
    const row = await prisma.user.findUnique({ where: { id: userId } });
    if (!row) return null;
    return {
      id: row.id,
      email: row.email,
      name: row.name,
      role: row.role,
      isSelectMember: row.isSelectMember,
    };
  }

  const mem = await getMemoryStore();
  const user = mem.users.find((u) => u.id === userId);
  if (!user) return null;
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    isSelectMember: user.isSelectMember,
  };
}

export async function createUserAccount(input: {
  email: string;
  name: string;
  passwordHash: string;
}): Promise<SafeUser> {
  const normalized = input.email.trim().toLowerCase();
  const prisma = getPrisma();
  if (prisma) {
    const created = await prisma.user.create({
      data: {
        email: normalized,
        name: input.name.trim(),
        passwordHash: input.passwordHash,
        role: "BUYER",
        isSelectMember: false,
      },
    });
    return {
      id: created.id,
      email: created.email,
      name: created.name,
      role: created.role,
      isSelectMember: created.isSelectMember,
    };
  }

  const mem = await getMemoryStore();
  const newUser: StoredUser = {
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    email: normalized,
    name: input.name.trim(),
    role: "BUYER",
    isSelectMember: false,
    passwordHash: input.passwordHash,
  };
  mem.users.push(newUser);
  mem.licensesByUser[newUser.id] = [];

  return {
    id: newUser.id,
    email: newUser.email,
    name: newUser.name,
    role: newUser.role,
    isSelectMember: newUser.isSelectMember,
  };
}

export async function toggleUserSelectMembership(userId: string): Promise<boolean> {
  const prisma = getPrisma();
  if (prisma) {
    const existing = await prisma.user.findUnique({ where: { id: userId } });
    if (!existing) return false;
    const updated = await prisma.user.update({
      where: { id: userId },
      data: { isSelectMember: !existing.isSelectMember },
    });
    return updated.isSelectMember;
  }

  const mem = await getMemoryStore();
  const user = mem.users.find((u) => u.id === userId);
  if (!user) return false;
  user.isSelectMember = !user.isSelectMember;
  return user.isSelectMember;
}

export async function listUserLicenses(userId: string): Promise<VaultLicense[]> {
  const prisma = getPrisma();
  if (prisma) {
    const rows = await prisma.vaultLicense.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
    return rows.map((row) => {
      const deal = getDealBySlug(row.dealSlug);
      return {
        id: row.id,
        dealSlug: row.dealSlug,
        dealName: row.dealName,
        category: row.category as DealCategory,
        tierName: row.tierName,
        pricePaid: row.pricePaid,
        retailAnnualValue: row.retailAnnualValue,
        licenseKey: row.licenseKey,
        purchasedAt: row.purchasedAt,
        escrowDaysTotal: row.escrowDaysTotal,
        escrowDaysRemaining: row.escrowDaysRemaining,
        status: row.status === "refunded" ? "refunded" : "active",
        refundReason: row.refundReason ?? undefined,
        refundedAt: row.refundedAt ?? undefined,
        redeemed: row.redeemed,
        redemptionSteps: deal?.redemptionSteps ?? [],
      };
    });
  }

  const mem = await getMemoryStore();
  return mem.licensesByUser[userId] ?? [];
}

export async function mintLicensesForUser(input: {
  userId?: string | null;
  items: CartItem[];
  isSelectMember: boolean;
  stripeSessionId?: string;
}): Promise<VaultLicense[]> {
  const minted: VaultLicense[] = [];
  const escrowDays = input.isSelectMember ? 90 : 60;
  const today = new Date().toISOString().slice(0, 10);

  input.items.forEach((item, idx) => {
    const deal = getDealBySlug(item.dealSlug);
    const tier = deal?.tiers.find((t) => t.id === item.tierId);
    if (!deal || !tier) return;

    const qty = Math.max(1, Math.min(10, Number(item.quantity) || 1));
    for (let q = 0; q < qty; q++) {
      const unitPaid = applySelectDiscount(tier.price, input.isSelectMember);
      minted.push({
        id: `lic-${Date.now()}-${idx}-${q}-${Math.random().toString(36).slice(2, 6)}`,
        dealSlug: deal.slug,
        dealName: deal.name,
        category: deal.category,
        tierName: tier.name,
        pricePaid: unitPaid,
        retailAnnualValue: tier.retailAnnualValue,
        licenseKey: generateLicenseKey(deal.slug, idx * 31 + q + minted.length),
        purchasedAt: today,
        escrowDaysTotal: escrowDays,
        escrowDaysRemaining: escrowDays,
        status: "active",
        redeemed: false,
        redemptionSteps: deal.redemptionSteps,
      });
    }
  });

  if (minted.length === 0 || !input.userId) {
    return minted;
  }

  const prisma = getPrisma();
  if (prisma) {
    const createdRows: VaultLicense[] = [];
    for (const lic of minted) {
      const row = await prisma.vaultLicense.create({
        data: {
          userId: input.userId,
          dealSlug: lic.dealSlug,
          dealName: lic.dealName,
          category: lic.category,
          tierName: lic.tierName,
          pricePaid: lic.pricePaid,
          retailAnnualValue: lic.retailAnnualValue,
          licenseKey: lic.licenseKey,
          purchasedAt: lic.purchasedAt,
          escrowDaysTotal: lic.escrowDaysTotal,
          escrowDaysRemaining: lic.escrowDaysRemaining,
          status: "active",
          redeemed: false,
          stripeSessionId: input.stripeSessionId,
        },
      });
      createdRows.push({ ...lic, id: row.id });
    }
    return createdRows;
  }

  const mem = await getMemoryStore();
  mem.licensesByUser[input.userId] = [
    ...minted,
    ...(mem.licensesByUser[input.userId] ?? []),
  ];
  return minted;
}

export async function updateUserLicense(input: {
  userId: string;
  licenseId: string;
  action: "toggle_redeem" | "refund";
  refundReason?: string;
}): Promise<VaultLicense | null> {
  const prisma = getPrisma();
  if (prisma) {
    const existing = await prisma.vaultLicense.findFirst({
      where: { id: input.licenseId, userId: input.userId },
    });
    if (!existing) return null;

    const updated =
      input.action === "toggle_redeem"
        ? await prisma.vaultLicense.update({
            where: { id: existing.id },
            data: { redeemed: !existing.redeemed },
          })
        : await prisma.vaultLicense.update({
            where: { id: existing.id },
            data: {
              status: "refunded",
              refundReason: input.refundReason || "Escrow instant refund",
              refundedAt: new Date().toISOString().slice(0, 10),
            },
          });

    const deal = getDealBySlug(updated.dealSlug);
    return {
      id: updated.id,
      dealSlug: updated.dealSlug,
      dealName: updated.dealName,
      category: updated.category as DealCategory,
      tierName: updated.tierName,
      pricePaid: updated.pricePaid,
      retailAnnualValue: updated.retailAnnualValue,
      licenseKey: updated.licenseKey,
      purchasedAt: updated.purchasedAt,
      escrowDaysTotal: updated.escrowDaysTotal,
      escrowDaysRemaining: updated.escrowDaysRemaining,
      status: updated.status === "refunded" ? "refunded" : "active",
      refundReason: updated.refundReason ?? undefined,
      refundedAt: updated.refundedAt ?? undefined,
      redeemed: updated.redeemed,
      redemptionSteps: deal?.redemptionSteps ?? [],
    };
  }

  const mem = await getMemoryStore();
  const list = mem.licensesByUser[input.userId] ?? [];
  const target = list.find((l) => l.id === input.licenseId);
  if (!target) return null;

  if (input.action === "toggle_redeem") {
    target.redeemed = !target.redeemed;
  } else {
    target.status = "refunded";
    target.refundReason = input.refundReason || "Escrow instant refund";
    target.refundedAt = new Date().toISOString().slice(0, 10);
  }
  return target;
}

export async function listPartnerApplications(userId?: string | null): Promise<PartnerApplication[]> {
  const prisma = getPrisma();
  if (prisma) {
    const rows = await prisma.partnerApplication.findMany({
      where: userId ? { userId } : undefined,
      orderBy: { createdAt: "desc" },
      take: 20,
    });
    return rows.map((row) => ({
      id: row.referenceId,
      submittedAt: row.createdAt.toISOString().slice(0, 10),
      productName: row.productName,
      websiteUrl: row.websiteUrl,
      category: row.category as DealCategory,
      currentMrr: row.currentMrr,
      proposedTierPrice: row.proposedTierPrice,
      allocationCap: row.allocationCap,
      supportSla: row.supportSla,
      compliance: JSON.parse(row.complianceJson) as string[],
      founderName: row.founderName,
      founderEmail: row.founderEmail,
      status: "Under Dossier Review",
    }));
  }

  const mem = await getMemoryStore();
  return mem.applications;
}

export async function createPartnerApplicationRecord(
  app: Omit<PartnerApplication, "id" | "submittedAt" | "status">,
  userId?: string | null
): Promise<PartnerApplication> {
  const referenceId = `DLS-APP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const today = new Date().toISOString().slice(0, 10);

  const prisma = getPrisma();
  if (prisma) {
    await prisma.partnerApplication.create({
      data: {
        referenceId,
        userId: userId ?? null,
        productName: app.productName,
        websiteUrl: app.websiteUrl,
        category: app.category,
        currentMrr: app.currentMrr,
        proposedTierPrice: app.proposedTierPrice,
        allocationCap: app.allocationCap,
        supportSla: app.supportSla,
        complianceJson: JSON.stringify(app.compliance),
        founderName: app.founderName,
        founderEmail: app.founderEmail,
      },
    });
  } else {
    const mem = await getMemoryStore();
    mem.applications.unshift({
      ...app,
      id: referenceId,
      submittedAt: today,
      status: "Under Dossier Review",
    });
  }

  return {
    ...app,
    id: referenceId,
    submittedAt: today,
    status: "Under Dossier Review",
  };
}

export async function listDealQuestions(slug: string): Promise<FounderQA[]> {
  const prisma = getPrisma();
  if (prisma) {
    const rows = await prisma.dealQuestion.findMany({
      where: { dealSlug: slug },
      orderBy: { createdAt: "desc" },
    });
    return rows.map((row) => ({
      id: row.id,
      questionAuthor: row.questionAuthor,
      questionRole: row.questionRole,
      question: row.question,
      askedAt: row.createdAt.toISOString().slice(0, 10),
      answer: row.answer ?? undefined,
      answeredAt: row.answeredAt ?? undefined,
    }));
  }

  const mem = await getMemoryStore();
  return mem.questionsBySlug[slug] ?? [];
}

export async function createDealQuestionRecord(input: {
  slug: string;
  userId?: string | null;
  author: string;
  role: string;
  question: string;
}): Promise<FounderQA> {
  const today = new Date().toISOString().slice(0, 10);
  const prisma = getPrisma();
  if (prisma) {
    const row = await prisma.dealQuestion.create({
      data: {
        dealSlug: input.slug,
        userId: input.userId ?? null,
        questionAuthor: input.author.trim() || "Verified Member",
        questionRole: input.role.trim() || "Dealstra Buyer",
        question: input.question.trim(),
      },
    });
    return {
      id: row.id,
      questionAuthor: row.questionAuthor,
      questionRole: row.questionRole,
      question: row.question,
      askedAt: today,
    };
  }

  const mem = await getMemoryStore();
  const entry: FounderQA = {
    id: `qa-db-${Date.now()}`,
    questionAuthor: input.author.trim() || "Verified Member",
    questionRole: input.role.trim() || "Dealstra Buyer",
    question: input.question.trim(),
    askedAt: today,
  };
  mem.questionsBySlug[input.slug] = [entry, ...(mem.questionsBySlug[input.slug] ?? [])];
  return entry;
}
