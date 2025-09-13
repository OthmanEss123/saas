import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

interface EmailData {
  to: string
  subject: string
  html: string
  attachments?: Array<{
    filename: string
    content: Buffer | string
    contentType: string
  }>
}

// Configuration SMTP (à adapter selon votre fournisseur)
const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false, // true pour 465, false pour autres ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  })
}

export async function POST(req: NextRequest) {
  try {
    const { 
      invoiceId, 
      clientEmail, 
      includePaymentLink = false,
      customMessage = "",
      cc = [],
      bcc = []
    } = await req.json()

    if (!invoiceId || !clientEmail) {
      return NextResponse.json(
        { error: 'invoiceId et clientEmail sont requis' },
        { status: 400 }
      )
    }

    // Récupérer les données de la facture (en production, depuis la base de données)
    const invoice = await getInvoiceById(invoiceId)
    if (!invoice) {
      return NextResponse.json(
        { error: 'Facture non trouvée' },
        { status: 404 }
      )
    }

    // Générer le lien de paiement Stripe si demandé
    let paymentLink = null
    if (includePaymentLink) {
      paymentLink = await createStripeCheckoutSession(invoice)
    }

    // Générer le HTML de l'email
    const emailHTML = generateInvoiceEmailHTML(invoice, paymentLink, customMessage)

    // Préparer l'email
    const emailData: EmailData = {
      to: clientEmail,
      cc: cc,
      bcc: bcc,
      subject: `Facture ${invoice.number} - ${process.env.COMPANY_NAME || 'Votre Entreprise'}`,
      html: emailHTML,
      attachments: [
        {
          filename: `facture-${invoice.number}.pdf`,
          content: await generateInvoicePDF(invoice),
          contentType: 'application/pdf'
        }
      ]
    }

    // Envoyer l'email
    const transporter = createTransporter()
    const info = await transporter.sendMail({
      from: `"${process.env.FROM_NAME || 'Votre Entreprise'}" <${process.env.FROM_EMAIL}>`,
      to: emailData.to,
      cc: emailData.cc,
      bcc: emailData.bcc,
      subject: emailData.subject,
      html: emailData.html,
      attachments: emailData.attachments
    })

    // Mettre à jour le statut de la facture
    await updateInvoiceStatus(invoiceId, 'emise', {
      sentAt: new Date().toISOString(),
      emailSent: true,
      paymentLink: paymentLink?.url || null
    })

    return NextResponse.json({
      success: true,
      messageId: info.messageId,
      paymentLink: paymentLink?.url || null
    })

  } catch (error) {
    console.error('Erreur lors de l\'envoi de l\'email:', error)
    return NextResponse.json(
      { error: 'Erreur lors de l\'envoi de l\'email' },
      { status: 500 }
    )
  }
}

async function getInvoiceById(invoiceId: string) {
  // En production, récupérer depuis la base de données
  // Ici on utilise des données de démonstration
  return {
    id: invoiceId,
    number: "INV-2024-00001",
    client: {
      name: "TechCorp SAS",
      email: "contact@techcorp.com"
    },
    amount: 5000,
    taxAmount: 1000,
    totalAmount: 6000,
    dueDate: "2024-12-31",
    createdAt: "2024-12-01",
    items: [
      { description: "Développement site web", quantity: 1, unitPrice: 5000, total: 5000 }
    ],
    notes: "Merci pour votre confiance. Paiement à 30 jours."
  }
}

async function createStripeCheckoutSession(invoice: any) {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/stripe/create-checkout-session`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        invoiceId: invoice.id,
        amount: invoice.totalAmount,
        description: `Paiement facture ${invoice.number}`,
        clientEmail: invoice.client.email,
        successUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/Factures-dashboard/factures/${invoice.id}?payment=success`,
        cancelUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/Factures-dashboard/factures/${invoice.id}?payment=cancelled`
      })
    })

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Erreur création session Stripe:', error)
    return null
  }
}

function generateInvoiceEmailHTML(invoice: any, paymentLink: any, customMessage: string): string {
  const companyName = process.env.COMPANY_NAME || 'Votre Entreprise'
  const companyEmail = process.env.FROM_EMAIL || 'contact@votreentreprise.com'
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
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background-color: #f8fafc;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 20px;
            text-align: center;
        }
        .company-name {
            font-size: 24px;
            font-weight: bold;
            color: #2563eb;
            margin-bottom: 10px;
        }
        .invoice-details {
            background-color: #ffffff;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 20px;
        }
        .invoice-number {
            font-size: 20px;
            font-weight: bold;
            color: #374151;
            margin-bottom: 10px;
        }
        .amount {
            font-size: 24px;
            font-weight: bold;
            color: #059669;
            margin: 15px 0;
        }
        .due-date {
            color: #dc2626;
            font-weight: bold;
        }
        .payment-button {
            display: inline-block;
            background-color: #2563eb;
            color: white;
            padding: 12px 24px;
            text-decoration: none;
            border-radius: 6px;
            font-weight: bold;
            margin: 20px 0;
        }
        .payment-button:hover {
            background-color: #1d4ed8;
        }
        .items-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
        }
        .items-table th,
        .items-table td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #e5e7eb;
        }
        .items-table th {
            background-color: #f9fafb;
            font-weight: bold;
        }
        .footer {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e5e7eb;
            text-align: center;
            color: #6b7280;
            font-size: 14px;
        }
        .custom-message {
            background-color: #fef3c7;
            border-left: 4px solid #f59e0b;
            padding: 15px;
            margin: 20px 0;
            border-radius: 4px;
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="company-name">${companyName}</div>
        <div>Email: ${companyEmail}</div>
    </div>

    <div class="invoice-details">
        <div class="invoice-number">Facture ${invoice.number}</div>
        
        <p>Bonjour ${invoice.client.name},</p>
        
        <p>Nous vous remercions pour votre confiance. Veuillez trouver ci-joint votre facture <strong>${invoice.number}</strong>.</p>

        <div class="amount">Montant à payer: ${invoice.totalAmount.toLocaleString('fr-FR')} €</div>
        
        <p>Échéance: <span class="due-date">${dueDate}</span></p>

        ${customMessage ? `
            <div class="custom-message">
                <strong>Message personnalisé:</strong><br>
                ${customMessage}
            </div>
        ` : ''}

        ${paymentLink ? `
            <div style="text-align: center; margin: 30px 0;">
                <a href="${paymentLink.url}" class="payment-button">
                    💳 Payer en ligne avec Stripe
                </a>
                <p style="font-size: 14px; color: #6b7280; margin-top: 10px;">
                    Paiement sécurisé par carte bancaire
                </p>
            </div>
        ` : ''}

        <h3>Détail de la facture:</h3>
        <table class="items-table">
            <thead>
                <tr>
                    <th>Description</th>
                    <th>Quantité</th>
                    <th>Prix unitaire</th>
                    <th>Total</th>
                </tr>
            </thead>
            <tbody>
                ${invoice.items.map((item: any) => `
                    <tr>
                        <td>${item.description}</td>
                        <td>${item.quantity}</td>
                        <td>${item.unitPrice.toFixed(2)} €</td>
                        <td>${item.total.toFixed(2)} €</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>

        <div style="margin-top: 20px; padding: 15px; background-color: #f8fafc; border-radius: 6px;">
            <div style="display: flex; justify-content: space-between;">
                <span>Sous-total:</span>
                <span>${invoice.amount.toFixed(2)} €</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
                <span>TVA (20%):</span>
                <span>${invoice.taxAmount.toFixed(2)} €</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 18px; border-top: 1px solid #e5e7eb; padding-top: 10px; margin-top: 10px;">
                <span>Total TTC:</span>
                <span>${invoice.totalAmount.toFixed(2)} €</span>
            </div>
        </div>

        ${invoice.notes ? `
            <div style="margin-top: 20px;">
                <strong>Notes:</strong><br>
                ${invoice.notes}
            </div>
        ` : ''}
    </div>

    <div class="footer">
        <p>Pour toute question concernant cette facture, n'hésitez pas à nous contacter.</p>
        <p>Merci pour votre confiance !</p>
        <p><strong>${companyName}</strong></p>
    </div>
</body>
</html>
  `
}

async function generateInvoicePDF(invoice: any): Promise<Buffer> {
  // En production, utiliser Puppeteer ou une bibliothèque de génération PDF
  // Ici on retourne un buffer vide pour la démonstration
  return Buffer.from('PDF content would be generated here')
}

async function updateInvoiceStatus(invoiceId: string, status: string, additionalData: any) {
  // En production, mettre à jour en base de données
  console.log(`Mise à jour facture ${invoiceId}:`, { status, ...additionalData })
}





