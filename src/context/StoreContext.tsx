"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { DEFAULT_VAULT_LICENSES, getDealBySlug } from "@/data/deals";
import { applySelectDiscount, generateLicenseKey } from "@/lib/utils";
import {
  CartItem,
  FounderQA,
  PartnerApplication,
  ToastItem,
  VaultLicense,
} from "@/types/deal";

type ThemeMode = "light" | "dark";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: string;
  isSelectMember: boolean;
}

export interface BackendCapabilities {
  databaseConnected: boolean;
  stripeConfigured: boolean;
}

export interface CheckoutResult {
  mode: "stripe" | "escrow_demo";
  url?: string;
  licenses?: VaultLicense[];
  error?: string;
}

interface PersistedSnapshot {
  theme: ThemeMode;
  cart: CartItem[];
  vaultLicenses: VaultLicense[];
  isSelectMember: boolean;
  compareSlugs: string[];
  savedSlugs: string[];
  partnerApplications: PartnerApplication[];
  customQuestions: Record<string, FounderQA[]>;
}

interface StoreContextValue {
  theme: ThemeMode;
  mounted: boolean;
  toggleTheme: () => void;

  user: AuthUser | null;
  authLoading: boolean;
  capabilities: BackendCapabilities;
  refreshAuth: () => Promise<void>;
  logout: () => Promise<void>;

  cart: CartItem[];
  cartCount: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (dealSlug: string, tierId: string, openDrawer?: boolean) => void;
  removeFromCart: (dealSlug: string, tierId: string) => void;
  updateQuantity: (dealSlug: string, tierId: string, quantity: number) => void;
  clearCart: () => void;
  checkout: () => Promise<CheckoutResult>;

  vaultLicenses: VaultLicense[];
  toggleRedeemLicense: (licenseId: string) => Promise<void>;
  refundLicense: (licenseId: string, reason: string) => Promise<void>;

  isSelectMember: boolean;
  toggleSelectMember: () => Promise<void>;

  compareSlugs: string[];
  toggleCompare: (slug: string) => void;
  clearCompare: () => void;
  compareModalOpen: boolean;
  setCompareModalOpen: (open: boolean) => void;

  savedSlugs: string[];
  toggleSaved: (slug: string) => void;

  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;

  partnerApplications: PartnerApplication[];
  submitPartnerApplication: (
    app: Omit<PartnerApplication, "id" | "submittedAt" | "status">
  ) => Promise<PartnerApplication>;

  customQuestions: Record<string, FounderQA[]>;
  addDealQuestion: (slug: string, author: string, role: string, question: string) => Promise<void>;

  toasts: ToastItem[];
  pushToast: (title: string, description?: string, tone?: ToastItem["tone"]) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  theme: "dealstra_theme",
  cart: "dealstra_cart_v1",
  vault: "dealstra_vault_v1",
  select: "dealstra_select_v1",
  compare: "dealstra_compare_v1",
  saved: "dealstra_saved_v1",
  partners: "dealstra_partners_v1",
  questions: "dealstra_qa_v1",
};

const SERVER_SNAPSHOT: PersistedSnapshot = {
  theme: "light",
  cart: [],
  vaultLicenses: DEFAULT_VAULT_LICENSES,
  isSelectMember: false,
  compareSlugs: [],
  savedSlugs: ["veltrix-ai", "aegisvault"],
  partnerApplications: [],
  customQuestions: {},
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

let clientSnapshot: PersistedSnapshot | null = null;
const listeners = new Set<() => void>();

function initClientSnapshot(): PersistedSnapshot {
  if (clientSnapshot) return clientSnapshot;
  const storedTheme = window.localStorage.getItem(STORAGE_KEYS.theme) as ThemeMode | null;
  const resolvedTheme: ThemeMode = storedTheme === "dark" ? "dark" : "light";

  clientSnapshot = {
    theme: resolvedTheme,
    cart: readStorage<CartItem[]>(STORAGE_KEYS.cart, []),
    vaultLicenses: readStorage<VaultLicense[]>(STORAGE_KEYS.vault, DEFAULT_VAULT_LICENSES),
    isSelectMember: readStorage<boolean>(STORAGE_KEYS.select, false),
    compareSlugs: readStorage<string[]>(STORAGE_KEYS.compare, []),
    savedSlugs: readStorage<string[]>(STORAGE_KEYS.saved, ["veltrix-ai", "aegisvault"]),
    partnerApplications: readStorage<PartnerApplication[]>(STORAGE_KEYS.partners, []),
    customQuestions: readStorage<Record<string, FounderQA[]>>(STORAGE_KEYS.questions, {}),
  };
  return clientSnapshot;
}

function getClientSnapshot(): PersistedSnapshot {
  return initClientSnapshot();
}

function getServerSnapshot(): PersistedSnapshot {
  return SERVER_SNAPSHOT;
}

function subscribeStore(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function updatePersistedSnapshot(
  updater: (prev: PersistedSnapshot) => PersistedSnapshot
): PersistedSnapshot {
  const prev = initClientSnapshot();
  const next = updater(prev);
  clientSnapshot = next;

  try {
    window.localStorage.setItem(STORAGE_KEYS.theme, next.theme);
    window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(next.cart));
    window.localStorage.setItem(STORAGE_KEYS.vault, JSON.stringify(next.vaultLicenses));
    window.localStorage.setItem(STORAGE_KEYS.select, JSON.stringify(next.isSelectMember));
    window.localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(next.compareSlugs));
    window.localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(next.savedSlugs));
    window.localStorage.setItem(STORAGE_KEYS.partners, JSON.stringify(next.partnerApplications));
    window.localStorage.setItem(STORAGE_KEYS.questions, JSON.stringify(next.customQuestions));
  } catch {
    // Ignore storage quota issues cleanly
  }

  document.documentElement.classList.toggle("dark", next.theme === "dark");
  listeners.forEach((l) => l());
  return next;
}

const emptySubscribe = () => () => {};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const store = useSyncExternalStore(
    subscribeStore,
    getClientSnapshot,
    getServerSnapshot
  );

  const [user, setUser] = useState<AuthUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [capabilities, setCapabilities] = useState<BackendCapabilities>({
    databaseConnected: false,
    stripeConfigured: false,
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", store.theme === "dark");
  }, [store.theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const refreshAuth = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as {
        user: AuthUser | null;
        capabilities?: BackendCapabilities;
      };
      if (data.capabilities) {
        setCapabilities(data.capabilities);
      }
      setUser(data.user);

      if (data.user) {
        updatePersistedSnapshot((prev) => ({
          ...prev,
          isSelectMember: data.user!.isSelectMember,
        }));

        const [vaultRes, appsRes] = await Promise.all([
          fetch("/api/vault", { cache: "no-store" }),
          fetch("/api/partners/applications", { cache: "no-store" }),
        ]);

        if (vaultRes.ok) {
          const vaultData = (await vaultRes.json()) as { licenses?: VaultLicense[] };
          if (Array.isArray(vaultData.licenses)) {
            updatePersistedSnapshot((prev) => ({
              ...prev,
              vaultLicenses: vaultData.licenses!,
            }));
          }
        }
        if (appsRes.ok) {
          const appsData = (await appsRes.json()) as {
            applications?: PartnerApplication[];
          };
          if (Array.isArray(appsData.applications)) {
            updatePersistedSnapshot((prev) => ({
              ...prev,
              partnerApplications: appsData.applications!,
            }));
          }
        }
      }
    } catch {
      // Keep local fallback gracefully
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (active) {
        void refreshAuth();
      }
    });
    return () => {
      active = false;
    };
  }, [refreshAuth]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, description?: string, tone: ToastItem["tone"] = "emerald") => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    },
    []
  );

  const logout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Ignore network errors
    }
    setUser(null);
    updatePersistedSnapshot((prev) => ({
      ...prev,
      vaultLicenses: DEFAULT_VAULT_LICENSES,
    }));
    pushToast("Signed out", "Switched back to guest Vault preview.", "neutral");
  }, [pushToast]);

  const toggleTheme = useCallback(() => {
    updatePersistedSnapshot((prev) => ({
      ...prev,
      theme: prev.theme === "light" ? "dark" : "light",
    }));
  }, []);

  const addToCart = useCallback(
    (dealSlug: string, tierId: string, openDrawer = true) => {
      const deal = getDealBySlug(dealSlug);
      const tier = deal?.tiers.find((t) => t.id === tierId);
      if (!deal || !tier) return;

      updatePersistedSnapshot((prev) => {
        const existing = prev.cart.find((i) => i.dealSlug === dealSlug && i.tierId === tierId);
        const nextCart = existing
          ? prev.cart.map((i) =>
              i.dealSlug === dealSlug && i.tierId === tierId
                ? { ...i, quantity: i.quantity + 1 }
                : i
            )
          : [...prev.cart, { dealSlug, tierId, quantity: 1 }];
        return { ...prev, cart: nextCart };
      });

      if (openDrawer) {
        setCartOpen(true);
      }
      pushToast(
        `Added ${deal.name}`,
        `${tier.name} added to your escrow-protected bag.`,
        "emerald"
      );
    },
    [pushToast]
  );

  const removeFromCart = useCallback((dealSlug: string, tierId: string) => {
    updatePersistedSnapshot((prev) => ({
      ...prev,
      cart: prev.cart.filter((i) => !(i.dealSlug === dealSlug && i.tierId === tierId)),
    }));
  }, []);

  const updateQuantity = useCallback((dealSlug: string, tierId: string, quantity: number) => {
    updatePersistedSnapshot((prev) => ({
      ...prev,
      cart:
        quantity <= 0
          ? prev.cart.filter((i) => !(i.dealSlug === dealSlug && i.tierId === tierId))
          : prev.cart.map((i) =>
              i.dealSlug === dealSlug && i.tierId === tierId ? { ...i, quantity } : i
            ),
    }));
  }, []);

  const clearCart = useCallback(() => {
    updatePersistedSnapshot((prev) => ({ ...prev, cart: [] }));
  }, []);

  const checkout = useCallback(async (): Promise<CheckoutResult> => {
    const current = initClientSnapshot();
    if (current.cart.length === 0) {
      return { mode: "escrow_demo", error: "Your bag is empty." };
    }

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: current.cart,
          isSelectMember: current.isSelectMember,
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as CheckoutResult;
        if (data.mode === "stripe" && data.url) {
          window.location.assign(data.url);
          return data;
        }
        if (data.mode === "escrow_demo" && Array.isArray(data.licenses)) {
          updatePersistedSnapshot((prev) => ({
            ...prev,
            vaultLicenses: [...data.licenses!, ...prev.vaultLicenses],
            cart: [],
          }));
          const count = data.licenses.length;
          const escrowDays = current.isSelectMember ? 90 : 60;
          pushToast(
            `${count} Lifetime ${count === 1 ? "License" : "Licenses"} Minted`,
            `Secured with ${escrowDays}-day Escrow Protection in your Vault.`,
            "emerald"
          );
          return data;
        }
      }
    } catch {
      // Fall back to deterministic local minting if offline
    }

    const minted: VaultLicense[] = [];
    const escrowDays = current.isSelectMember ? 90 : 60;
    const today = new Date().toISOString().slice(0, 10);

    current.cart.forEach((item, idx) => {
      const deal = getDealBySlug(item.dealSlug);
      const tier = deal?.tiers.find((t) => t.id === item.tierId);
      if (!deal || !tier) return;

      for (let q = 0; q < item.quantity; q++) {
        const unitPaid = applySelectDiscount(tier.price, current.isSelectMember);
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

    if (minted.length > 0) {
      updatePersistedSnapshot((prev) => ({
        ...prev,
        vaultLicenses: [...minted, ...prev.vaultLicenses],
        cart: [],
      }));
      pushToast(
        `${minted.length} Lifetime ${minted.length === 1 ? "License" : "Licenses"} Minted`,
        `Secured with ${escrowDays}-day Escrow Protection in your Vault.`,
        "emerald"
      );
    }

    return { mode: "escrow_demo", licenses: minted };
  }, [pushToast]);

  const toggleRedeemLicense = useCallback(
    async (licenseId: string) => {
      let toggledDeal = "";
      let nextRedeemed = false;

      if (user) {
        try {
          await fetch("/api/vault", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ licenseId, action: "toggle_redeem" }),
          });
        } catch {
          // Proceed with local update
        }
      }

      updatePersistedSnapshot((prev) => ({
        ...prev,
        vaultLicenses: prev.vaultLicenses.map((lic) => {
          if (lic.id !== licenseId) return lic;
          toggledDeal = lic.dealName;
          nextRedeemed = !lic.redeemed;
          return { ...lic, redeemed: nextRedeemed };
        }),
      }));

      if (toggledDeal) {
        pushToast(
          nextRedeemed ? `${toggledDeal} marked redeemed` : `${toggledDeal} marked unredeemed`,
          nextRedeemed ? "Workspace entitlement recorded in Vault." : undefined,
          "neutral"
        );
      }
    },
    [pushToast, user]
  );

  const refundLicense = useCallback(
    async (licenseId: string, reason: string) => {
      const today = new Date().toISOString().slice(0, 10);
      let refundedDeal = "";
      let refundedAmount = 0;

      if (user) {
        try {
          await fetch("/api/vault", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ licenseId, action: "refund", refundReason: reason }),
          });
        } catch {
          // Proceed with local update
        }
      }

      updatePersistedSnapshot((prev) => ({
        ...prev,
        vaultLicenses: prev.vaultLicenses.map((lic) => {
          if (lic.id !== licenseId) return lic;
          refundedDeal = lic.dealName;
          refundedAmount = lic.pricePaid;
          return {
            ...lic,
            status: "refunded",
            refundReason: reason,
            refundedAt: today,
          };
        }),
      }));

      if (refundedDeal) {
        pushToast(
          `Escrow refund issued ($${refundedAmount})`,
          `${refundedDeal} refunded directly to original payment method.`,
          "emerald"
        );
      }
    },
    [pushToast, user]
  );

  const toggleSelectMember = useCallback(async () => {
    if (user) {
      try {
        const res = await fetch("/api/membership", { method: "POST" });
        if (res.ok) {
          const data = (await res.json()) as { isSelectMember: boolean };
          setUser((prev) => (prev ? { ...prev, isSelectMember: data.isSelectMember } : null));
        }
      } catch {
        // Fallback locally
      }
    }

    const next = updatePersistedSnapshot((prev) => ({
      ...prev,
      isSelectMember: !prev.isSelectMember,
    })).isSelectMember;

    pushToast(
      next ? "Dealstra Select Activated" : "Dealstra Select Paused",
      next
        ? "10% discount & 90-day Escrow window now live storewide."
        : "Standard 60-day Escrow pricing restored.",
      next ? "gold" : "neutral"
    );
  }, [pushToast, user]);

  const toggleCompare = useCallback(
    (slug: string) => {
      const current = initClientSnapshot();
      const exists = current.compareSlugs.includes(slug);
      if (!exists && current.compareSlugs.length >= 3) {
        pushToast(
          "Comparison tray full (max 3)",
          "Remove one tool from the comparison bar to add another.",
          "neutral"
        );
        return;
      }

      updatePersistedSnapshot((prev) => ({
        ...prev,
        compareSlugs: exists
          ? prev.compareSlugs.filter((s) => s !== slug)
          : [...prev.compareSlugs, slug],
      }));

      if (!exists) {
        const deal = getDealBySlug(slug);
        if (deal) {
          pushToast(`Added ${deal.name} to compare`, "Select up to 3 tools side-by-side.", "neutral");
        }
      }
    },
    [pushToast]
  );

  const clearCompare = useCallback(() => {
    updatePersistedSnapshot((prev) => ({ ...prev, compareSlugs: [] }));
    setCompareModalOpen(false);
  }, []);

  const toggleSaved = useCallback(
    (slug: string) => {
      const exists = initClientSnapshot().savedSlugs.includes(slug);
      updatePersistedSnapshot((prev) => ({
        ...prev,
        savedSlugs: exists
          ? prev.savedSlugs.filter((s) => s !== slug)
          : [...prev.savedSlugs, slug],
      }));
      const deal = getDealBySlug(slug);
      if (deal) {
        pushToast(
          exists ? `Removed ${deal.name} from saved` : `Saved ${deal.name}`,
          exists ? undefined : "Filter by Saved in the catalog anytime.",
          "neutral"
        );
      }
    },
    [pushToast]
  );

  const submitPartnerApplication = useCallback(
    async (
      app: Omit<PartnerApplication, "id" | "submittedAt" | "status">
    ): Promise<PartnerApplication> => {
      let created: PartnerApplication = {
        ...app,
        id: `DLS-APP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        submittedAt: new Date().toISOString().slice(0, 10),
        status: "Under Dossier Review",
      };

      try {
        const res = await fetch("/api/partners/applications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(app),
        });
        if (res.ok) {
          const data = (await res.json()) as { application?: PartnerApplication };
          if (data.application) created = data.application;
        }
      } catch {
        // Fallback locally
      }

      updatePersistedSnapshot((prev) => ({
        ...prev,
        partnerApplications: [created, ...prev.partnerApplications],
      }));
      pushToast(
        "Partner Dossier Submitted",
        `Reference ${created.id} logged for Dealstra Audit Committee.`,
        "emerald"
      );
      return created;
    },
    [pushToast]
  );

  const addDealQuestion = useCallback(
    async (slug: string, author: string, role: string, question: string) => {
      let entry: FounderQA = {
        id: `qa-user-${Date.now()}`,
        questionAuthor: author.trim() || user?.name || "Verified Member",
        questionRole: role.trim() || "Dealstra Buyer",
        question: question.trim(),
        askedAt: new Date().toISOString().slice(0, 10),
      };

      try {
        const res = await fetch(`/api/deals/${slug}/questions`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ author, role, question }),
        });
        if (res.ok) {
          const data = (await res.json()) as { question?: FounderQA };
          if (data.question) entry = data.question;
        }
      } catch {
        // Fallback locally
      }

      updatePersistedSnapshot((prev) => ({
        ...prev,
        customQuestions: {
          ...prev.customQuestions,
          [slug]: [entry, ...(prev.customQuestions[slug] ?? [])],
        },
      }));
      pushToast(
        "Question posted to Founder Thread",
        "Founders typically reply within 4 business hours.",
        "emerald"
      );
    },
    [pushToast, user]
  );

  const cartCount = store.cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        theme: store.theme,
        mounted,
        toggleTheme,
        user,
        authLoading,
        capabilities,
        refreshAuth,
        logout,
        cart: store.cart,
        cartCount,
        cartOpen,
        setCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        checkout,
        vaultLicenses: store.vaultLicenses,
        toggleRedeemLicense,
        refundLicense,
        isSelectMember: store.isSelectMember,
        toggleSelectMember,
        compareSlugs: store.compareSlugs,
        toggleCompare,
        clearCompare,
        compareModalOpen,
        setCompareModalOpen,
        savedSlugs: store.savedSlugs,
        toggleSaved,
        commandOpen,
        setCommandOpen,
        partnerApplications: store.partnerApplications,
        submitPartnerApplication,
        customQuestions: store.customQuestions,
        addDealQuestion,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
