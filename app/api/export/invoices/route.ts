import { NextRequest, NextResponse } from 'next/server'
import { generateInvoiceCSV, generateInvoiceHTML } from '@/lib/utils/export-utils'
import { Invoice, ExportOptions } from '@/lib/types/invoice'

// Données de démonstration - en production, récupérer depuis la base de données
const mockInvoices: Invoice[] = [
  {
    id: "1",
    number: "INV-2024-00001",
    clientId: "1",
    client: {
      id: "1",
      name: "TechCorp SAS",
      email: "contact@techcorp.com",
      company: "TechCorp SAS"
    },
    amount: 5000,
    taxAmount: 1000,
    totalAmount: 6000,
    status: "emise",
    paymentStatus: "non_paye",
    dueDate: "2024-12-31",
    createdAt: "2024-12-01",
    updatedAt: "2024-12-01",
    items: [
      { id: "1", description: "Développement site web e-commerce", quantity: 1, unitPrice: 5000, total: 5000 }
    ],
    notes: "Merci pour votre confiance. Paiement à 30 jours.",
    numberingConfig: {
      prefix: "INV",
      year: "2024",
      sequence: 1,
      format: "INV-{YYYY}-{SEQ5}"
    },
    payments: []
  },
  {
    id: "2",
    number: "INV-2024-00002",
    clientId: "2",
    client: {
      id: "2",
      name: "StartupX Ltd",
      email: "hello@startupx.io",
      company: "StartupX Ltd"
    },
    amount: 3000,
    taxAmount: 600,
    totalAmount: 3600,
    status: "payee",
    paymentStatus: "paye",
    dueDate: "2024-11-30",
    createdAt: "2024-11-01",
    updatedAt: "2024-11-25",
    paidAt: "2024-11-25",
    items: [
      { id: "1", description: "Design UI/UX application mobile", quantity: 20, unitPrice: 150, total: 3000 }
    ],
    numberingConfig: {
      prefix: "INV",
      year: "2024",
      sequence: 2,
      format: "INV-{YYYY}-{SEQ5}"
    },
    payments: [
      {
        id: "1",
        invoiceId: "2",
        amount: 3600,
        date: "2024-11-25",
        method: "stripe",
        status: "completed",
        stripePaymentIntentId: "pi_1234567890",
        createdAt: "2024-11-25T10:30:00.000Z"
      }
    ]
  }
]

export async function POST(req: NextRequest) {
  try {
    const { format, filters }: { format: string, filters: ExportOptions } = await req.json()

    // Appliquer les filtres
    let filteredInvoices = mockInvoices

    if (filters.status && filters.status.length > 0) {
      filteredInvoices = filteredInvoices.filter(invoice => 
        filters.status!.includes(invoice.status)
      )
    }

    if (filters.dateRange) {
      const startDate = new Date(filters.dateRange.start)
      const endDate = new Date(filters.dateRange.end)
      filteredInvoices = filteredInvoices.filter(invoice => {
        const invoiceDate = new Date(invoice.createdAt)
        return invoiceDate >= startDate && invoiceDate <= endDate
      })
    }

    if (filters.clientIds && filters.clientIds.length > 0) {
      filteredInvoices = filteredInvoices.filter(invoice => 
        filters.clientIds!.includes(invoice.clientId)
      )
    }

    if (format === 'csv') {
      const csvContent = generateInvoiceCSV(filteredInvoices, filters)
      
      return new NextResponse(csvContent, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename="factures-${new Date().toISOString().split('T')[0]}.csv"`
        }
      })
    }

    if (format === 'pdf') {
      // Pour le PDF, on peut retourner le HTML généré ou utiliser Puppeteer
      // Ici on retourne le HTML, mais en production il faudrait convertir en PDF
      const htmlContent = generateInvoiceHTML(filteredInvoices[0]) // Exemple avec une facture
      
      return new NextResponse(htmlContent, {
        headers: {
          'Content-Type': 'text/html',
          'Content-Disposition': `attachment; filename="facture-${filteredInvoices[0]?.number || 'export'}.html"`
        }
      })
    }

    return NextResponse.json({ error: 'Format non supporté' }, { status: 400 })

  } catch (error) {
    console.error('Erreur lors de l\'export:', error)
    return NextResponse.json({ error: 'Erreur lors de l\'export' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const format = searchParams.get('format')
  const invoiceId = searchParams.get('invoiceId')

  if (!format || !invoiceId) {
    return NextResponse.json({ error: 'Format et ID de facture requis' }, { status: 400 })
  }

  try {
    // Récupérer la facture spécifique
    const invoice = mockInvoices.find(inv => inv.id === invoiceId)
    
    if (!invoice) {
      return NextResponse.json({ error: 'Facture non trouvée' }, { status: 404 })
    }

    if (format === 'pdf') {
      const htmlContent = generateInvoiceHTML(invoice)
      
      return new NextResponse(htmlContent, {
        headers: {
          'Content-Type': 'text/html',
          'Content-Disposition': `attachment; filename="facture-${invoice.number}.html"`
        }
      })
    }

    if (format === 'csv') {
      const csvContent = generateInvoiceCSV([invoice])
      
      return new NextResponse(csvContent, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename="facture-${invoice.number}.csv"`
        }
      })
    }

    return NextResponse.json({ error: 'Format non supporté' }, { status: 400 })

  } catch (error) {
    console.error('Erreur lors de l\'export:', error)
    return NextResponse.json({ error: 'Erreur lors de l\'export' }, { status: 500 })
  }
}





