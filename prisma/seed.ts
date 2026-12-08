import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = "demo@dealstra.io";
  const passwordHash = await bcrypt.hash("Dealstra2026!", 10);

  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: "Alex Morgan",
      passwordHash,
      role: "BUYER",
      isSelectMember: false,
    },
  });

  await prisma.vaultLicense.upsert({
    where: { licenseKey: "DLS-CHRO-94F2-88K1" },
    update: {},
    create: {
      userId: user.id,
      dealSlug: "chronicle-studio",
      dealName: "Chronicle Studio",
      category: "Design & Creative",
      tierName: "Tier 2 · Studio",
      pricePaid: 139,
      retailAnnualValue: 1152,
      licenseKey: "DLS-CHRO-94F2-88K1",
      purchasedAt: "2026-11-26",
      escrowDaysTotal: 60,
      escrowDaysRemaining: 48,
      status: "active",
      redeemed: true,
    },
  });

  await prisma.vaultLicense.upsert({
    where: { licenseKey: "DLS-PULS-41M9-77X4" },
    update: {},
    create: {
      userId: user.id,
      dealSlug: "pulsegrid",
      dealName: "PulseGrid",
      category: "Analytics & Ops",
      tierName: "Tier 1 · Product Core",
      pricePaid: 59,
      retailAnnualValue: 468,
      licenseKey: "DLS-PULS-41M9-77X4",
      purchasedAt: "2026-12-03",
      escrowDaysTotal: 60,
      escrowDaysRemaining: 55,
      status: "active",
      redeemed: false,
    },
  });

  console.log("Seeded demo buyer account:", email);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
