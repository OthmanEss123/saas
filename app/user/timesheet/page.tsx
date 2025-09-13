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
  Car,
  Save,
  X,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  ArrowLeft
} from 'lucide-react'

// TypeScript Interfaces
interface Project {
  id: string
  name: string
  clientName: string
  status: 'Active' | 'Completed' | 'On Hold'
}

interface TimeEntry {
  id: string
  date: string
  projectId: string
  task: string
  startTime: string
  endTime: string
  totalHours: number
  description: string
  travelExpenses: number
  travelDescription: string
}

// Mock Data
const mockProjects: Project[] = [
  { id: '1', name: 'Refonte E-commerce', clientName: 'Acme Corporation', status: 'Active' },
  { id: '2', name: 'Application Mobile', clientName: 'TechStart SAS', status: 'Active' },
  { id: '3', name: 'Site Web Corporate', clientName: 'Design Studio', status: 'Active' },
  { id: '4', name: 'Système de Gestion', clientName: 'Innovation Lab', status: 'On Hold' }
]

const mockTimeEntries: TimeEntry[] = [
  {
    id: '1',
    date: '2024-01-15',
    projectId: '1',
    task: 'Développement',
    startTime: '09:00',
    endTime: '17:00',
    totalHours: 8,
    description: 'Développement des fonctionnalités principales',
    travelExpenses: 0,
    travelDescription: ''
  },
  {
    id: '2',
    date: '2024-01-16',
    projectId: '1',
    task: 'Tests',
    startTime: '09:00',
    endTime: '12:00',
    totalHours: 3,
    description: 'Tests unitaires et d\'intégration',
    travelExpenses: 25.50,
    travelDescription: 'Déplacement client (50km)'
  }
]

export default function TimesheetPage() {
  const router = useRouter()
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>(mockTimeEntries)
  const [errors, setErrors] = useState<Record<string, string>>({})
  
  const [formData, setFormData] = useState({
    projectId: '',
    task: '',
    startTime: '',
    endTime: '',
    description: '',
    travelExpenses: 0,
    travelDescription: ''
  })

  // Calendar functions
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()
    
    const days = []
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day))
    }
    
    return days
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const formatDateKey = (date: Date) => {
    return date.toISOString().split('T')[0]
  }

  const isSameDay = (date1: Date, date2: Date) => {
    return date1.toDateString() === date2.toDateString()
  }

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev)
      if (direction === 'prev') {
        newMonth.setMonth(prev.getMonth() - 1)
      } else {
        newMonth.setMonth(prev.getMonth() + 1)
      }
      return newMonth
    })
  }

  // Get entries for selected date
  const getEntriesForDate = (date: Date) => {
    const dateKey = formatDateKey(date)
    return timeEntries.filter(entry => entry.date === dateKey)
  }

  // Calculate total hours and expenses for selected date
  const getDayTotals = (date: Date) => {
    const entries = getEntriesForDate(date)
    const totalHours = entries.reduce((sum, entry) => sum + entry.totalHours, 0)
    const totalExpenses = entries.reduce((sum, entry) => sum + entry.travelExpenses, 0)
    return { totalHours, totalExpenses }
  }

  // Calculate hours between start and end time
  const calculateHours = (startTime: string, endTime: string) => {
    if (!startTime || !endTime) return 0
    
    const [startHour, startMin] = startTime.split(':').map(Number)
    const [endHour, endMin] = endTime.split(':').map(Number)
    
    const startMinutes = startHour * 60 + startMin
    const endMinutes = endHour * 60 + endMin
    
    if (endMinutes <= startMinutes) return 0
    
    return (endMinutes - startMinutes) / 60
  }

  // Handle form changes
  const handleFormChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    
    // Auto-calculate hours when start/end time changes
    if (field === 'startTime' || field === 'endTime') {
      const newData = { ...formData, [field]: value }
      const hours = calculateHours(newData.startTime, newData.endTime)
      // Update the calculated hours display (this would be handled by a separate state)
    }
  }

  // Validation
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.projectId) {
      newErrors.projectId = 'Le projet est requis'
    }
    
    if (!formData.task.trim()) {
      newErrors.task = 'La tâche est requise'
    }
    
    if (!formData.startTime) {
      newErrors.startTime = 'L\'heure de début est requise'
    }
    
    if (!formData.endTime) {
      newErrors.endTime = 'L\'heure de fin est requise'
    }
    
    if (formData.startTime && formData.endTime) {
      const hours = calculateHours(formData.startTime, formData.endTime)
      if (hours <= 0) {
        newErrors.endTime = 'L\'heure de fin doit être après l\'heure de début'
      }
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    const hours = calculateHours(formData.startTime, formData.endTime)
    
    const newEntry: TimeEntry = {
      id: Date.now().toString(),
      date: formatDateKey(selectedDate),
      projectId: formData.projectId,
      task: formData.task,
      startTime: formData.startTime,
      endTime: formData.endTime,
      totalHours: hours,
      description: formData.description,
      travelExpenses: formData.travelExpenses,
      travelDescription: formData.travelDescription
    }
    
    setTimeEntries(prev => [...prev, newEntry])
    
    // Reset form
    setFormData({
      projectId: '',
      task: '',
      startTime: '',
      endTime: '',
      description: '',
      travelExpenses: 0,
      travelDescription: ''
    })
    
    setErrors({})
  }

  // Clear form
  const clearForm = () => {
    setFormData({
      projectId: '',
      task: '',
      startTime: '',
      endTime: '',
      description: '',
      travelExpenses: 0,
      travelDescription: ''
    })
    setErrors({})
  }

  const days = getDaysInMonth(currentMonth)
  const dayTotals = getDayTotals(selectedDate)
  const calculatedHours = calculateHours(formData.startTime, formData.endTime)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Back Button */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-4">
            <motion.button
              onClick={() => router.back()}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Retour</span>
            </motion.button>
            <div className="ml-4">
              <h1 className="text-xl font-semibold text-gray-900">Saisie de Temps</h1>
              <p className="text-sm text-gray-600">Gérez vos heures de travail et frais de déplacement</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Section - Calendar */}
          <motion.div 
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Calendar Header */}
            <div className="flex items-center mb-6">
              <Calendar className="h-5 w-5 text-red-600 mr-2" />
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Calendrier</h2>
                <p className="text-sm text-gray-600">Sélectionnez la date pour saisir votre temps</p>
              </div>
            </div>

            {/* Calendar Navigation */}
            <div className="flex items-center justify-between mb-4">
              <motion.button
                onClick={() => navigateMonth('prev')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronLeft className="h-4 w-4 text-gray-600" />
              </motion.button>
              
              <h3 className="text-lg font-medium text-gray-900">
                {currentMonth.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
              </h3>
              
              <motion.button
                onClick={() => navigateMonth('next')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronRight className="h-4 w-4 text-gray-600" />
              </motion.button>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1 mb-4">
              {/* Day headers */}
              {['lu', 'ma', 'me', 'je', 've', 'sa', 'di'].map((day) => (
                <div key={day} className="p-2 text-center text-sm font-medium text-gray-500">
                  {day}
                </div>
              ))}
              
              {/* Calendar days */}
              {days.map((day, index) => {
                if (!day) {
                  return <div key={index} className="p-2"></div>
                }
                
                const isSelected = isSameDay(day, selectedDate)
                const isToday = isSameDay(day, new Date())
                const dayEntries = getEntriesForDate(day)
                const hasEntries = dayEntries.length > 0
                
                return (
                  <motion.button
                    key={day.toISOString()}
                    onClick={() => setSelectedDate(day)}
                    className={`p-2 text-center text-sm rounded-lg transition-colors relative ${
                      isSelected
                        ? 'bg-gray-900 text-white'
                        : isToday
                        ? 'bg-red-100 text-red-600'
                        : hasEntries
                        ? 'bg-green-100 text-green-600 hover:bg-green-200'
                        : 'hover:bg-gray-100 text-gray-900'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {day.getDate()}
                    {hasEntries && (
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full"></div>
                    )}
                  </motion.button>
                )
              })}
            </div>

            {/* Day Summary */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-900 mb-3">Résumé du {formatDate(selectedDate)}</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Heures travaillées :</span>
                  <span className="font-medium">{dayTotals.totalHours}h</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Frais de déplacement :</span>
                  <span className="font-medium">{dayTotals.totalExpenses.toFixed(2)}€</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Section - Time Entry Form */}
          <motion.div 
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {/* Form Header */}
            <div className="flex items-center mb-6">
              <Plus className="h-5 w-5 text-red-600 mr-2" />
              <div>
                <h2 className="text-lg font-semibold text-gray-900">+ Ajouter une entrée de temps</h2>
                <p className="text-sm text-gray-600">{formatDate(selectedDate)}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Project Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Projet *
                </label>
                <select
                  value={formData.projectId}
                  onChange={(e) => handleFormChange('projectId', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                    errors.projectId ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Sélectionner un projet</option>
                  {mockProjects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name} - {project.clientName}
                    </option>
                  ))}
                </select>
                {errors.projectId && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.projectId}
                  </p>
                )}
              </div>

              {/* Task */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tâche *
                </label>
                <input
                  type="text"
                  value={formData.task}
                  onChange={(e) => handleFormChange('task', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                    errors.task ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Ex: Développement, Réunion, Tests..."
                />
                {errors.task && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.task}
                  </p>
                )}
              </div>

              {/* Time Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Heure de début *
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="time"
                      value={formData.startTime}
                      onChange={(e) => handleFormChange('startTime', e.target.value)}
                      className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                        errors.startTime ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                  </div>
                  {errors.startTime && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.startTime}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Heure de fin *
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="time"
                      value={formData.endTime}
                      onChange={(e) => handleFormChange('endTime', e.target.value)}
                      className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                        errors.endTime ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                  </div>
                  {errors.endTime && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.endTime}
                    </p>
                  )}
                </div>
              </div>

              {/* Total Hours (calculated) */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Total heures
                </label>
                <input
                  type="text"
                  value={`${calculatedHours.toFixed(1)}h`}
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
                />
              </div>

              {/* Work Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description du travail
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleFormChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                  placeholder="Décrivez brièvement le travail effectué..."
                />
              </div>

              {/* Travel Expenses Section */}
              <div className="border-t border-gray-200 pt-6">
                <div className="flex items-center mb-4">
                  <Car className="h-5 w-5 text-red-600 mr-2" />
                  <h3 className="text-sm font-medium text-gray-900">Frais de déplacement</h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Montant (€)
                    </label>
                    <div className="relative">
                      <Euro className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={formData.travelExpenses}
                        onChange={(e) => handleFormChange('travelExpenses', Number(e.target.value))}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description du déplacement
                    </label>
                    <input
                      type="text"
                      value={formData.travelDescription}
                      onChange={(e) => handleFormChange('travelDescription', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      placeholder="Ex: Déplacement client (50km)"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4 pt-6">
                <motion.button
                  type="submit"
                  className="flex-1 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Save className="h-4 w-4" />
                  <span>Enregistrer</span>
                </motion.button>
                
                <motion.button
                  type="button"
                  onClick={clearForm}
                  className="flex-1 bg-white text-gray-900 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <X className="h-4 w-4" />
                  <span>Effacer</span>
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
