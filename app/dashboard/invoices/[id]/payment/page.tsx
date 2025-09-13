'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  Save, 
  CreditCard,
  Banknote,
  Calendar,
  Euro,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react'

interface Payment {
  id: string
  amount: number
  paymentDate: string
  paymentMethod: 'bank_transfer' | 'credit_card' | 'cash' | 'check' | 'stripe'
  reference: string
  notes: string
}

interface Invoice {
  id: string
  number: string
  clientName: string
  amount: number
  paidAmount: number
  dueDate: string
  status: string
}

// Mock invoice data
const mockInvoice: Invoice = {
  id: '1',
  number: 'INV-2024-00002',
  clientName: 'TechStart SAS',
  amount: 18000,
  paidAmount: 9000,
  dueDate: '2024-02-20',
  status: 'PartiallyPaid'
}

export default function PaymentPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  
  const [payment, setPayment] = useState<Payment>({
    id: '',
    amount: mockInvoice.amount - mockInvoice.paidAmount, // Remaining amount
    paymentDate: new Date().toISOString().split('T')[0],
    paymentMethod: 'bank_transfer',
    reference: '',
    notes: ''
  })

  const remainingAmount = mockInvoice.amount - mockInvoice.paidAmount

  // Validation function
  const validatePayment = (): boolean => {
    const newErrors: Record<string, string> = {}
    
    if (payment.amount <= 0) {
      newErrors.amount = 'Le montant doit être supérieur à 0'
    }
    
    if (payment.amount > remainingAmount) {
      newErrors.amount = `Le montant ne peut pas dépasser ${remainingAmount.toFixed(2)} €`
    }
    
    if (!payment.paymentDate) {
      newErrors.paymentDate = 'La date de paiement est requise'
    }
    
    if (!payment.reference.trim()) {
      newErrors.reference = 'La référence est requise'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validatePayment()) {
      return
    }
    
    setIsSubmitting(true)
    
    try {
      // TODO: Replace with actual API call
      // await fetch(`/api/invoices/${mockInvoice.id}/payments`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(payment)
      // })
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Redirect to invoice details after successful payment
      router.push(`/dashboard/invoices/${mockInvoice.id}`)
    } catch (error) {
      console.error('Error recording payment:', error)
      setErrors({ submit: 'Erreur lors de l\'enregistrement du paiement' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2
    }).format(amount)
  }

  const getPaymentMethodLabel = (method: string) => {
    switch (method) {
      case 'bank_transfer': return 'Virement bancaire'
      case 'credit_card': return 'Carte bancaire'
      case 'cash': return 'Espèces'
      case 'check': return 'Chèque'
      case 'stripe': return 'Stripe (en ligne)'
      default: return method
    }
  }

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'bank_transfer': return <Banknote className="h-4 w-4" />
      case 'credit_card': return <CreditCard className="h-4 w-4" />
      case 'cash': return <Banknote className="h-4 w-4" />
      case 'check': return <Banknote className="h-4 w-4" />
      case 'stripe': return <CreditCard className="h-4 w-4" />
      default: return <CreditCard className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center space-x-4">
              <motion.button
                onClick={() => router.back()}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </motion.button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Enregistrer un Paiement</h1>
                <p className="text-gray-600">Facture {mockInvoice.number} - {mockInvoice.clientName}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Invoice Summary */}
        <motion.div 
          className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Résumé de la Facture</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-700 mb-2">Montant Total</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(mockInvoice.amount)}
              </p>
            </div>
            
            <div className="text-center">
              <p className="text-sm font-medium text-gray-700 mb-2">Déjà Payé</p>
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(mockInvoice.paidAmount)}
              </p>
            </div>
            
            <div className="text-center">
              <p className="text-sm font-medium text-gray-700 mb-2">Reste à Payer</p>
              <p className="text-2xl font-bold text-red-600">
                {formatCurrency(remainingAmount)}
              </p>
            </div>
          </div>
          
          <div className="mt-6">
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-green-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${(mockInvoice.paidAmount / mockInvoice.amount) * 100}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600 mt-2 text-center">
              {((mockInvoice.paidAmount / mockInvoice.amount) * 100).toFixed(1)}% payé
            </p>
          </div>
        </motion.div>

        {/* Payment Form */}
        <motion.div 
          className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
            <CreditCard className="h-5 w-5 text-red-600 mr-2" />
            Détails du Paiement
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Montant du paiement (€) *
                </label>
                <div className="relative">
                  <Euro className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="number"
                    min="0.01"
                    max={remainingAmount}
                    step="0.01"
                    value={payment.amount}
                    onChange={(e) => setPayment(prev => ({ ...prev, amount: Number(e.target.value) }))}
                    className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                      errors.amount ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="0.00"
                  />
                </div>
                {errors.amount && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.amount}
                  </p>
                )}
                <p className="mt-1 text-sm text-gray-500">
                  Maximum: {formatCurrency(remainingAmount)}
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date du paiement *
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="date"
                    value={payment.paymentDate}
                    onChange={(e) => setPayment(prev => ({ ...prev, paymentDate: e.target.value }))}
                    className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                      errors.paymentDate ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                </div>
                {errors.paymentDate && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.paymentDate}
                  </p>
                )}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mode de paiement *
                </label>
                <select
                  value={payment.paymentMethod}
                  onChange={(e) => setPayment(prev => ({ ...prev, paymentMethod: e.target.value as any }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="bank_transfer">Virement bancaire</option>
                  <option value="credit_card">Carte bancaire</option>
                  <option value="cash">Espèces</option>
                  <option value="check">Chèque</option>
                  <option value="stripe">Stripe (en ligne)</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Référence / Numéro *
                </label>
                <input
                  type="text"
                  value={payment.reference}
                  onChange={(e) => setPayment(prev => ({ ...prev, reference: e.target.value }))}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                    errors.reference ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Ex: VIR-2024-001 ou 1234567890"
                />
                {errors.reference && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.reference}
                  </p>
                )}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notes (optionnel)
              </label>
              <textarea
                value={payment.notes}
                onChange={(e) => setPayment(prev => ({ ...prev, notes: e.target.value }))}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                placeholder="Notes additionnelles sur ce paiement..."
              />
            </div>
            
            {/* Payment Summary */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Résumé du paiement</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Montant du paiement:</span>
                  <span className="font-medium">{formatCurrency(payment.amount)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Mode de paiement:</span>
                  <span className="font-medium flex items-center">
                    {getPaymentMethodIcon(payment.paymentMethod)}
                    <span className="ml-1">{getPaymentMethodLabel(payment.paymentMethod)}</span>
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">{new Date(payment.paymentDate).toLocaleDateString('fr-FR')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Référence:</span>
                  <span className="font-medium">{payment.reference}</span>
                </div>
                <div className="border-t border-gray-200 pt-2 mt-2">
                  <div className="flex justify-between text-sm font-medium">
                    <span>Reste à payer après ce paiement:</span>
                    <span className={remainingAmount - payment.amount <= 0 ? 'text-green-600' : 'text-red-600'}>
                      {formatCurrency(Math.max(0, remainingAmount - payment.amount))}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            {errors.submit && (
              <motion.div 
                className="p-4 bg-red-50 border border-red-200 rounded-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <p className="text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-2" />
                  {errors.submit}
                </p>
              </motion.div>
            )}
            
            <div className="flex justify-end space-x-4">
              <motion.button
                type="button"
                onClick={() => router.back()}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Annuler
              </motion.button>
              
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className={`px-6 py-2 rounded-lg text-white flex items-center space-x-2 ${
                  isSubmitting 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-red-600 hover:bg-red-700'
                } transition-colors`}
                whileHover={!isSubmitting ? { scale: 1.05 } : {}}
                whileTap={!isSubmitting ? { scale: 0.95 } : {}}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Enregistrement...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Enregistrer le Paiement</span>
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </main>
    </div>
  )
}
