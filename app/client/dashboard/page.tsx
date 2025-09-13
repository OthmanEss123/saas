'use client'
                            
import React from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts'
import { 
  Users, 
  Briefcase, 
  Clock, 
  Euro, 
  Plus, 
  Eye,
  TrendingUp,
  Calendar,
  MapPin,
  Edit,
  Trash2
} from 'lucide-react'

// TypeScript Interfaces
interface Consultant {
  id: string
  name: string
  role: 'Designer' | 'Developer' | 'Manager' | 'Analyst' | 'Consultant'
  currentProject: string
  dailyRate: number
  hoursToday: number
  totalHours: number
  travelExpenses: number
  avatar?: string
}

interface Project {
  id: string
  name: string
  status: 'Active' | 'Completed' | 'On Hold'
  totalHours: number
  totalCost: number
  assignedConsultants: string[]
  startDate: string
  endDate?: string
}

interface DailyHours {
  date: string
  hours: number
  cost: number
}

// Mock Data
const mockConsultants: Consultant[] = [
  {
    id: '1',
    name: 'Marie Dubois',
    role: 'Designer',
    currentProject: 'E-commerce Redesign',
    dailyRate: 450,
    hoursToday: 7.5,
    totalHours: 120,
    travelExpenses: 0
  },
  {
    id: '2',
    name: 'Jean Martin',
    role: 'Developer',
    currentProject: 'Mobile App Development',
    dailyRate: 550,
    hoursToday: 8,
    totalHours: 200,
    travelExpenses: 25
  },
  {
    id: '3',
    name: 'Sophie Laurent',
    role: 'Manager',
    currentProject: 'Project Management',
    dailyRate: 600,
    hoursToday: 6,
    totalHours: 80,
    travelExpenses: 0
  },
  {
    id: '4',
    name: 'Pierre Moreau',
    role: 'Analyst',
    currentProject: 'Data Analysis',
    dailyRate: 400,
    hoursToday: 7,
    totalHours: 150,
    travelExpenses: 15
  }
]

const mockProjects: Project[] = [
  {
    id: '1',
    name: 'E-commerce Redesign',
    status: 'Active',
    totalHours: 320,
    totalCost: 14400,
    assignedConsultants: ['Marie Dubois', 'Jean Martin'],
    startDate: '2024-01-15',
    endDate: '2024-03-15'
  },
  {
    id: '2',
    name: 'Mobile App Development',
    status: 'Active',
    totalHours: 450,
    totalCost: 24750,
    assignedConsultants: ['Jean Martin', 'Sophie Laurent'],
    startDate: '2024-02-01',
    endDate: '2024-05-01'
  },
  {
    id: '3',
    name: 'Data Analysis Project',
    status: 'Completed',
    totalHours: 200,
    totalCost: 8000,
    assignedConsultants: ['Pierre Moreau'],
    startDate: '2023-12-01',
    endDate: '2024-01-31'
  }
]

const mockDailyHours: DailyHours[] = [
  { date: '2024-01-15', hours: 28, cost: 1260 },
  { date: '2024-01-16', hours: 32, cost: 1440 },
  { date: '2024-01-17', hours: 30, cost: 1350 },
  { date: '2024-01-18', hours: 26, cost: 1170 },
  { date: '2024-01-19', hours: 24, cost: 1080 },
  { date: '2024-01-22', hours: 29, cost: 1305 },
  { date: '2024-01-23', hours: 31, cost: 1395 }
]

// Helper Functions
const getRoleBadgeColor = (role: string) => {
  switch (role) {
    case 'Designer': return 'bg-purple-100 text-purple-800'
    case 'Developer': return 'bg-blue-100 text-blue-800'
    case 'Manager': return 'bg-green-100 text-green-800'
    case 'Analyst': return 'bg-orange-100 text-orange-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

const getStatusBadgeColor = (status: string) => {
  switch (status) {
    case 'Active': return 'bg-green-100 text-green-800'
    case 'Completed': return 'bg-gray-100 text-gray-800'
    case 'On Hold': return 'bg-yellow-100 text-yellow-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

// Main Dashboard Component
export default function ClientDashboard() {
  const router = useRouter()
  // Calculate summary statistics
  const totalActiveProjects = mockProjects.filter(p => p.status === 'Active').length
  const totalConsultants = mockConsultants.length
  const totalHoursLogged = mockConsultants.reduce((sum, c) => sum + c.totalHours, 0)
  const totalDailyCost = mockConsultants.reduce((sum, c) => sum + (c.dailyRate * c.hoursToday / 8), 0)
  
  const totalMonthlyHours = mockDailyHours.reduce((sum, d) => sum + d.hours, 0)
  const totalMonthlyCost = mockDailyHours.reduce((sum, d) => sum + d.cost, 0)
  const averageCostPerDay = totalMonthlyCost / mockDailyHours.length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">O</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Acme Corporation</h1>
                <p className="text-gray-600">Client Dashboard</p>
              </div>
            </div>
            
            {/* Quick Summary */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <motion.div 
                className="bg-white p-4 rounded-lg border border-gray-200"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center">
                  <Briefcase className="h-8 w-8 text-red-600" />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-600">Active Projects</p>
                    <p className="text-2xl font-bold text-gray-900">{totalActiveProjects}</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="bg-white p-4 rounded-lg border border-gray-200"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center">
                  <Users className="h-8 w-8 text-red-600" />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-600">Consultants</p>
                    <p className="text-2xl font-bold text-gray-900">{totalConsultants}</p>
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
                    <p className="text-sm font-medium text-gray-600">Total Hours</p>
                    <p className="text-2xl font-bold text-gray-900">{totalHoursLogged}</p>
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
                    <p className="text-sm font-medium text-gray-600">Daily Cost</p>
                    <p className="text-2xl font-bold text-gray-900">€{totalDailyCost.toFixed(0)}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Consultants Table */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Consultants & Team</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Role
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Project
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Daily Rate
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Hours Today
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Total Hours
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Today Cost
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Expenses
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {mockConsultants.map((consultant) => {
                      const todayCost = (consultant.dailyRate * consultant.hoursToday) / 8
                      return (
                        <motion.tr 
                          key={consultant.id}
                          className="hover:bg-gray-50"
                          whileHover={{ backgroundColor: '#f9fafb' }}
                          transition={{ duration: 0.2 }}
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
                                <span className="text-red-600 font-medium">
                                  {consultant.name.split(' ').map(n => n[0]).join('')}
                                </span>
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">
                                  {consultant.name}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleBadgeColor(consultant.role)}`}>
                              {consultant.role}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {consultant.currentProject}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            €{consultant.dailyRate}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {consultant.hoursToday}h
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {consultant.totalHours}h
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-red-600">
                            €{todayCost.toFixed(0)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            €{consultant.travelExpenses}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            <div className="flex space-x-2">
                              <motion.button
                                onClick={() => router.push(`/client/users/${consultant.id}`)}
                                className="text-blue-600 hover:text-blue-800 transition-colors"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                title="Voir les détails"
                              >
                                <Eye className="h-4 w-4" />
                              </motion.button>
                              <motion.button
                                onClick={() => router.push(`/client/users/${consultant.id}/edit` as any)}
                                className="text-green-600 hover:text-green-800 transition-colors"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                title="Modifier"
                              >
                                <Edit className="h-4 w-4" />
                              </motion.button>
                              <motion.button
                                onClick={() => {
                                  if (confirm('Êtes-vous sûr de vouloir supprimer ce consultant ?')) {
                                    // TODO: API call to delete consultant
                                    console.log('Delete consultant:', consultant.id)
                                  }
                                }}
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
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Column - KPIs and Charts */}
          <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 gap-4">
              <motion.div 
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center">
                  <Calendar className="h-8 w-8 text-red-600" />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-600">Monthly Hours</p>
                    <p className="text-2xl font-bold text-gray-900">{totalMonthlyHours}</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center">
                  <TrendingUp className="h-8 w-8 text-red-600" />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-600">Monthly Cost</p>
                    <p className="text-2xl font-bold text-gray-900">€{totalMonthlyCost.toFixed(0)}</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center">
                  <Euro className="h-8 w-8 text-red-600" />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-600">Avg Daily Cost</p>
                    <p className="text-2xl font-bold text-gray-900">€{averageCostPerDay.toFixed(0)}</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Hours Chart */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Hours Logged</h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={mockDailyHours}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="date" 
                    tickFormatter={(value) => new Date(value).toLocaleDateString('fr-FR', { month: 'short', day: 'numeric' })}
                  />
                  <YAxis />
                  <Tooltip 
                    labelFormatter={(value) => new Date(value).toLocaleDateString('fr-FR')}
                    formatter={(value, name) => [value, name === 'hours' ? 'Hours' : 'Cost (€)']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="hours" 
                    stroke="#dc2626" 
                    strokeWidth={2}
                    dot={{ fill: '#dc2626', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Projects Section */}
        <div className="mt-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Projects</h2>
            <div className="flex space-x-3">
              <motion.button
                onClick={() => router.push('/client/users/add' as any)}
                className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Users className="h-4 w-4" />
                <span>Add User</span>
              </motion.button>
              <motion.button
                onClick={() => {router.push('/client/projects/add');}}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Plus className="h-4 w-4" />
                <span>Add Project</span>
              </motion.button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockProjects.map((project) => (
              <motion.div
                key={project.id}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadgeColor(project.status)}`}>
                    {project.status}
                  </span>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Total Hours:</span>
                    <span className="text-sm font-medium text-gray-900">{project.totalHours}h</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Total Cost:</span>
                    <span className="text-sm font-medium text-gray-900">€{project.totalCost.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Start Date:</span>
                    <span className="text-sm font-medium text-gray-900">
                      {new Date(project.startDate).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                  
                  {project.endDate && (
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">End Date:</span>
                      <span className="text-sm font-medium text-gray-900">
                        {new Date(project.endDate).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                  )}
                  
                  <div className="pt-3 border-t border-gray-200">
                    <p className="text-sm text-gray-600 mb-2">Assigned Consultants:</p>
                    <div className="flex flex-wrap gap-1">
                      {project.assignedConsultants.map((consultant, index) => (
                        <span 
                          key={index}
                          className="inline-flex px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full"
                        >
                          {consultant}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <motion.button
                    onClick={() => router.push(`/client/projects/${project.id}`)}
                    className="w-full mt-4 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Details</span>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

// TODO: Replace mock data with API calls
// - fetchConsultants() - GET /api/consultants
// - fetchProjects() - GET /api/projects  
// - fetchDailyHours() - GET /api/hours/daily
// - fetchClientInfo() - GET /api/client/info
