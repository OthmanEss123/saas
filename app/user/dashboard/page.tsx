'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { 
  Plus, 
  Clock, 
  Euro, 
  Calendar, 
  Briefcase,
  User,
  MapPin,
  Phone,
  Mail,
  Edit,
  Trash2,
  Save,
  X,
  AlertCircle,
  FileText
} from 'lucide-react'

// TypeScript Interfaces
interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  role: string
  dailyRate: number
  location: string
  avatar?: string
}

interface Project {
  id: string
  name: string
  description: string
  clientName: string
  status: 'Active' | 'Completed' | 'On Hold'
  startDate: string
  endDate?: string
  totalHours: number
  totalCost: number
}

interface WorkLog {
  id: string
  date: string
  hoursWorked: number
  workDescription: string
  additionalCharges: number
  totalCost: number
}

interface WorkEntryForm {
  date: string
  hoursWorked: number
  workDescription: string
  additionalCharges: number
}

// Mock Data
const mockUser: User = {
  id: '1',
  firstName: 'Marie',
  lastName: 'Dubois',
  email: 'marie.dubois@email.com',
  phone: '+33 6 12 34 56 78',
  role: 'Senior Designer',
  dailyRate: 450,
  location: 'Paris, France'
}

const mockProject: Project = {
  id: '1',
  name: 'E-commerce Redesign',
  description: 'Complete redesign of the e-commerce platform with modern UI/UX, performance optimization, and new payment features integration.',
  clientName: 'Acme Corporation',
  status: 'Active',
  startDate: '2024-01-15',
  endDate: '2024-03-15',
  totalHours: 120,
  totalCost: 5400
}

const mockWorkLogs: WorkLog[] = [
  {
    id: '1',
    date: '2024-01-20',
    hoursWorked: 8,
    workDescription: 'UI mockups for homepage and product pages',
    additionalCharges: 0,
    totalCost: 450
  },
  {
    id: '2',
    date: '2024-01-19',
    hoursWorked: 7.5,
    workDescription: 'User research and wireframing',
    additionalCharges: 25,
    totalCost: 443.75
  },
  {
    id: '3',
    date: '2024-01-18',
    hoursWorked: 8,
    workDescription: 'Design system creation and component library',
    additionalCharges: 0,
    totalCost: 450
  },
  {
    id: '4',
    date: '2024-01-17',
    hoursWorked: 6,
    workDescription: 'Client meeting and requirements gathering',
    additionalCharges: 15,
    totalCost: 352.5
  },
  {
    id: '5',
    date: '2024-01-16',
    hoursWorked: 8,
    workDescription: 'Initial project setup and design exploration',
    additionalCharges: 0,
    totalCost: 450
  }
]

export default function UserDashboard() {
  const router = useRouter()
  const [workLogs, setWorkLogs] = useState<WorkLog[]>(mockWorkLogs)
  const [showAddModal, setShowAddModal] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  
  const [workEntry, setWorkEntry] = useState<WorkEntryForm>({
    date: new Date().toISOString().split('T')[0],
    hoursWorked: 8,
    workDescription: '',
    additionalCharges: 0
  })

  // Calculate totals
  const totalHours = workLogs.reduce((sum, log) => sum + log.hoursWorked, 0)
  const totalCharges = workLogs.reduce((sum, log) => sum + log.additionalCharges, 0)
  const totalCost = workLogs.reduce((sum, log) => sum + log.totalCost, 0)
  const totalDays = new Set(workLogs.map(log => log.date)).size

  // Helper functions
  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800'
      case 'Completed': return 'bg-gray-100 text-gray-800'
      case 'On Hold': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getRoleBadgeColor = (role: string) => {
    if (role.toLowerCase().includes('senior')) return 'bg-purple-100 text-purple-800'
    if (role.toLowerCase().includes('designer')) return 'bg-blue-100 text-blue-800'
    if (role.toLowerCase().includes('developer')) return 'bg-green-100 text-green-800'
    return 'bg-gray-100 text-gray-800'
  }

  // Validation function
  const validateWorkEntry = (): boolean => {
    const newErrors: Record<string, string> = {}
    
    if (!workEntry.date) {
      newErrors.date = 'La date est requise'
    }
    
    if (workEntry.hoursWorked <= 0) {
      newErrors.hoursWorked = 'Le nombre d\'heures doit être supérieur à 0'
    }
    
    if (!workEntry.workDescription.trim()) {
      newErrors.workDescription = 'La description du travail est requise'
    }
    
    if (workEntry.additionalCharges < 0) {
      newErrors.additionalCharges = 'Les charges supplémentaires ne peuvent pas être négatives'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle work entry submission
  const handleAddWorkEntry = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateWorkEntry()) {
      return
    }
    
    setIsSubmitting(true)
    
    try {
      // TODO: Replace with actual API call
      // await fetch('/api/work-logs', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(workEntry)
      // })
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Calculate total cost for this entry
      const totalCost = (workEntry.hoursWorked * mockUser.dailyRate / 8) + workEntry.additionalCharges
      
      // Add new work log
      const newWorkLog: WorkLog = {
        id: Date.now().toString(),
        date: workEntry.date,
        hoursWorked: workEntry.hoursWorked,
        workDescription: workEntry.workDescription,
        additionalCharges: workEntry.additionalCharges,
        totalCost: totalCost
      }
      
      setWorkLogs(prev => [newWorkLog, ...prev])
      
      // Reset form
      setWorkEntry({
        date: new Date().toISOString().split('T')[0],
        hoursWorked: 8,
        workDescription: '',
        additionalCharges: 0
      })
      
      setShowAddModal(false)
      setErrors({})
    } catch (error) {
      console.error('Error adding work entry:', error)
      setErrors({ submit: 'Erreur lors de l\'ajout de l\'entrée de travail' })
    } finally {
      setIsSubmitting(false)
    }
  }

  // Handle work log deletion
  const handleDeleteWorkLog = async (workLogId: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette entrée de travail ?')) {
      try {
        // TODO: Replace with actual API call
        // await fetch(`/api/work-logs/${workLogId}`, { method: 'DELETE' })
        
        setWorkLogs(prev => prev.filter(log => log.id !== workLogId))
      } catch (error) {
        console.error('Error deleting work log:', error)
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">
                  {mockUser.firstName[0]}{mockUser.lastName[0]}
                </span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {mockUser.firstName} {mockUser.lastName}
                </h1>
                <div className="flex items-center space-x-2">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleBadgeColor(mockUser.role)}`}>
                    {mockUser.role}
                  </span>
                  <span className="text-gray-600">•</span>
                  <span className="text-gray-600">{mockUser.location}</span>
                </div>
              </div>
            </div>
            
            {/* Quick Stats */}
            <div className="hidden lg:grid grid-cols-3 gap-4">
              <motion.div 
                className="bg-white p-4 rounded-lg border border-gray-200"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center">
                  <Briefcase className="h-8 w-8 text-red-600" />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-600">Client</p>
                    <p className="text-lg font-bold text-gray-900">{mockProject.clientName}</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="bg-white p-4 rounded-lg border border-gray-200"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center">
                  <Clock className="h-8 w-8 text-red-600" />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-600">Heures</p>
                    <p className="text-lg font-bold text-gray-900">{totalHours}h</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="bg-white p-4 rounded-lg border border-gray-200"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center">
                  <Euro className="h-8 w-8 text-red-600" />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-600">Gains</p>
                    <p className="text-lg font-bold text-gray-900">€{totalCost.toFixed(0)}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Project Details */}
            <motion.div 
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Briefcase className="h-5 w-5 text-red-600 mr-2" />
                  Projet Actuel
                </h2>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadgeColor(mockProject.status)}`}>
                  {mockProject.status}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{mockProject.name}</h3>
              <p className="text-gray-700 mb-4">{mockProject.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Client</p>
                  <p className="font-medium text-gray-900">{mockProject.clientName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Date de début</p>
                  <p className="font-medium text-gray-900">{new Date(mockProject.startDate).toLocaleDateString('fr-FR')}</p>
                </div>
                {mockProject.endDate && (
                  <div>
                    <p className="text-sm text-gray-600">Date de fin</p>
                    <p className="font-medium text-gray-900">{new Date(mockProject.endDate).toLocaleDateString('fr-FR')}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-gray-600">Tarif journalier</p>
                  <p className="font-medium text-gray-900">€{mockUser.dailyRate}</p>
                </div>
              </div>
            </motion.div>

            {/* Time & Charges Table */}
            <motion.div 
              className="bg-white rounded-lg shadow-sm border border-gray-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-semibold text-gray-900">Journal de Travail</h2>
                  <div className="flex space-x-3">
                    
                    <motion.button
                      onClick={() => router.push('/user/timesheet')}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Plus className="h-4 w-4" />
                      <span>Ajouter</span>
                    </motion.button>
                  </div>
                </div>
              </div>
                
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Heures
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Description
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Charges Supp.
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Total
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {workLogs.map((log) => (
                      <motion.tr 
                        key={log.id}
                        className="hover:bg-gray-50"
                        whileHover={{ backgroundColor: '#f9fafb' }}
                        transition={{ duration: 0.2 }}
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(log.date).toLocaleDateString('fr-FR')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {log.hoursWorked}h
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {log.workDescription}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          €{log.additionalCharges.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-red-600">
                          €{log.totalCost.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          <div className="flex space-x-2">
                            <motion.button
                              className="text-blue-600 hover:text-blue-800 transition-colors"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              title="Modifier"
                            >
                              <Edit className="h-4 w-4" />
                            </motion.button>
                            <motion.button
                              onClick={() => handleDeleteWorkLog(log.id)}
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
                  <tfoot className="bg-gray-50">
                    <tr>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900" colSpan={2}>
                        <strong>Totaux:</strong>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {totalHours}h
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        €{totalCharges.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-red-600">
                        €{totalCost.toFixed(2)}
                      </td>
                      <td className="px-6 py-4"></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* User Stats */}
            <motion.div 
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                <User className="h-5 w-5 text-red-600 mr-2" />
                Mes Statistiques
              </h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Jours travaillés</span>
                  <span className="font-medium text-gray-900">{totalDays}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Heures totales</span>
                  <span className="font-medium text-gray-900">{totalHours}h</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Tarif journalier</span>
                  <span className="font-medium text-gray-900">€{mockUser.dailyRate}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Charges supplémentaires</span>
                  <span className="font-medium text-gray-900">€{totalCharges.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                  <span className="text-gray-900 font-medium">Total gagné</span>
                  <span className="font-bold text-red-600">€{totalCost.toFixed(2)}</span>
                </div>
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div 
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Informations de Contact</h2>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{mockUser.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{mockUser.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{mockUser.location}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Add Work Entry Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div 
            className="bg-white rounded-lg p-6 max-w-md w-full mx-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Ajouter une Entrée de Travail</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <form onSubmit={handleAddWorkEntry} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date *
                </label>
                <input
                  type="date"
                  value={workEntry.date}
                  onChange={(e) => setWorkEntry(prev => ({ ...prev, date: e.target.value }))}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                    errors.date ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.date && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.date}
                  </p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Heures travaillées *
                </label>
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  max="24"
                  value={workEntry.hoursWorked}
                  onChange={(e) => setWorkEntry(prev => ({ ...prev, hoursWorked: Number(e.target.value) }))}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                    errors.hoursWorked ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.hoursWorked && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.hoursWorked}
                  </p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description du travail *
                </label>
                <textarea
                  value={workEntry.workDescription}
                  onChange={(e) => setWorkEntry(prev => ({ ...prev, workDescription: e.target.value }))}
                  rows={3}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                    errors.workDescription ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Décrivez le travail effectué..."
                />
                {errors.workDescription && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.workDescription}
                  </p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Charges supplémentaires (€)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={workEntry.additionalCharges}
                  onChange={(e) => setWorkEntry(prev => ({ ...prev, additionalCharges: Number(e.target.value) }))}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                    errors.additionalCharges ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="0.00"
                />
                {errors.additionalCharges && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.additionalCharges}
                  </p>
                )}
                <p className="mt-1 text-xs text-gray-500">
                  Frais de déplacement, repas, etc.
                </p>
              </div>
              
              {/* Cost Preview */}
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Coût estimé:</span>
                  <span className="font-medium text-red-600">
                    €{((workEntry.hoursWorked * mockUser.dailyRate / 8) + workEntry.additionalCharges).toFixed(2)}
                  </span>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <motion.button
                  type="submit"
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
                      <span>Ajout...</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      <span>Ajouter</span>
                    </>
                  )}
                </motion.button>
              </div>
              
              {errors.submit && (
                <motion.div 
                  className="p-3 bg-red-50 border border-red-200 rounded-lg"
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
          </motion.div>
        </div>
      )}
    </div>
  )
}

// TODO: Replace mock data with API calls
// - fetchUser() - GET /api/user/profile
// - fetchCurrentProject() - GET /api/user/current-project
// - fetchWorkLogs() - GET /api/user/work-logs
// - addWorkLog() - POST /api/user/work-logs
// - deleteWorkLog() - DELETE /api/user/work-logs/:id
