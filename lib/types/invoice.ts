// Types pour le système de facturation

export type InvoiceStatus = 
  | "brouillon" 
  | "emise" 
  | "payee" 
  | "partiellement_payee" 
  | "en_retard" 
  | "avoir"

export type PaymentStatus = 
  | "non_paye" 
  | "partiellement_paye" 
  | "paye"

export type PaymentMethod = 
  | "stripe" 
  | "virement" 
  | "cheque" 
  | "especes" 
  | "autre"

export type PaymentStatusDetail = 
  | "pending" 
  | "completed" 
  | "failed" 
  | "cancelled" 
  | "refunded"

export interface InvoiceItem {
  id: string
  description: string
  quantity: number
  unitPrice: number
  total: number
  taxRate?: number
  taxAmount?: number
}

export interface Invoice {
  id: string
  number: string
  clientId: string
  client: {
    id: string
    name: string
    email: string
    company?: string
    address?: {
      street: string
      city: string
      postalCode: string
      country: string
    }
    vatNumber?: string
  }
  amount: number
  taxAmount: number
  totalAmount: number
  status: InvoiceStatus
  paymentStatus: PaymentStatus
  dueDate: string
  createdAt: string
  updatedAt: string
  sentAt?: string
  paidAt?: string
  items: InvoiceItem[]
  notes?: string
  terms?: string
  discount?: {
    type: "percentage" | "fixed"
    value: number
    description?: string
  }
  // Numérotation
  numberingConfig: {
    prefix: string
    year: string
    sequence: number
    format: string
  }
  // Paiements
  payments: Payment[]
  // Acomptes
  deposits?: Deposit[]
  // Échéances
  installments?: Installment[]
}

export interface Payment {
  id: string
  invoiceId: string
  amount: number
  date: string
  method: PaymentMethod
  status: PaymentStatusDetail
  stripePaymentIntentId?: string
  reference?: string
  notes?: string
  createdAt: string
}

export interface Deposit {
  id: string
  invoiceId: string
  amount: number
  percentage?: number
  dueDate: string
  description?: string
  paid: boolean
  paidAt?: string
  createdAt: string
}

export interface Installment {
  id: string
  invoiceId: string
  amount: number
  dueDate: string
  description?: string
  paid: boolean
  paidAt?: string
  createdAt: string
}

export interface CreditNote {
  id: string
  number: string
  invoiceId: string
  clientId: string
  amount: number
  reason: string
  status: "draft" | "sent" | "applied"
  createdAt: string
  appliedAt?: string
}

export interface Client {
  id: string
  name: string
  email: string
  company?: string
  address?: {
    street: string
    city: string
    postalCode: string
    country: string
  }
  vatNumber?: string
  phone?: string
  website?: string
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface InvoiceTemplate {
  id: string
  name: string
  description?: string
  header?: string
  footer?: string
  logo?: string
  colors?: {
    primary: string
    secondary: string
  }
  isDefault: boolean
  createdAt: string
}

export interface NumberingConfig {
  id: string
  name: string
  prefix: string
  format: string // ex: "INV-{YYYY}-{SEQ5}"
  currentSequence: number
  year: string
  isDefault: boolean
  createdAt: string
}

// Types pour les exports
export interface ExportOptions {
  format: "pdf" | "csv" | "xlsx"
  dateRange?: {
    start: string
    end: string
  }
  status?: InvoiceStatus[]
  clientIds?: string[]
  includeItems?: boolean
}

// Types pour les webhooks Stripe
export interface StripeWebhookEvent {
  id: string
  type: string
  data: {
    object: any
  }
  created: number
}

export interface StripePaymentIntent {
  id: string
  amount: number
  currency: string
  status: string
  client_secret: string
  metadata?: {
    invoiceId?: string
    clientId?: string
  }
}

// Types pour les statistiques
export interface InvoiceStats {
  total: number
  brouillon: number
  emises: number
  payees: number
  partiellementPayees: number
  enRetard: number
  avoirs: number
  totalAmount: number
  paidAmount: number
  overdueAmount: number
  pendingAmount: number
  averagePaymentTime: number // en jours
}

// Types pour les filtres
export interface InvoiceFilters {
  status?: InvoiceStatus[]
  clientIds?: string[]
  dateRange?: {
    start: string
    end: string
  }
  amountRange?: {
    min: number
    max: number
  }
  search?: string
}

// Types pour la configuration
export interface InvoiceConfig {
  currency: string
  taxRate: number
  defaultPaymentTerms: number // jours
  numberingConfig: NumberingConfig
  templates: InvoiceTemplate[]
  stripeConfig?: {
    publishableKey: string
    webhookSecret: string
  }
  emailConfig?: {
    smtpHost: string
    smtpPort: number
    smtpUser: string
    smtpPassword: string
    fromEmail: string
    fromName: string
  }
}





