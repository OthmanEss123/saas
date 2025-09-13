'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Plus, Eye, Edit, Trash2, Search, Download, Mail, FileText, Calendar, User, Copy, Receipt, Clock } from 'lucide-react'

interface Quote {
  id: string
  number: string
  title: string
  clientName: string
  amount: number
  status: 'Draft' | 'Sent' | 'Accepted' | 'Rejected' | 'Expired'
  createdAt: string
  validUntil: string
}

const mockQuotes: Quote[] = [
  {
    id: '1',
    number: 'DEV-2024-001',
    title: 'Refonte E-commerce',
    clientName: 'Acme Corporation',
    amount: 25000,
    status: 'Accepted',
    createdAt: '2024-01-15',
    validUntil: '2024-02-15'
  },
  {
    id: '2',
    number: 'DEV-2024-002',
    title: 'Application Mobile',
    clientName: 'TechStart SAS',
    amount: 18000,
    status: 'Sent',
    createdAt: '2024-01-20',
    validUntil: '2024-02-20'
  },
  {
    id: '3',
    number: 'DEV-2024-003',
    title: 'Site Web Corporate',
    clientName: 'Design Studio',
    amount: 12000,
    status: 'Draft',
    createdAt: '2024-01-25',
    validUntil: '2024-02-25'
  }
]

export default function QuotesPage() {
  const router = useRouter()
  const [quotes, setQuotes] = useState<Quote[]>(mockQuotes)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredQuotes = quotes.filter(quote => {
    const matchesSearch = 
      quote.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      quote.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      quote.clientName.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || quote.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Draft': return 'bg-gray-100 text-gray-800'
      case 'Sent': return 'bg-blue-100 text-blue-800'
      case 'Accepted': return 'bg-green-100 text-green-800'
      case 'Rejected': return 'bg-red-100 text-red-800'
      case 'Expired': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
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

  const handleViewQuote = (quote: Quote) => {
    router.push(`/dashboard/quotes/${quote.id}`)
  }

  const handleEditQuote = (quote: Quote) => {
    router.push(`/dashboard/quotes/${quote.id}/edit`)
  }

  const handleDeleteQuote = async (quote: Quote) => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le devis "${quote.number}" ?`)) {
      setQuotes(prev => prev.filter(q => q.id !== quote.id))
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Devis</h1>
              <p className="text-gray-600">Gérez vos devis et propositions commerciales</p>
            </div>
            
            <motion.button
              onClick={() => router.push('/dashboard/quotes/create')}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="h-4 w-4" />
              <span>Nouveau Devis</span>
            </motion.button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher un devis..."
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
                <option value="Sent">Envoyé</option>
                <option value="Accepted">Accepté</option>
                <option value="Rejected">Refusé</option>
                <option value="Expired">Expiré</option>
              </select>
              
              <motion.button
                className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="h-4 w-4" />
                <span>Exporter</span>
              </motion.button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Numéro</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Titre</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Montant</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Créé le</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valide jusqu'au</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredQuotes.map((quote) => (
                  <motion.tr 
                    key={quote.id}
                    className="hover:bg-gray-50"
                    whileHover={{ backgroundColor: '#f9fafb' }}
                    transition={{ duration: 0.2 }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <FileText className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm font-medium text-gray-900">{quote.number}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{quote.title}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <User className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900">{quote.clientName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {formatCurrency(quote.amount)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadgeColor(quote.status)}`}>
                        {quote.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                        {formatDate(quote.createdAt)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 text-gray-400 mr-2" />
                        {formatDate(quote.validUntil)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div className="flex items-center space-x-2">
                        <motion.button
                          onClick={() => handleViewQuote(quote)}
                          className="text-blue-600 hover:text-blue-800 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          title="Voir le devis"
                        >
                          <Eye className="h-4 w-4" />
                        </motion.button>
                        
                        <motion.button
                          onClick={() => handleEditQuote(quote)}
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
                        
                        <motion.button
                          className="text-orange-600 hover:text-orange-800 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          title="Dupliquer"
                        >
                          <Copy className="h-4 w-4" />
                        </motion.button>
                        
                        {quote.status === 'Accepted' && (
                          <motion.button
                            className="text-green-600 hover:text-green-800 transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            title="Convertir en facture"
                          >
                            <Receipt className="h-4 w-4" />
                          </motion.button>
                        )}
                        
                        <motion.button
                          onClick={() => handleDeleteQuote(quote)}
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
                Affichage de {filteredQuotes.length} devis sur {quotes.length} total
              </p>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-700">Total:</span>
                <span className="text-sm font-medium text-green-600">
                  {formatCurrency(filteredQuotes.reduce((sum, quote) => sum + quote.amount, 0))}
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}