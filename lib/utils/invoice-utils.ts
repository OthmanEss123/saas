import { Invoice, InvoiceStatus, PaymentStatus, NumberingConfig } from "@/lib/types/invoice"

// Utilitaires pour la gestion des factures

/**
 * Génère le numéro de facture suivant selon la configuration
 */
export function generateInvoiceNumber(config: NumberingConfig): string {
  const currentYear = new Date().getFullYear().toString()
  
  // Si c'est une nouvelle année, réinitialiser la séquence
  if (config.year !== currentYear) {
    config.currentSequence = 0
    config.year = currentYear
  }
  
  config.currentSequence += 1
  
  return config.format
    .replace('{YYYY}', config.year)
    .replace('{SEQ5}', config.currentSequence.toString().padStart(5, '0'))
    .replace('{SEQ3}', config.currentSequence.toString().padStart(3, '0'))
    .replace('{SEQ}', config.currentSequence.toString())
}

/**
 * Calcule le statut de paiement d'une facture
 */
export function calculatePaymentStatus(invoice: Invoice): PaymentStatus {
  const totalPaid = invoice.payments
    .filter(p => p.status === 'completed')
    .reduce((sum, payment) => sum + payment.amount, 0)
  
  if (totalPaid === 0) {
    return 'non_paye'
  } else if (totalPaid >= invoice.totalAmount) {
    return 'paye'
  } else {
    return 'partiellement_paye'
  }
}

/**
 * Calcule le statut d'une facture (en retard, etc.)
 */
export function calculateInvoiceStatus(invoice: Invoice): InvoiceStatus {
  const now = new Date()
  const dueDate = new Date(invoice.dueDate)
  const paymentStatus = calculatePaymentStatus(invoice)
  
  // Si c'est un avoir, garder le statut avoir
  if (invoice.status === 'avoir') {
    return 'avoir'
  }
  
  // Si payée, garder payée
  if (paymentStatus === 'paye') {
    return 'payee'
  }
  
  // Si partiellement payée
  if (paymentStatus === 'partiellement_paye') {
    return 'partiellement_payee'
  }
  
  // Si en retard (pas payée et échéance dépassée)
  if (paymentStatus === 'non_paye' && now > dueDate) {
    return 'en_retard'
  }
  
  // Sinon, garder le statut actuel
  return invoice.status
}

/**
 * Calcule les totaux d'une facture
 */
export function calculateInvoiceTotals(items: any[], taxRate: number = 0.2, discount?: any) {
  const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0)
  
  let discountAmount = 0
  if (discount) {
    if (discount.type === 'percentage') {
      discountAmount = (subtotal * discount.value) / 100
    } else {
      discountAmount = discount.value
    }
  }
  
  const amountAfterDiscount = subtotal - discountAmount
  const taxAmount = amountAfterDiscount * taxRate
  const totalAmount = amountAfterDiscount + taxAmount
  
  return {
    subtotal,
    discountAmount,
    amountAfterDiscount,
    taxAmount,
    totalAmount
  }
}

/**
 * Formate un montant en euros
 */
export function formatAmount(amount: number, currency: string = 'EUR'): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: currency,
  }).format(amount)
}

/**
 * Formate une date en français
 */
export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

/**
 * Calcule le nombre de jours de retard
 */
export function getDaysOverdue(invoice: Invoice): number {
  if (invoice.status !== 'en_retard') return 0
  
  const now = new Date()
  const dueDate = new Date(invoice.dueDate)
  const diffTime = now.getTime() - dueDate.getTime()
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

/**
 * Vérifie si une facture est en retard
 */
export function isInvoiceOverdue(invoice: Invoice): boolean {
  const now = new Date()
  const dueDate = new Date(invoice.dueDate)
  return invoice.status !== 'payee' && now > dueDate
}

/**
 * Calcule le temps de paiement moyen
 */
export function calculateAveragePaymentTime(invoices: Invoice[]): number {
  const paidInvoices = invoices.filter(inv => inv.paidAt && inv.sentAt)
  
  if (paidInvoices.length === 0) return 0
  
  const totalDays = paidInvoices.reduce((sum, invoice) => {
    const sentDate = new Date(invoice.sentAt!)
    const paidDate = new Date(invoice.paidAt!)
    const diffTime = paidDate.getTime() - sentDate.getTime()
    return sum + Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  }, 0)
  
  return Math.round(totalDays / paidInvoices.length)
}

/**
 * Valide les données d'une facture
 */
export function validateInvoice(invoice: Partial<Invoice>): string[] {
  const errors: string[] = []
  
  if (!invoice.clientId) {
    errors.push('Le client est requis')
  }
  
  if (!invoice.dueDate) {
    errors.push('La date d\'échéance est requise')
  }
  
  if (!invoice.items || invoice.items.length === 0) {
    errors.push('Au moins un article est requis')
  }
  
  if (invoice.items) {
    invoice.items.forEach((item, index) => {
      if (!item.description) {
        errors.push(`La description de l'article ${index + 1} est requise`)
      }
      if (!item.quantity || item.quantity <= 0) {
        errors.push(`La quantité de l'article ${index + 1} doit être positive`)
      }
      if (!item.unitPrice || item.unitPrice <= 0) {
        errors.push(`Le prix unitaire de l'article ${index + 1} doit être positif`)
      }
    })
  }
  
  return errors
}

/**
 * Crée une facture de test
 */
export function createMockInvoice(id: string, overrides: Partial<Invoice> = {}): Invoice {
  const now = new Date()
  const dueDate = new Date()
  dueDate.setDate(now.getDate() + 30)
  
  return {
    id,
    number: `INV-2024-${id.padStart(5, '0')}`,
    clientId: '1',
    client: {
      id: '1',
      name: 'Client Test',
      email: 'client@test.com',
      company: 'Test Company'
    },
    amount: 1000,
    taxAmount: 200,
    totalAmount: 1200,
    status: 'brouillon',
    paymentStatus: 'non_paye',
    dueDate: dueDate.toISOString().split('T')[0],
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    items: [
      {
        id: '1',
        description: 'Service de test',
        quantity: 1,
        unitPrice: 1000,
        total: 1000
      }
    ],
    numberingConfig: {
      prefix: 'INV',
      year: '2024',
      sequence: parseInt(id),
      format: 'INV-{YYYY}-{SEQ5}'
    },
    payments: [],
    ...overrides
  }
}

/**
 * Filtre les factures selon les critères
 */
export function filterInvoices(invoices: Invoice[], filters: any) {
  return invoices.filter(invoice => {
    // Filtre par statut
    if (filters.status && filters.status.length > 0) {
      if (!filters.status.includes(invoice.status)) return false
    }
    
    // Filtre par client
    if (filters.clientIds && filters.clientIds.length > 0) {
      if (!filters.clientIds.includes(invoice.clientId)) return false
    }
    
    // Filtre par date
    if (filters.dateRange) {
      const invoiceDate = new Date(invoice.createdAt)
      const startDate = new Date(filters.dateRange.start)
      const endDate = new Date(filters.dateRange.end)
      
      if (invoiceDate < startDate || invoiceDate > endDate) return false
    }
    
    // Filtre par montant
    if (filters.amountRange) {
      if (invoice.totalAmount < filters.amountRange.min || invoice.totalAmount > filters.amountRange.max) {
        return false
      }
    }
    
    // Filtre par recherche
    if (filters.search) {
      const search = filters.search.toLowerCase()
      const matchesNumber = invoice.number.toLowerCase().includes(search)
      const matchesClient = invoice.client.name.toLowerCase().includes(search)
      const matchesEmail = invoice.client.email.toLowerCase().includes(search)
      
      if (!matchesNumber && !matchesClient && !matchesEmail) return false
    }
    
    return true
  })
}

/**
 * Trie les factures
 */
export function sortInvoices(invoices: Invoice[], sortBy: string, sortOrder: 'asc' | 'desc' = 'desc') {
  return [...invoices].sort((a, b) => {
    let aValue: any
    let bValue: any
    
    switch (sortBy) {
      case 'number':
        aValue = a.number
        bValue = b.number
        break
      case 'client':
        aValue = a.client.name
        bValue = b.client.name
        break
      case 'amount':
        aValue = a.totalAmount
        bValue = b.totalAmount
        break
      case 'status':
        aValue = a.status
        bValue = b.status
        break
      case 'dueDate':
        aValue = new Date(a.dueDate)
        bValue = new Date(b.dueDate)
        break
      case 'createdAt':
        aValue = new Date(a.createdAt)
        bValue = new Date(b.createdAt)
        break
      default:
        aValue = new Date(a.createdAt)
        bValue = new Date(b.createdAt)
    }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1
    } else {
      return aValue < bValue ? 1 : -1
    }
  })
}





