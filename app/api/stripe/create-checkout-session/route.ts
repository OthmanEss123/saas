import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

// Initialize Stripe only if API key is available
const getStripe = () => {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('STRIPE_SECRET_KEY is not configured')
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: '2024-12-18.acacia',
  })
}

export async function POST(req: NextRequest) {
  try {
    const stripe = getStripe()
    const { 
      invoiceId, 
      amount, 
      currency = 'eur', 
      description,
      clientEmail,
      successUrl,
      cancelUrl 
    } = await req.json()

    if (!invoiceId || !amount) {
      return NextResponse.json(
        { error: 'invoiceId and amount are required' },
        { status: 400 }
      )
    }

    // Créer une session de checkout Stripe
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: currency,
            product_data: {
              name: `Facture ${invoiceId}`,
              description: description || `Paiement de la facture ${invoiceId}`,
            },
            unit_amount: Math.round(amount * 100), // Stripe utilise les centimes
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: successUrl || `${process.env.NEXT_PUBLIC_BASE_URL}/Factures-dashboard/factures/${invoiceId}?payment=success`,
      cancel_url: cancelUrl || `${process.env.NEXT_PUBLIC_BASE_URL}/Factures-dashboard/factures/${invoiceId}?payment=cancelled`,
      customer_email: clientEmail,
      metadata: {
        invoiceId: invoiceId,
      },
      payment_intent_data: {
        metadata: {
          invoiceId: invoiceId,
        },
      },
      // Expiration de la session après 24h
      expires_at: Math.floor(Date.now() / 1000) + (24 * 60 * 60),
    })

    return NextResponse.json({
      sessionId: session.id,
      url: session.url,
    })
  } catch (error) {
    console.error('Error creating checkout session:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ 
    message: 'Create checkout session endpoint is active'
  })
}





