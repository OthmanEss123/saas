'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter, useParams } from 'next/navigation'
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  Plus,
  Mail, 
  Phone, 
  MapPin,
  Euro,
  Calendar,
  Building,
  User,
  FileText,
  Receipt,
  Briefcase,
  Activity,
  TrendingUp,
  Users,
  Clock,
  AlertCircle
} from 'lucide-react'

// TypeScript Interfaces
interface Client {
  id: string
  name: string
  contact: string
  email: string
  phone: string
  address: string
  city: string
  postalCode: string
  country: string
  industry: string
  status: 'Active' | 'Inactive' | 'Prospect'
  revenue: number
  totalProjects: number
  totalInvoices: number
  totalQuotes: number
  lastActivity: string
  createdAt: string
  notes: string
}

interface Contact {
  id: string
  name: string
  role: string
  email: string
  phone: string
  isPrimary: boolean
}

interface Quote {
  id: string
  number: string
  title: string
  amount: number
  status: 'Draft' | 'Sent' | 'Accepted' | 'Rejected' | 'Expired'
  createdAt: string
  validUntil: string
}

interface Invoice {
  id: string
  number: string
  title: string
  amount: number
  status: 'Draft' | 'Sent' | 'Paid' | 'Overdue'
  createdAt: string
  dueDate: string
  paidDate?: string
}

interface Project {
  id: string
  name: string
  description: string
  status: 'Active' | 'Completed' | 'On Hold'
  startDate: string
  endDate?: string
  budget: number
  progress: number
}

interface Activity {
  id: string
  type: 'Email' | 'Call' | 'Meeting' | 'Quote' | 'Invoice' | 'Project'
  description: string
  date: string
  user: string
}

// Mock Data
const mockClient: Client = {
  id: '1',
  name: 'Acme Corporation',
  contact: 'Jean Dupont',
  email: 'jean.dupont@acme.com',
  phone: '+33 1 23 45 67 89',
  address: '123 Avenue des Champs-Élysées',
  city: 'Paris',
  postalCode: '75008',
  country: 'France',
  industry: 'E-commerce',
  status: 'Active',
  revenue: 125000,
  totalProjects: 3,
  totalInvoices: 12,
  totalQuotes: 8,
  lastActivity: '2024-01-20',
  createdAt: '2023-06-01',
  notes: 'Client important avec un excellent historique de paiement. Préfère les communications par email.'
}

const mockContacts: Contact[] = [
  {
    id: '1',
    name: 'Jean Dupont',
    role: 'Directeur Général',
    email: 'jean.dupont@acme.com',
    phone: '+33 1 23 45 67 89',
    isPrimary: true
  },
  {
    id: '2',
    name: 'Marie Dubois',
    role: 'Responsable IT',
    email: 'marie.dubois@acme.com',
    phone: '+33 1 23 45 67 90',
    isPrimary: false
  },
  {
    id: '3',
    name: 'Pierre Martin',
    role: 'Comptable',
    email: 'pierre.martin@acme.com',
    phone: '+33 1 23 45 67 91',
    isPrimary: false
  }
]

const mockQuotes: Quote[] = [
  {
    id: '1',
    number: 'DEV-2024-001',
    title: 'Refonte E-commerce',
    amount: 25000,
    status: 'Accepted',
    createdAt: '2024-01-15',
    validUntil: '2024-02-15'
  },
  {
    id: '2',
    number: 'DEV-2024-002',
    title: 'Application Mobile',
    amount: 18000,
    status: 'Sent',
    createdAt: '2024-01-20',
    validUntil: '2024-02-20'
  }
]

const mockInvoices: Invoice[] = [
  {
    id: '1',
    number: 'FAC-2024-001',
    title: 'Facture Janvier 2024',
    amount: 8500,
    status: 'Paid',
    createdAt: '2024-01-01',
    dueDate: '2024-01-31',
    paidDate: '2024-01-28'
  },
  {
    id: '2',
    number: 'FAC-2024-002',
    title: 'Facture Février 2024',
    amount: 9200,
    status: 'Sent',
    createdAt: '2024-02-01',
    dueDate: '2024-02-28'
  }
]

const mockProjects: Project[] = [
  {
    id: '1',
    name: 'E-commerce Redesign',
    description: 'Refonte complète de la plateforme e-commerce',
    status: 'Active',
    startDate: '2024-01-15',
    endDate: '2024-03-15',
    budget: 25000,
    progress: 65
  },
  {
    id: '2',
    name: 'Application Mobile',
    description: 'Développement d\'une application mobile iOS/Android',
    status: 'Active',
    startDate: '2024-02-01',
    endDate: '2024-05-01',
    budget: 18000,
    progress: 25
  }
]

const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'Email',
    description: 'Email envoyé concernant le projet E-commerce',
    date: '2024-01-20',
    user: 'Marie Dubois'
  },
  {
    id: '2',
    type: 'Call',
    description: 'Appel téléphonique - Discussion sur le budget',
    date: '2024-01-19',
    user: 'Jean Dupont'
  },
  {
    id: '3',
    type: 'Invoice',
    description: 'Facture FAC-2024-002 envoyée',
    date: '2024-01-18',
    user: 'Système'
  }
]

export default function ClientDetailsPage() {
  const router = useRouter()
  const params = useParams()
  const [activeTab, setActiveTab] = useState('overview')
  const [isLoading, setIsLoading] = useState(false)

  // In real app, fetch client data based on params.id
  const client = mockClient

  // Helper functions
  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800'
      case 'Inactive': return 'bg-gray-100 text-gray-800'
      case 'Prospect': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getQuoteStatusColor = (status: string) => {
    switch (status) {
      case 'Accepted': return 'bg-green-100 text-green-800'
      case 'Sent': return 'bg-blue-100 text-blue-800'
      case 'Draft': return 'bg-gray-100 text-gray-800'
      case 'Rejected': return 'bg-red-100 text-red-800'
      case 'Expired': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getInvoiceStatusColor = (status: string) => {
    switch (status) {
      case 'Paid': return 'bg-green-100 text-green-800'
      case 'Sent': return 'bg-blue-100 text-blue-800'
      case 'Draft': return 'bg-gray-100 text-gray-800'
      case 'Overdue': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getProjectStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800'
      case 'Completed': return 'bg-gray-100 text-gray-800'
      case 'On Hold': return 'bg-yellow-100 text-yellow-800'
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

  // Tab configuration
  const tabs = [
    { id: 'overview', label: 'Aperçu', icon: User },
    { id: 'quotes', label: 'Devis', icon: FileText },
    { id: 'invoices', label: 'Factures', icon: Receipt },
    { id: 'projects', label: 'Projets', icon: Briefcase },
    { id: 'activity', label: 'Activité', icon: Activity }
  ]

  // Action handlers
  const handleEditClient = () => {
    router.push(`/dashboard/clients/${client.id}/edit`)
  }

  const handleDeleteClient = async () => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le client "${client.name}" ?`)) {
      setIsLoading(true)
      try {
        // TODO: API call to delete client
        // await fetch(`/api/clients/${client.id}`, { method: 'DELETE' })
        await new Promise(resolve => setTimeout(resolve, 1000))
        router.push('/dashboard/clients')
      } catch (error) {
        console.error('Error deleting client:', error)
      } finally {
        setIsLoading(false)
      }
    }
  }

  const handleCreateQuote = () => {
    router.push(`/dashboard/quotes/create?clientId=${client.id}`)
  }

  const handleCreateInvoice = () => {
    router.push(`/dashboard/invoices/create?clientId=${client.id}`)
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
                <h1 className="text-2xl font-bold text-gray-900">{client.name}</h1>
                <div className="flex items-center space-x-2">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadgeColor(client.status)}`}>
                    {client.status}
                  </span>
                  <span className="text-gray-600">•</span>
                  <span className="text-gray-600">{client.industry}</span>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <motion.button
                onClick={handleCreateQuote}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FileText className="h-4 w-4" />
                <span>Nouveau Devis</span>
              </motion.button>
              
              <motion.button
                onClick={handleCreateInvoice}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Receipt className="h-4 w-4" />
                <span>Nouvelle Facture</span>
              </motion.button>
              
              <motion.button
                onClick={handleEditClient}
                className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Edit className="h-4 w-4" />
                <span>Modifier</span>
              </motion.button>
              
              <motion.button
                onClick={handleDeleteClient}
                disabled={isLoading}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2 disabled:opacity-50"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Trash2 className="h-4 w-4" />
                <span>{isLoading ? 'Suppression...' : 'Supprimer'}</span>
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors ${
                      activeTab === tab.id
                        ? 'border-red-500 text-red-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* KPI Cards */}
                <div className="lg:col-span-2">
                  <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                    <TrendingUp className="h-5 w-5 text-red-600 mr-2" />
                    Indicateurs Clés
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <motion.div 
                      className="bg-gray-50 p-4 rounded-lg"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex items-center">
                        <Euro className="h-8 w-8 text-green-600" />
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-600">Chiffre d'Affaires</p>
                          <p className="text-2xl font-bold text-gray-900">{formatCurrency(client.revenue)}</p>
                        </div>
                      </div>
                    </motion.div>
                    
                    <motion.div 
                      className="bg-gray-50 p-4 rounded-lg"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex items-center">
                        <Briefcase className="h-8 w-8 text-blue-600" />
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-600">Projets</p>
                          <p className="text-2xl font-bold text-gray-900">{client.totalProjects}</p>
                        </div>
                      </div>
                    </motion.div>
                    
                    <motion.div 
                      className="bg-gray-50 p-4 rounded-lg"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex items-center">
                        <Receipt className="h-8 w-8 text-purple-600" />
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-600">Factures</p>
                          <p className="text-2xl font-bold text-gray-900">{client.totalInvoices}</p>
                        </div>
                      </div>
                    </motion.div>
                    
                    <motion.div 
                      className="bg-gray-50 p-4 rounded-lg"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex items-center">
                        <FileText className="h-8 w-8 text-orange-600" />
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-600">Devis</p>
                          <p className="text-2xl font-bold text-gray-900">{client.totalQuotes}</p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Contact Information */}
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                    <Users className="h-5 w-5 text-red-600 mr-2" />
                    Contacts
                  </h2>
                  
                  <div className="space-y-4">
                    {mockContacts.map((contact) => (
                      <div key={contact.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-medium text-gray-900">{contact.name}</h3>
                            <p className="text-sm text-gray-600">{contact.role}</p>
                            {contact.isPrimary && (
                              <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 mt-1">
                                Principal
                              </span>
                            )}
                          </div>
                        </div>
                        
                        <div className="mt-3 space-y-2">
                          <div className="flex items-center text-sm text-gray-600">
                            <Mail className="h-4 w-4 mr-2" />
                            {contact.email}
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <Phone className="h-4 w-4 mr-2" />
                            {contact.phone}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Client Information */}
              <div className="mt-8">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Informations Client</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">Adresse</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2" />
                        {client.address}
                      </div>
                      <div className="ml-6">
                        {client.postalCode} {client.city}
                      </div>
                      <div className="ml-6">
                        {client.country}
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">Informations Générales</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2" />
                        Client depuis: {formatDate(client.createdAt)}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2" />
                        Dernière activité: {formatDate(client.lastActivity)}
                      </div>
                    </div>
                  </div>
                </div>
                
                {client.notes && (
                  <div className="mt-6">
                    <h3 className="font-medium text-gray-900 mb-3">Notes</h3>
                    <p className="text-sm text-gray-600 bg-gray-50 p-4 rounded-lg">{client.notes}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Quotes Tab */}
          {activeTab === 'quotes' && (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Devis</h2>
                <motion.button
                  onClick={handleCreateQuote}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Plus className="h-4 w-4" />
                  <span>Nouveau Devis</span>
                </motion.button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Numéro</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Titre</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Montant</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Créé le</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valide jusqu'au</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {mockQuotes.map((quote) => (
                      <tr key={quote.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{quote.number}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{quote.title}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatCurrency(quote.amount)}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getQuoteStatusColor(quote.status)}`}>
                            {quote.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatDate(quote.createdAt)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatDate(quote.validUntil)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Invoices Tab */}
          {activeTab === 'invoices' && (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Factures</h2>
                <motion.button
                  onClick={handleCreateInvoice}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Plus className="h-4 w-4" />
                  <span>Nouvelle Facture</span>
                </motion.button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Numéro</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Titre</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Montant</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Créé le</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Échéance</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {mockInvoices.map((invoice) => (
                      <tr key={invoice.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{invoice.number}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{invoice.title}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatCurrency(invoice.amount)}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getInvoiceStatusColor(invoice.status)}`}>
                            {invoice.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatDate(invoice.createdAt)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatDate(invoice.dueDate)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Projects Tab */}
          {activeTab === 'projects' && (
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Projets</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {mockProjects.map((project) => (
                  <div key={project.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getProjectStatusColor(project.status)}`}>
                        {project.status}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 mb-4">{project.description}</p>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Budget:</span>
                        <span className="font-medium">{formatCurrency(project.budget)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Période:</span>
                        <span className="font-medium">
                          {formatDate(project.startDate)} - {project.endDate ? formatDate(project.endDate) : 'En cours'}
                        </span>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">Progression:</span>
                          <span className="font-medium">{project.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-red-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Activity Tab */}
          {activeTab === 'activity' && (
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Activité Récente</h2>
              
              <div className="space-y-4">
                {mockActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                      <Activity className="h-4 w-4 text-red-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.description}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-xs text-gray-500">{formatDate(activity.date)}</span>
                        <span className="text-xs text-gray-500">•</span>
                        <span className="text-xs text-gray-500">{activity.user}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
