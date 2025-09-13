'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Plus, Eye, Edit, Trash2, Search, Filter, Download, Mail, FileText, Calendar, User, Copy, CreditCard, CheckCircle, AlertTriangle, Receipt, DollarSign } from 'lucide-react'

interface Invoice {
  id: string
  number: string
  clientName: string
  amount: number
  paidAmount: number
  status: 'Draft' | 'Sent' | 'Paid' | 'PartiallyPaid' | 'Overdue' | 'Credit'
  dueDate: string
  issuedDate: string
  isRecurring: boolean
}

const mockInvoices: Invoice[] = [
  {
    id: '1',
    number: 'INV-2024-00001',
    clientName: 'Acme Corporation',
    amount: 25000,
    paidAmount: 25000,
    status: 'Paid',
    dueDate: '2024-02-15',
    issuedDate: '2024-01-15',
    isRecurring: false
  },
  {
    id: '2',
    number: 'INV-2024-00002',
    clientName: 'TechStart SAS',
    amount: 18000,
    paidAmount: 9000,
    status: 'PartiallyPaid',
    dueDate: '2024-02-20',
    issuedDate: '2024-01-20',
    isRecurring: false
  },
  {
    id: '3',
    number: 'INV-2024-00003',
    clientName: 'Design Studio',
    amount: 12000,
    paidAmount: 0,
    status: 'Sent',
    dueDate: '2024-02-25',
    issuedDate: '2024-01-25',
    isRecurring: false
  },
  {
    id: '4',
    number: 'INV-2024-00004',
    clientName: 'Innovation Lab',
    amount: 35000,
    paidAmount: 0,
    status: 'Overdue',
    dueDate: '2024-01-10',
    issuedDate: '2023-12-10',
    isRecurring: false
  },
  {
    id: '5',
    number: 'INV-2024-00005',
    clientName: 'Global Solutions',
    amount: 45000,
    paidAmount: 0,
    status: 'Draft',
    dueDate: '2024-03-15',
    issuedDate: '2024-01-30',
    isRecurring: true
  }
]

export default function InvoicesPage() {
  const router = useRouter()
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = 
      invoice.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.clientName.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Draft': return 'bg-gray-100 text-gray-800'
      case 'Sent': return 'bg-blue-100 text-blue-800'
      case 'Paid': return 'bg-green-100 text-green-800'
      case 'PartiallyPaid': return 'bg-yellow-100 text-yellow-800'
      case 'Overdue': return 'bg-red-100 text-red-800'
      case 'Credit': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'Draft': return 'Brouillon'
      case 'Sent': return 'Émise'
      case 'Paid': return 'Payée'
      case 'PartiallyPaid': return 'Partiellement payée'
      case 'Overdue': return 'En retard'
      case 'Credit': return 'Avoir'
      default: return status
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR')
  }

  const isOverdue = (dueDate: string, status: string) => {
    return new Date(dueDate) < new Date() && !['Paid', 'Credit'].includes(status)
  }

  const getPaymentProgress = (invoice: Invoice) => {
    if (invoice.status === 'Paid') return 100
    if (invoice.status === 'Draft' || invoice.status === 'Sent') return 0
    return (invoice.paidAmount / Math.abs(invoice.amount)) * 100
  }

  const handleViewInvoice = (invoice: Invoice) => {
    router.push(`/dashboard/invoices/${invoice.id}`)
  }

  const handleEditInvoice = (invoice: Invoice) => {
    router.push(`/dashboard/invoices/${invoice.id}/edit`)
  }

  const handleDeleteInvoice = async (invoice: Invoice) => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer la facture "${invoice.number}" ?`)) {
      setInvoices(prev => prev.filter(i => i.id !== invoice.id))
    }
  }

  const totalAmount = filteredInvoices.reduce((sum, invoice) => sum + Math.abs(invoice.amount), 0)
  const totalPaid = filteredInvoices.reduce((sum, invoice) => sum + invoice.paidAmount, 0)
  const totalOutstanding = totalAmount - totalPaid

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Factures</h1>
              <p className="text-gray-600">Gérez vos factures et paiements</p>
            </div>
            
            <motion.button
              onClick={() => router.push('/dashboard/invoices/create')}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="h-4 w-4" />
              <span>Nouvelle Facture</span>
            </motion.button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div 
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Receipt className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Facturé</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalAmount)}</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Payé</p>
                <p className="text-2xl font-bold text-green-600">{formatCurrency(totalPaid)}</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <DollarSign className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">En Attente</p>
                <p className="text-2xl font-bold text-yellow-600">{formatCurrency(totalOutstanding)}</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">En Retard</p>
                <p className="text-2xl font-bold text-red-600">
                  {formatCurrency(filteredInvoices.filter(i => i.status === 'Overdue').reduce((sum, i) => sum + Math.abs(i.amount), 0))}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher une facture..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                />
              </div>
            </div>
            
            <div className="flex gap-4">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="all">Tous les statuts</option>
                <option value="Draft">Brouillon</option>
                <option value="Sent">Émise</option>
                <option value="Paid">Payée</option>
                <option value="PartiallyPaid">Partiellement payée</option>
                <option value="Overdue">En retard</option>
                <option value="Credit">Avoir</option>
              </select>
              
              <motion.button
                className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="h-4 w-4" />
                <span>Exporter CSV</span>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Invoices Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Numéro</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Montant</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Échéance</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Paiement</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredInvoices.map((invoice) => (
                  <motion.tr 
                    key={invoice.id}
                    className="hover:bg-gray-50"
                    whileHover={{ backgroundColor: '#f9fafb' }}
                    transition={{ duration: 0.2 }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <FileText className="h-4 w-4 text-gray-400 mr-2" />
                        <div>
                          <span className="text-sm font-medium text-gray-900">{invoice.number}</span>
                          {invoice.isRecurring && (
                            <span className="ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                              Récurrent
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <User className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900">{invoice.clientName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {formatCurrency(Math.abs(invoice.amount))}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadgeColor(invoice.status)}`}>
                        {getStatusLabel(invoice.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                        <span className={isOverdue(invoice.dueDate, invoice.status) ? 'text-red-600' : ''}>
                          {formatDate(invoice.dueDate)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="w-full">
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                          <span>{formatCurrency(invoice.paidAmount)}</span>
                          <span>{formatCurrency(Math.abs(invoice.amount))}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-green-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${getPaymentProgress(invoice)}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div className="flex items-center space-x-2">
                        <motion.button
                          onClick={() => handleViewInvoice(invoice)}
                          className="text-blue-600 hover:text-blue-800 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          title="Voir la facture"
                        >
                          <Eye className="h-4 w-4" />
                        </motion.button>
                        
                        <motion.button
                          onClick={() => handleEditInvoice(invoice)}
                          className="text-green-600 hover:text-green-800 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          title="Modifier"
                        >
                          <Edit className="h-4 w-4" />
                        </motion.button>
                        
                        <motion.button
                          className="text-red-600 hover:text-red-800 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          title="Générer PDF"
                        >
                          <Download className="h-4 w-4" />
                        </motion.button>
                        
                        <motion.button
                          className="text-purple-600 hover:text-purple-800 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          title="Envoyer par email"
                        >
                          <Mail className="h-4 w-4" />
                        </motion.button>
                        
                        {invoice.status !== 'Paid' && (
                          <motion.button
                            className="text-green-600 hover:text-green-800 transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            title="Enregistrer un paiement"
                          >
                            <CreditCard className="h-4 w-4" />
                          </motion.button>
                        )}
                        
                        <motion.button
                          onClick={() => handleDeleteInvoice(invoice)}
                          className="text-red-600 hover:text-red-800 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          title="Supprimer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-700">
                Affichage de {filteredInvoices.length} factures sur {invoices.length} total
              </p>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-700">Total facturé:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {formatCurrency(totalAmount)}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-700">Total payé:</span>
                  <span className="text-sm font-medium text-green-600">
                    {formatCurrency(totalPaid)}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-700">En attente:</span>
                  <span className="text-sm font-medium text-yellow-600">
                    {formatCurrency(totalOutstanding)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}