'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { 
  Plus, 
  Eye, 
  Edit, 
  Trash2,
  Search,
  Filter,
  Download,
  Mail,
  Phone,
  MapPin,
  Euro,
  Calendar,
  Building,
  User,
  MoreVertical
} from 'lucide-react'

// TypeScript Interfaces
interface Client {
  id: string
  name: string
  contact: string
  email: string
  phone: string
  city: string
  revenue: number
  lastInvoice: string
  status: 'Active' | 'Inactive' | 'Prospect'
  industry: string
  createdAt: string
  totalProjects: number
  totalInvoices: number
}

interface ColumnConfig {
  key: keyof Client
  label: string
  visible: boolean
  width?: string
}

// Mock Data
const mockClients: Client[] = [
  {
    id: '1',
    name: 'Acme Corporation',
    contact: 'Jean Dupont',
    email: 'jean.dupont@acme.com',
    phone: '+33 1 23 45 67 89',
    city: 'Paris',
    revenue: 125000,
    lastInvoice: '2024-01-15',
    status: 'Active',
    industry: 'E-commerce',
    createdAt: '2023-06-01',
    totalProjects: 3,
    totalInvoices: 12
  },
  {
    id: '2',
    name: 'TechStart SAS',
    contact: 'Marie Martin',
    email: 'marie.martin@techstart.fr',
    phone: '+33 4 56 78 90 12',
    city: 'Lyon',
    revenue: 85000,
    lastInvoice: '2024-01-10',
    status: 'Active',
    industry: 'Technology',
    createdAt: '2023-08-15',
    totalProjects: 2,
    totalInvoices: 8
  },
  {
    id: '3',
    name: 'Design Studio',
    contact: 'Pierre Moreau',
    email: 'pierre@designstudio.fr',
    phone: '+33 2 34 56 78 90',
    city: 'Marseille',
    revenue: 45000,
    lastInvoice: '2023-12-20',
    status: 'Inactive',
    industry: 'Design',
    createdAt: '2023-03-10',
    totalProjects: 1,
    totalInvoices: 5
  },
  {
    id: '4',
    name: 'Innovation Lab',
    contact: 'Sophie Laurent',
    email: 'sophie@innovationlab.com',
    phone: '+33 5 67 89 01 23',
    city: 'Toulouse',
    revenue: 0,
    lastInvoice: '',
    status: 'Prospect',
    industry: 'Research',
    createdAt: '2024-01-05',
    totalProjects: 0,
    totalInvoices: 0
  },
  {
    id: '5',
    name: 'Global Solutions',
    contact: 'Thomas Petit',
    email: 'thomas@globalsolutions.fr',
    phone: '+33 1 98 76 54 32',
    city: 'Paris',
    revenue: 200000,
    lastInvoice: '2024-01-20',
    status: 'Active',
    industry: 'Consulting',
    createdAt: '2022-11-20',
    totalProjects: 5,
    totalInvoices: 25
  }
]

// Default column configuration
const defaultColumns: ColumnConfig[] = [
  { key: 'name', label: 'Nom', visible: true, width: '200px' },
  { key: 'contact', label: 'Contact', visible: true, width: '150px' },
  { key: 'email', label: 'Email', visible: true, width: '200px' },
  { key: 'phone', label: 'Téléphone', visible: true, width: '150px' },
  { key: 'city', label: 'Ville', visible: true, width: '120px' },
  { key: 'revenue', label: 'CA (€)', visible: true, width: '120px' },
  { key: 'lastInvoice', label: 'Dernière facture', visible: true, width: '150px' },
  { key: 'status', label: 'Statut', visible: true, width: '100px' }
]

export default function ClientsPage() {
  const router = useRouter()
  const [clients, setClients] = useState<Client[]>(mockClients)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [columns, setColumns] = useState<ColumnConfig[]>(defaultColumns)
  const [showColumnConfig, setShowColumnConfig] = useState(false)
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)

  // Filter clients based on search and status
  const filteredClients = clients.filter(client => {
    const matchesSearch = 
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.city.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || client.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  // Helper functions
  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800'
      case 'Inactive': return 'bg-gray-100 text-gray-800'
      case 'Prospect': return 'bg-blue-100 text-blue-800'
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
    if (!dateString) return 'Aucune'
    return new Date(dateString).toLocaleDateString('fr-FR')
  }

  // Handle column visibility toggle
  const toggleColumn = (columnKey: keyof Client) => {
    setColumns(prev => prev.map(col => 
      col.key === columnKey ? { ...col, visible: !col.visible } : col
    ))
  }

  // Handle client actions
  const handleViewClient = (client: Client) => {
    router.push(`/dashboard/clients/${client.id}`)
  }

  const handleEditClient = (client: Client) => {
    router.push(`/dashboard/clients/${client.id}/edit`)
  }

  const handleDeleteClient = async (client: Client) => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le client "${client.name}" ?`)) {
      try {
        // TODO: API call to delete client
        // await fetch(`/api/clients/${client.id}`, { method: 'DELETE' })
        setClients(prev => prev.filter(c => c.id !== client.id))
      } catch (error) {
        console.error('Error deleting client:', error)
      }
    }
  }

  const handleCreateQuote = (client: Client) => {
    router.push(`/dashboard/quotes/create?clientId=${client.id}`)
  }

  const handleCreateInvoice = (client: Client) => {
    router.push(`/dashboard/invoices/create?clientId=${client.id}`)
  }

  // Get visible columns
  const visibleColumns = columns.filter(col => col.visible)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
              <p className="text-gray-600">Gérez vos clients et leurs informations</p>
            </div>
            
            <div className="flex space-x-3">
              <motion.button
                onClick={() => setShowColumnConfig(!showColumnConfig)}
                className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Filter className="h-4 w-4" />
                <span>Colonnes</span>
              </motion.button>
              
              <motion.button
                onClick={() => router.push('/dashboard/clients/add')}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Plus className="h-4 w-4" />
                <span>Nouveau Client</span>
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher un client..."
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
                <option value="Active">Actif</option>
                <option value="Inactive">Inactif</option>
                <option value="Prospect">Prospect</option>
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

        {/* Column Configuration */}
        {showColumnConfig && (
          <motion.div 
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Configuration des colonnes</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {columns.map((column) => (
                <label key={column.key} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={column.visible}
                    onChange={() => toggleColumn(column.key)}
                    className="rounded border-gray-300 text-red-600 focus:ring-red-500"
                  />
                  <span className="text-sm text-gray-700">{column.label}</span>
                </label>
              ))}
            </div>
          </motion.div>
        )}

        {/* Clients Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {visibleColumns.map((column) => (
                    <th
                      key={column.key}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      style={{ width: column.width }}
                    >
                      {column.label}
                    </th>
                  ))}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredClients.map((client) => (
                  <motion.tr 
                    key={client.id}
                    className="hover:bg-gray-50"
                    whileHover={{ backgroundColor: '#f9fafb' }}
                    transition={{ duration: 0.2 }}
                  >
                    {visibleColumns.map((column) => (
                      <td key={column.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {column.key === 'name' && (
                          <div className="flex items-center">
                            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-3">
                              <Building className="h-4 w-4 text-red-600" />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">{client.name}</div>
                              <div className="text-sm text-gray-500">{client.industry}</div>
                            </div>
                          </div>
                        )}
                        {column.key === 'contact' && (
                          <div className="flex items-center">
                            <User className="h-4 w-4 text-gray-400 mr-2" />
                            {client.contact}
                          </div>
                        )}
                        {column.key === 'email' && (
                          <div className="flex items-center">
                            <Mail className="h-4 w-4 text-gray-400 mr-2" />
                            {client.email}
                          </div>
                        )}
                        {column.key === 'phone' && (
                          <div className="flex items-center">
                            <Phone className="h-4 w-4 text-gray-400 mr-2" />
                            {client.phone}
                          </div>
                        )}
                        {column.key === 'city' && (
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                            {client.city}
                          </div>
                        )}
                        {column.key === 'revenue' && (
                          <span className="font-medium text-green-600">
                            {formatCurrency(client.revenue)}
                          </span>
                        )}
                        {column.key === 'lastInvoice' && (
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                            {formatDate(client.lastInvoice)}
                          </div>
                        )}
                        {column.key === 'status' && (
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadgeColor(client.status)}`}>
                            {client.status}
                          </span>
                        )}
                      </td>
                    ))}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div className="flex items-center space-x-2">
                        <motion.button
                          onClick={() => handleViewClient(client)}
                          className="text-blue-600 hover:text-blue-800 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          title="Voir les détails"
                        >
                          <Eye className="h-4 w-4" />
                        </motion.button>
                        
                        <motion.button
                          onClick={() => handleEditClient(client)}
                          className="text-green-600 hover:text-green-800 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          title="Modifier"
                        >
                          <Edit className="h-4 w-4" />
                        </motion.button>
                        
                        <motion.button
                          onClick={() => handleDeleteClient(client)}
                          className="text-red-600 hover:text-red-800 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          title="Supprimer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </motion.button>
                        
                        <div className="relative group">
                          <motion.button
                            className="text-gray-600 hover:text-gray-800 transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            title="Plus d'actions"
                          >
                            <MoreVertical className="h-4 w-4" />
                          </motion.button>
                          
                          {/* Dropdown Menu */}
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                            <div className="py-1">
                              <button
                                onClick={() => handleCreateQuote(client)}
                                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                              >
                                Créer un devis
                              </button>
                              <button
                                onClick={() => handleCreateInvoice(client)}
                                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                              >
                                Créer une facture
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Table Footer */}
          <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-700">
                Affichage de {filteredClients.length} client(s) sur {clients.length} total
              </p>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-700">Total CA:</span>
                <span className="text-sm font-medium text-green-600">
                  {formatCurrency(clients.reduce((sum, client) => sum + client.revenue, 0))}
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
