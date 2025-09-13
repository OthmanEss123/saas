import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { headers } from 'next/headers'

// Initialize Stripe only if API key is available
const getStripe = () => {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('STRIPE_SECRET_KEY is not configured')
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: '2024-12-18.acacia',
  })
}

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

export async function POST(req: NextRequest) {
  try {
    const stripe = getStripe()
    const body = await req.text()
    const signature = headers().get('stripe-signature')!

    if (!webhookSecret) {
      throw new Error('STRIPE_WEBHOOK_SECRET is not configured')
    }

    let event: Stripe.Event

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
    } catch (err) {
      console.error('Webhook signature verification failed:', err)
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
    }

    console.log('Received Stripe webhook:', event.type)

    try {
      switch (event.type) {
      case 'payment_intent.succeeded':
        await handlePaymentIntentSucceeded(event.data.object as Stripe.PaymentIntent)
        break
      
      case 'payment_intent.payment_failed':
        await handlePaymentIntentFailed(event.data.object as Stripe.PaymentIntent)
        break
      
      case 'payment_intent.canceled':
        await handlePaymentIntentCanceled(event.data.object as Stripe.PaymentIntent)
        break
      
      case 'checkout.session.completed':
        await handleCheckoutSessionCompleted(event.data.object as Stripe.Checkout.Session)
        break
      
      default:
        console.log(`Unhandled event type: ${event.type}`)
      }

      return NextResponse.json({ received: true })
    } catch (error) {
      console.error('Error processing webhook:', error)
      return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 })
    }
  } catch (error) {
    console.error('Error initializing Stripe:', error)
    return NextResponse.json({ error: 'Stripe configuration error' }, { status: 500 })
  }
}

async function handlePaymentIntentSucceeded(paymentIntent: Stripe.PaymentIntent) {
  console.log('Payment succeeded:', paymentIntent.id)
  
  // Récupérer l'ID de la facture depuis les métadonnées
  const invoiceId = paymentIntent.metadata?.invoiceId
  if (!invoiceId) {
    console.error('No invoice ID found in payment intent metadata')
    return
  }

  // Créer ou mettre à jour le paiement en base de données
  const payment = {
    id: paymentIntent.id,
    invoiceId: invoiceId,
    amount: paymentIntent.amount / 100, // Stripe utilise les centimes
    date: new Date(paymentIntent.created * 1000).toISOString().split('T')[0],
    method: 'stripe' as const,
    status: 'completed' as const,
    stripePaymentIntentId: paymentIntent.id,
    reference: `STRIPE-${paymentIntent.id}`,
    notes: `Paiement Stripe - ${paymentIntent.description || 'Sans description'}`,
    createdAt: new Date().toISOString()
  }

  // Ici vous sauvegarderiez le paiement en base de données
  console.log('Saving payment:', payment)

  // Mettre à jour le statut de la facture
  await updateInvoiceStatus(invoiceId, payment.amount)
}

async function handlePaymentIntentFailed(paymentIntent: Stripe.PaymentIntent) {
  console.log('Payment failed:', paymentIntent.id)
  
  const invoiceId = paymentIntent.metadata?.invoiceId
  if (!invoiceId) {
    console.error('No invoice ID found in payment intent metadata')
    return
  }

  // Créer un paiement échoué
  const payment = {
    id: paymentIntent.id,
    invoiceId: invoiceId,
    amount: paymentIntent.amount / 100,
    date: new Date(paymentIntent.created * 1000).toISOString().split('T')[0],
    method: 'stripe' as const,
    status: 'failed' as const,
    stripePaymentIntentId: paymentIntent.id,
    reference: `STRIPE-${paymentIntent.id}`,
    notes: `Paiement échoué - ${paymentIntent.last_payment_error?.message || 'Erreur inconnue'}`,
    createdAt: new Date().toISOString()
  }

  console.log('Saving failed payment:', payment)
}

async function handlePaymentIntentCanceled(paymentIntent: Stripe.PaymentIntent) {
  console.log('Payment canceled:', paymentIntent.id)
  
  const invoiceId = paymentIntent.metadata?.invoiceId
  if (!invoiceId) {
    console.error('No invoice ID found in payment intent metadata')
    return
  }

  // Créer un paiement annulé
  const payment = {
    id: paymentIntent.id,
    invoiceId: invoiceId,
    amount: paymentIntent.amount / 100,
    date: new Date(paymentIntent.created * 1000).toISOString().split('T')[0],
    method: 'stripe' as const,
    status: 'cancelled' as const,
    stripePaymentIntentId: paymentIntent.id,
    reference: `STRIPE-${paymentIntent.id}`,
    notes: 'Paiement annulé par le client',
    createdAt: new Date().toISOString()
  }

  console.log('Saving canceled payment:', payment)
}

async function handleCheckoutSessionCompleted(session: Stripe.Checkout.Session) {
  console.log('Checkout session completed:', session.id)
  
  if (session.payment_status === 'paid') {
    const invoiceId = session.metadata?.invoiceId
    if (!invoiceId) {
      console.error('No invoice ID found in checkout session metadata')
      return
    }

    // Créer le paiement
    const payment = {
      id: session.payment_intent as string,
      invoiceId: invoiceId,
      amount: session.amount_total! / 100,
      date: new Date().toISOString().split('T')[0],
      method: 'stripe' as const,
      status: 'completed' as const,
      stripePaymentIntentId: session.payment_intent as string,
      reference: `STRIPE-${session.payment_intent}`,
      notes: `Paiement via Stripe Checkout - Session: ${session.id}`,
      createdAt: new Date().toISOString()
    }

    console.log('Saving checkout payment:', payment)
    await updateInvoiceStatus(invoiceId, payment.amount)
  }
}

async function updateInvoiceStatus(invoiceId: string, paidAmount: number) {
  // Ici vous récupéreriez la facture depuis votre base de données
  // et mettriez à jour son statut selon le montant payé
  
  console.log(`Updating invoice ${invoiceId} with paid amount: ${paidAmount}`)
  
  // Logique de mise à jour du statut :
  // - Si montant payé = montant total : statut = "payee"
  // - Si montant payé < montant total : statut = "partiellement_payee"
  // - Si montant payé = 0 : statut = "emise" ou "en_retard"
}

export async function GET() {
  return NextResponse.json({ 
    message: 'Stripe webhook endpoint is active',
    timestamp: new Date().toISOString()
  })
}





