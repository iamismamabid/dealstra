export type DealCategory =
  | "AI & Automation"
  | "Developer & API"
  | "Design & Creative"
  | "Revenue & CRM"
  | "Analytics & Ops"
  | "Security & Compliance";

export type MockupType =
  | "workflow-canvas"
  | "executive-docs"
  | "analytics-pulse"
  | "design-tokens"
  | "security-compliance"
  | "crm-pipeline"
  | "api-trace"
  | "email-deliverability"
  | "form-funnel"
  | "knowledge-graph"
  | "concierge-desk"
  | "interactive-demo";

export interface DealTier {
  id: string;
  name: string;
  tagline: string;
  price: number;
  retailAnnualValue: number;
  recommended?: boolean;
  seats: string;
  highlights: string[];
  limits: Record<string, string>;
  partnerCheckoutUrl?: string;
}

export interface VettingAudit {
  auditId: string;
  overallScore: number;
  auditedAt: string;
  uptimeSla: string;
  runwayStatus: string;
  complianceBadges: string[];
  pillars: {
    codeAndUptime: number;
    founderKyc: number;
    financialRunway: number;
    securityPrivacy: number;
    productVelocity: number;
  };
  auditorNote: string;
  founder: {
    name: string;
    role: string;
    location: string;
    previousExits: string;
    verifiedHandle: string;
    initials: string;
  };
}

export interface DealReview {
  id: string;
  author: string;
  role: string;
  company: string;
  tierPurchased: string;
  monthsUsed: number;
  rating: number;
  headline: string;
  body: string;
  helpfulCount: number;
}

export interface FounderQA {
  id: string;
  questionAuthor: string;
  questionRole: string;
  question: string;
  askedAt: string;
  answer?: string;
  answeredAt?: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  summary: string;
  tag: "Feature" | "Security" | "Performance";
}

export interface Deal {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: DealCategory;
  mockupType: MockupType;
  coverImage: string;
  galleryImages?: string[];
  heroMetric: string;
  accentHex: string;
  spotlight?: boolean;
  editorsChoice?: boolean;
  isSample?: boolean;
  partnerCheckoutUrl?: string;
  partnerPromoCode?: string;
  monthlyPerSeatPrice: number;
  remainingAllocation: number;
  totalAllocation: number;
  buyersCount: number;
  redemptionSteps: string[];
  tiers: DealTier[];
  audit: VettingAudit;
  reviews: DealReview[];
  qa: FounderQA[];
  changelog: ChangelogEntry[];
}

export interface CartItem {
  dealSlug: string;
  tierId: string;
  quantity: number;
}

export interface VaultLicense {
  id: string;
  dealSlug: string;
  dealName: string;
  category: DealCategory;
  tierName: string;
  pricePaid: number;
  retailAnnualValue: number;
  licenseKey: string;
  purchasedAt: string;
  escrowDaysTotal: number;
  escrowDaysRemaining: number;
  status: "active" | "refunded";
  refundReason?: string;
  refundedAt?: string;
  redeemed: boolean;
  redemptionSteps: string[];
}

export interface PartnerApplication {
  id: string;
  submittedAt: string;
  productName: string;
  websiteUrl: string;
  category: DealCategory;
  currentMrr: string;
  proposedTierPrice: number;
  allocationCap: number;
  supportSla: string;
  compliance: string[];
  founderName: string;
  founderEmail: string;
  status: "Under Dossier Review";
}

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone?: "emerald" | "gold" | "neutral";
}
