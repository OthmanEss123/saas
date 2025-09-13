import { Invoice, ExportOptions } from "@/lib/types/invoice"

/**
 * Génère un CSV des factures
 */
export function generateInvoiceCSV(invoices: Invoice[], options: ExportOptions = {}): string {
  const headers = [
    'Numéro',
    'Client',
    'Email Client',
    'Date de création',
    'Date d\'échéance',
    'Statut',
    'Montant HT',
    'TVA',
    'Montant TTC',
    'Date de paiement'
  ]

  const rows = invoices.map(invoice => [
    invoice.number,
    invoice.client.name,
    invoice.client.email,
    formatDateForCSV(invoice.createdAt),
    formatDateForCSV(invoice.dueDate),
    getStatusLabel(invoice.status),
    invoice.amount.toFixed(2),
    invoice.taxAmount.toFixed(2),
    invoice.totalAmount.toFixed(2),
    invoice.paidAt ? formatDateForCSV(invoice.paidAt) : ''
  ])

  // Ajouter les articles si demandé
  if (options.includeItems) {
    const itemRows: string[][] = []
    invoices.forEach(invoice => {
      invoice.items.forEach(item => {
        itemRows.push([
          invoice.number,
          item.description,
          item.quantity.toString(),
          item.unitPrice.toFixed(2),
          item.total.toFixed(2)
        ])
      })
    })
    
    const itemHeaders = ['Numéro Facture', 'Description', 'Quantité', 'Prix Unitaire', 'Total']
    return [itemHeaders, ...itemRows].map(row => row.join(',')).join('\n')
  }

  return [headers, ...rows].map(row => row.join(',')).join('\n')
}

/**
 * Génère un CSV des paiements
 */
export function generatePaymentsCSV(payments: any[]): string {
  const headers = [
    'ID',
    'Facture',
    'Montant',
    'Date',
    'Méthode',
    'Statut',
    'Référence',
    'Notes'
  ]

  const rows = payments.map(payment => [
    payment.id,
    payment.invoiceId,
    payment.amount.toFixed(2),
    formatDateForCSV(payment.date),
    getPaymentMethodLabel(payment.method),
    getPaymentStatusLabel(payment.status),
    payment.reference || '',
    payment.notes || ''
  ])

  return [headers, ...rows].map(row => row.join(',')).join('\n')
}

/**
 * Génère le HTML pour le PDF d'une facture
 */
export function generateInvoiceHTML(invoice: Invoice): string {
  const companyInfo = {
    name: "Votre Entreprise",
    address: "123 Rue de la Paix",
    city: "75001 Paris",
    phone: "+33 1 23 45 67 89",
    email: "contact@votreentreprise.com",
    siret: "123 456 789 00012"
  }

  const currentDate = new Date().toLocaleDateString('fr-FR')
  const dueDate = new Date(invoice.dueDate).toLocaleDateString('fr-FR')

  return `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Facture ${invoice.number}</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            margin: 0;
            padding: 20px;
            color: #333;
            line-height: 1.6;
        }
        .header {
            display: flex;
            justify-content: space-between;
            margin-bottom: 30px;
            border-bottom: 2px solid #e0e0e0;
            padding-bottom: 20px;
        }
        .company-info {
            flex: 1;
        }
        .company-name {
            font-size: 24px;
            font-weight: bold;
            color: #2563eb;
            margin-bottom: 10px;
        }
        .invoice-info {
            text-align: right;
            flex: 1;
        }
        .invoice-title {
            font-size: 28px;
            font-weight: bold;
            margin-bottom: 10px;
        }
        .invoice-number {
            font-size: 18px;
            color: #666;
        }
        .billing-info {
            display: flex;
            justify-content: space-between;
            margin-bottom: 30px;
        }
        .billing-section {
            flex: 1;
        }
        .section-title {
            font-weight: bold;
            margin-bottom: 10px;
            color: #374151;
        }
        .items-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
        }
        .items-table th,
        .items-table td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #e0e0e0;
        }
        .items-table th {
            background-color: #f8fafc;
            font-weight: bold;
            color: #374151;
        }
        .items-table .description {
            width: 50%;
        }
        .items-table .quantity,
        .items-table .unit-price,
        .items-table .total {
            width: 15%;
            text-align: right;
        }
        .totals {
            display: flex;
            justify-content: flex-end;
            margin-bottom: 30px;
        }
        .totals-table {
            width: 300px;
        }
        .totals-table tr {
            border-bottom: 1px solid #e0e0e0;
        }
        .totals-table td {
            padding: 8px 12px;
            text-align: right;
        }
        .totals-table .label {
            text-align: left;
        }
        .total-row {
            font-weight: bold;
            font-size: 18px;
            background-color: #f8fafc;
        }
        .footer {
            margin-top: 50px;
            padding-top: 20px;
            border-top: 1px solid #e0e0e0;
            text-align: center;
            color: #666;
            font-size: 12px;
        }
        .status-badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: bold;
            text-transform: uppercase;
        }
        .status-${invoice.status} {
            background-color: ${getStatusColor(invoice.status)};
            color: white;
        }
        @media print {
            body { margin: 0; }
            .no-print { display: none; }
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="company-info">
            <div class="company-name">${companyInfo.name}</div>
            <div>${companyInfo.address}</div>
            <div>${companyInfo.city}</div>
            <div>Tél: ${companyInfo.phone}</div>
            <div>Email: ${companyInfo.email}</div>
            <div>SIRET: ${companyInfo.siret}</div>
        </div>
        <div class="invoice-info">
            <div class="invoice-title">FACTURE</div>
            <div class="invoice-number">${invoice.number}</div>
            <div>Date: ${currentDate}</div>
            <div>Échéance: ${dueDate}</div>
            <div style="margin-top: 10px;">
                <span class="status-badge status-${invoice.status}">
                    ${getStatusLabel(invoice.status)}
                </span>
            </div>
        </div>
    </div>

    <div class="billing-info">
        <div class="billing-section">
            <div class="section-title">Facturé à:</div>
            <div><strong>${invoice.client.name}</strong></div>
            ${invoice.client.company ? `<div>${invoice.client.company}</div>` : ''}
            ${invoice.client.address ? `
                <div>${invoice.client.address.street}</div>
                <div>${invoice.client.address.city} ${invoice.client.address.postalCode}</div>
                <div>${invoice.client.address.country}</div>
            ` : ''}
            <div>${invoice.client.email}</div>
            ${invoice.client.vatNumber ? `<div>TVA: ${invoice.client.vatNumber}</div>` : ''}
        </div>
    </div>

    <table class="items-table">
        <thead>
            <tr>
                <th class="description">Description</th>
                <th class="quantity">Quantité</th>
                <th class="unit-price">Prix unitaire</th>
                <th class="total">Total</th>
            </tr>
        </thead>
        <tbody>
            ${invoice.items.map(item => `
                <tr>
                    <td>${item.description}</td>
                    <td class="quantity">${item.quantity}</td>
                    <td class="unit-price">${item.unitPrice.toFixed(2)} €</td>
                    <td class="total">${item.total.toFixed(2)} €</td>
                </tr>
            `).join('')}
        </tbody>
    </table>

    <div class="totals">
        <table class="totals-table">
            <tr>
                <td class="label">Sous-total:</td>
                <td>${invoice.amount.toFixed(2)} €</td>
            </tr>
            <tr>
                <td class="label">TVA (20%):</td>
                <td>${invoice.taxAmount.toFixed(2)} €</td>
            </tr>
            <tr class="total-row">
                <td class="label">Total TTC:</td>
                <td>${invoice.totalAmount.toFixed(2)} €</td>
            </tr>
        </table>
    </div>

    ${invoice.notes ? `
        <div style="margin-bottom: 30px;">
            <div class="section-title">Notes:</div>
            <div>${invoice.notes}</div>
        </div>
    ` : ''}

    <div class="footer">
        <div>Merci pour votre confiance!</div>
        <div>Pour toute question, contactez-nous à ${companyInfo.email}</div>
    </div>
</body>
</html>
  `
}

/**
 * Utilitaires pour les exports
 */
function formatDateForCSV(date: string): string {
  return new Date(date).toLocaleDateString('fr-FR')
}

function getStatusLabel(status: string): string {
  const statusMap: Record<string, string> = {
    brouillon: 'Brouillon',
    emise: 'Émise',
    payee: 'Payée',
    partiellement_payee: 'Partiellement payée',
    en_retard: 'En retard',
    avoir: 'Avoir'
  }
  return statusMap[status] || status
}

function getStatusColor(status: string): string {
  const colorMap: Record<string, string> = {
    brouillon: '#6b7280',
    emise: '#3b82f6',
    payee: '#10b981',
    partiellement_payee: '#f59e0b',
    en_retard: '#ef4444',
    avoir: '#8b5cf6'
  }
  return colorMap[status] || '#6b7280'
}

function getPaymentMethodLabel(method: string): string {
  const methodMap: Record<string, string> = {
    stripe: 'Stripe',
    virement: 'Virement',
    cheque: 'Chèque',
    especes: 'Espèces',
    autre: 'Autre'
  }
  return methodMap[method] || method
}

function getPaymentStatusLabel(status: string): string {
  const statusMap: Record<string, string> = {
    pending: 'En attente',
    completed: 'Terminé',
    failed: 'Échoué',
    cancelled: 'Annulé',
    refunded: 'Remboursé'
  }
  return statusMap[status] || status
}

/**
 * Télécharge un fichier
 */
export function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * Convertit HTML en PDF (nécessite une bibliothèque comme jsPDF ou Puppeteer côté serveur)
 */
export function generateInvoicePDF(invoice: Invoice): Promise<Blob> {
  const html = generateInvoiceHTML(invoice)
  
  // Cette fonction nécessiterait une implémentation côté serveur avec Puppeteer
  // ou une bibliothèque comme jsPDF côté client
  return new Promise((resolve, reject) => {
    // Implémentation simplifiée - en production, utiliser Puppeteer ou similaire
    const blob = new Blob([html], { type: 'text/html' })
    resolve(blob)
  })
}





