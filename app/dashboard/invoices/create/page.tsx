'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  Save, 
  Download,
  Mail,
  Plus,
  Trash2,
  Euro,
  Percent,
  Calendar,
  User,
  Building,
  FileText,
  AlertCircle,
  CreditCard,
  Clock
} from 'lucide-react'

interface InvoiceLine {
  id: string
  productId: string
  description: string
  quantity: number
  unitPrice: number
  vatRate: number
  discount: number
}

interface Invoice {
  id?: string
  number: string
  clientId: string
  clientName: string
  clientAddress: string
  clientCity: string
  clientPostalCode: string
  clientCountry: string
  dueDate: string
  issuedDate: string
  paymentTerms: string
  notes: string
  lines: InvoiceLine[]
  status: 'Draft' | 'Sent' | 'Paid' | 'PartiallyPaid' | 'Overdue' | 'Credit'
  isRecurring: boolean
  recurringFrequency?: 'monthly' | 'quarterly' | 'yearly'
}

// Mock data for products/services catalog
const mockProducts = [
  { id: '1', name: 'Développement Web', description: 'Site web responsive', unitPrice: 500 },
  { id: '2', name: 'Application Mobile', description: 'App iOS/Android', unitPrice: 800 },
  { id: '3', name: 'Design UI/UX', description: 'Interface utilisateur', unitPrice: 300 },
  { id: '4', name: 'Consulting', description: 'Conseil stratégique', unitPrice: 200 },
  { id: '5', name: 'Formation', description: 'Formation équipe', unitPrice: 150 }
]

export default function CreateInvoicePage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  
  const [invoice, setInvoice] = useState<Invoice>({
    number: `INV-${new Date().getFullYear()}-${String(Date.now()).slice(-5)}`,
    clientId: '',
    clientName: '',
    clientAddress: '',
    clientCity: '',
    clientPostalCode: '',
    clientCountry: 'France',
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    issuedDate: new Date().toISOString().split('T')[0],
    paymentTerms: 'Paiement à 30 jours',
    notes: '',
    lines: [],
    status: 'Draft',
    isRecurring: false
  })

  // Validation function
  const validateInvoice = (): boolean => {
    const newErrors: Record<string, string> = {}
    
    if (!invoice.clientName.trim()) {
      newErrors.clientName = 'Le nom du client est requis'
    }
    
    if (!invoice.clientAddress.trim()) {
      newErrors.clientAddress = 'L\'adresse est requise'
    }
    
    if (!invoice.dueDate) {
      newErrors.dueDate = 'La date d\'échéance est requise'
    }
    
    if (invoice.lines.length === 0) {
      newErrors.lines = 'Au moins une ligne est requise'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateInvoice()) {
      return
    }
    
    setIsSubmitting(true)
    
    try {
      // TODO: Replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      router.push('/dashboard/invoices')
    } catch (error) {
      console.error('Error creating invoice:', error)
      setErrors({ submit: 'Erreur lors de la création de la facture' })
    } finally {
      setIsSubmitting(false)
    }
  }

  // Add new line
  const addLine = () => {
    const newLine: InvoiceLine = {
      id: Date.now().toString(),
      productId: '',
      description: '',
      quantity: 1,
      unitPrice: 0,
      vatRate: 20,
      discount: 0
    }
    setInvoice(prev => ({ ...prev, lines: [...prev.lines, newLine] }))
  }

  // Update line
  const updateLine = (lineId: string, field: keyof InvoiceLine, value: any) => {
    setInvoice(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }))
  }

  // Remove line
  const removeLine = (lineId: string) => {
    setInvoice(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }))
  }

  // Calculate totals
  const calculateLineTotal = (line: InvoiceLine) => {
    const subtotal = line.quantity * line.unitPrice
    const discountAmount = subtotal * (line.discount / 100)
    const afterDiscount = subtotal - discountAmount
    const vatAmount = afterDiscount * (line.vatRate / 100)
    return {
      subtotal,
      discountAmount,
      afterDiscount,
      vatAmount,
      total: afterDiscount + vatAmount
    }
  }

  const calculateTotals = () => {
    const totals = invoice.lines.reduce((acc, line) => {
      const lineTotal = calculateLineTotal(line)
      acc.subtotal += lineTotal.afterDiscount
      acc.vatAmount += lineTotal.vatAmount
      acc.total += lineTotal.total
      return acc
    }, { subtotal: 0, vatAmount: 0, total: 0 })

    return totals
  }

  const totals = calculateTotals()

  // Handle product selection
  const handleProductSelect = (lineId: string, productId: string) => {
    const product = mockProducts.find(p => p.id === productId)
    if (product) {
      updateLine(lineId, 'productId', productId)
      updateLine(lineId, 'description', product.description)
      updateLine(lineId, 'unitPrice', product.unitPrice)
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
                <h1 className="text-2xl font-bold text-gray-900">Nouvelle Facture</h1>
                <p className="text-gray-600">Créer une nouvelle facture</p>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <motion.button
                className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="h-4 w-4" />
                <span>PDF</span>
              </motion.button>
              
              <motion.button
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail className="h-4 w-4" />
                <span>Envoyer</span>
              </motion.button>
              
              <motion.button
                type="submit"
                form="invoice-form"
                disabled={isSubmitting}
                className={`px-4 py-2 rounded-lg text-white flex items-center space-x-2 ${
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
                    <span>Enregistrer</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form id="invoice-form" onSubmit={handleSubmit} className="space-y-8">
          {/* Invoice Header */}
          <motion.div 
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <FileText className="h-5 w-5 text-red-600 mr-2" />
              Informations de la Facture
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Numéro de facture
                </label>
                <input
                  type="text"
                  value={invoice.number}
                  onChange={(e) => setInvoice(prev => ({ ...prev, number: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date d'émission *
                </label>
                <input
                  type="date"
                  value={invoice.issuedDate}
                  onChange={(e) => setInvoice(prev => ({ ...prev, issuedDate: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date d'échéance *
                </label>
                <input
                  type="date"
                  value={invoice.dueDate}
                  onChange={(e) => setInvoice(prev => ({ ...prev, dueDate: e.target.value }))}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                    errors.dueDate ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.dueDate && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.dueDate}
                  </p>
                )}
              </div>
            </div>
            
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Conditions de paiement
                </label>
                <input
                  type="text"
                  value={invoice.paymentTerms}
                  onChange={(e) => setInvoice(prev => ({ ...prev, paymentTerms: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                />
              </div>
              
              <div className="flex items-center space-x-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={invoice.isRecurring}
                    onChange={(e) => setInvoice(prev => ({ ...prev, isRecurring: e.target.checked }))}
                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700">Facture récurrente</span>
                </label>
                
                {invoice.isRecurring && (
                  <select
                    value={invoice.recurringFrequency || 'monthly'}
                    onChange={(e) => setInvoice(prev => ({ ...prev, recurringFrequency: e.target.value as any }))}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  >
                    <option value="monthly">Mensuel</option>
                    <option value="quarterly">Trimestriel</option>
                    <option value="yearly">Annuel</option>
                  </select>
                )}
              </div>
            </div>
          </motion.div>

          {/* Client Information */}
          <motion.div 
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <Building className="h-5 w-5 text-red-600 mr-2" />
              Informations Client
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom du client *
                </label>
                <input
                  type="text"
                  value={invoice.clientName}
                  onChange={(e) => setInvoice(prev => ({ ...prev, clientName: e.target.value }))}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                    errors.clientName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Ex: Acme Corporation"
                />
                {errors.clientName && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.clientName}
                  </p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Adresse *
                </label>
                <input
                  type="text"
                  value={invoice.clientAddress}
                  onChange={(e) => setInvoice(prev => ({ ...prev, clientAddress: e.target.value }))}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                    errors.clientAddress ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Ex: 123 Avenue des Champs-Élysées"
                />
                {errors.clientAddress && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.clientAddress}
                  </p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Code postal
                </label>
                <input
                  type="text"
                  value={invoice.clientPostalCode}
                  onChange={(e) => setInvoice(prev => ({ ...prev, clientPostalCode: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Ex: 75008"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ville
                </label>
                <input
                  type="text"
                  value={invoice.clientCity}
                  onChange={(e) => setInvoice(prev => ({ ...prev, clientCity: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Ex: Paris"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pays
                </label>
                <input
                  type="text"
                  value={invoice.clientCountry}
                  onChange={(e) => setInvoice(prev => ({ ...prev, clientCountry: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                />
              </div>
            </div>
          </motion.div>

          {/* Invoice Lines */}
          <motion.div 
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Lignes de la Facture</h2>
              <motion.button
                type="button"
                onClick={addLine}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Plus className="h-4 w-4" />
                <span>Ajouter une ligne</span>
              </motion.button>
            </div>
            
            {invoice.lines.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Aucune ligne ajoutée</p>
                <p className="text-sm">Cliquez sur "Ajouter une ligne" pour commencer</p>
              </div>
            ) : (
              <div className="space-y-4">
                {invoice.lines.map((line, index) => {
                  const lineTotal = calculateLineTotal(line)
                  return (
                    <div key={line.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-gray-700">Ligne {index + 1}</span>
                        <motion.button
                          type="button"
                          onClick={() => removeLine(line.id)}
                          className="text-red-600 hover:text-red-800 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </motion.button>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Produit/Service
                          </label>
                          <select
                            value={line.productId}
                            onChange={(e) => handleProductSelect(line.id, e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                          >
                            <option value="">Sélectionner un produit</option>
                            {mockProducts.map((product) => (
                              <option key={product.id} value={product.id}>
                                {product.name} - {product.description}
                              </option>
                            ))}
                          </select>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Description
                          </label>
                          <input
                            type="text"
                            value={line.description}
                            onChange={(e) => updateLine(line.id, 'description', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Qté
                          </label>
                          <input
                            type="number"
                            min="0"
                            step="0.1"
                            value={line.quantity}
                            onChange={(e) => updateLine(line.id, 'quantity', Number(e.target.value))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            PU HT (€)
                          </label>
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={line.unitPrice}
                            onChange={(e) => updateLine(line.id, 'unitPrice', Number(e.target.value))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            TVA (%)
                          </label>
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={line.vatRate}
                            onChange={(e) => updateLine(line.id, 'vatRate', Number(e.target.value))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                          />
                        </div>
                      </div>
                      
                      <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Remise (%)
                          </label>
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={line.discount}
                            onChange={(e) => updateLine(line.id, 'discount', Number(e.target.value))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                          />
                        </div>
                        
                        <div className="flex items-end">
                          <div className="w-full">
                            <p className="text-sm font-medium text-gray-700 mb-2">Total HT</p>
                            <p className="text-lg font-bold text-gray-900">
                              {lineTotal.afterDiscount.toFixed(2)} €
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-end">
                          <div className="w-full">
                            <p className="text-sm font-medium text-gray-700 mb-2">TVA</p>
                            <p className="text-lg font-bold text-gray-900">
                              {lineTotal.vatAmount.toFixed(2)} €
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-end">
                          <div className="w-full">
                            <p className="text-sm font-medium text-gray-700 mb-2">Total TTC</p>
                            <p className="text-lg font-bold text-red-600">
                              {lineTotal.total.toFixed(2)} €
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
            
            {errors.lines && (
              <p className="mt-4 text-sm text-red-600 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.lines}
              </p>
            )}
          </motion.div>

          {/* Totals */}
          <motion.div 
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Totaux</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-700 mb-2">Total HT</p>
                <p className="text-2xl font-bold text-gray-900">
                  {totals.subtotal.toFixed(2)} €
                </p>
              </div>
              
              <div className="text-center">
                <p className="text-sm font-medium text-gray-700 mb-2">TVA</p>
                <p className="text-2xl font-bold text-gray-900">
                  {totals.vatAmount.toFixed(2)} €
                </p>
              </div>
              
              <div className="text-center">
                <p className="text-sm font-medium text-gray-700 mb-2">Total TTC</p>
                <p className="text-3xl font-bold text-red-600">
                  {totals.total.toFixed(2)} €
                </p>
              </div>
            </div>
          </motion.div>

          {/* Notes */}
          <motion.div 
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Notes</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notes additionnelles
              </label>
              <textarea
                value={invoice.notes}
                onChange={(e) => setInvoice(prev => ({ ...prev, notes: e.target.value }))}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                placeholder="Notes additionnelles..."
              />
            </div>
          </motion.div>
          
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
        </form>
      </main>
    </div>
  )
}
