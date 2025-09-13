"use client"

import { useState } from "react"
import { useTranslations } from "@/lib/i18n"
import { PageHeader } from "@/components/layout/page-header"
import { DataTable } from "@/components/ui/data-table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  FolderOpen, 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  Eye,
  Users,
  Plus,
  Filter,
  Calendar,
  Clock,
  Euro,
  Target,
  Play,
  Pause,
  CheckCircle,
  XCircle,
  AlertTriangle,
  TrendingUp,
  Timer,
  FileText,
  MessageSquare,
  Briefcase,
  Activity
} from "lucide-react"
import type { ColumnDef } from "@tanstack/react-table"

interface Project {
  id: string
  name: string
  description: string
  client: string
  clientId: string
  status: "draft" | "active" | "on_hold" | "completed" | "cancelled"
  priority: "low" | "medium" | "high" | "urgent"
  budget: number
  budgetSpent: number
  progress: number
  startDate: string
  endDate: string
  estimatedHours: number
  actualHours: number
  team: TeamMember[]
  tasks: Task[]
  tags: string[]
  manager: string
}

interface Task {
  id: string
  title: string
  description: string
  status: "todo" | "in_progress" | "review" | "done"
  priority: "low" | "medium" | "high"
  assignee: string
  dueDate: string
  estimatedHours: number
  actualHours: number
  projectId: string
}

interface TeamMember {
  id: string
  name: string
  email: string
  role: string
  avatar?: string
  hoursWorked: number
}

interface Client {
  id: string
  name: string
  email: string
  company?: string
}

const mockClients: Client[] = [
  { id: "1", name: "TechCorp", email: "contact@techcorp.com", company: "TechCorp SAS" },
  { id: "2", name: "StartupX", email: "hello@startupx.io", company: "StartupX Ltd" },
  { id: "3", name: "BigCorp", email: "billing@bigcorp.com", company: "BigCorp International" },
  { id: "4", name: "InnovateInc", email: "projects@innovate.com", company: "Innovate Inc" }
]

const mockTeamMembers: TeamMember[] = [
  { id: "1", name: "Alice Martin", email: "alice@oncree.com", role: "Développeur Senior", hoursWorked: 120 },
  { id: "2", name: "Bob Dupont", email: "bob@oncree.com", role: "Designer UI/UX", hoursWorked: 80 },
  { id: "3", name: "Claire Bernard", email: "claire@oncree.com", role: "Chef de projet", hoursWorked: 60 },
  { id: "4", name: "David Leroy", email: "david@oncree.com", role: "Développeur Frontend", hoursWorked: 95 }
]

const mockTasks: Task[] = [
  {
    id: "1",
    title: "Conception de l'architecture",
    description: "Définir l'architecture technique du projet",
    status: "done",
    priority: "high",
    assignee: "Alice Martin",
    dueDate: "2024-11-15",
    estimatedHours: 16,
    actualHours: 18,
    projectId: "1"
  },
  {
    id: "2",
    title: "Design des maquettes",
    description: "Créer les maquettes UI/UX",
    status: "in_progress",
    priority: "high",
    assignee: "Bob Dupont",
    dueDate: "2024-12-20",
    estimatedHours: 24,
    actualHours: 12,
    projectId: "1"
  },
  {
    id: "3",
    title: "Développement API",
    description: "Développer les endpoints de l'API",
    status: "todo",
    priority: "medium",
    assignee: "Alice Martin",
    dueDate: "2025-01-10",
    estimatedHours: 40,
    actualHours: 0,
    projectId: "1"
  }
]

const mockProjects: Project[] = [
  {
    id: "1",
    name: "E-commerce TechCorp",
    description: "Développement d'une plateforme e-commerce complète avec gestion des stocks et paiements",
    client: "TechCorp",
    clientId: "1",
    status: "active",
    priority: "high",
    budget: 50000,
    budgetSpent: 28500,
    progress: 65,
    startDate: "2024-10-01",
    endDate: "2025-02-28",
    estimatedHours: 400,
    actualHours: 230,
    manager: "Claire Bernard",
    team: [mockTeamMembers[0], mockTeamMembers[1], mockTeamMembers[2]],
    tasks: mockTasks,
    tags: ["E-commerce", "React", "Node.js", "Urgent"]
  },
  {
    id: "2",
    name: "App Mobile StartupX",
    description: "Application mobile native iOS/Android pour la gestion de projets",
    client: "StartupX",
    clientId: "2",
    status: "active",
    priority: "medium",
    budget: 35000,
    budgetSpent: 15800,
    progress: 45,
    startDate: "2024-11-15",
    endDate: "2025-03-30",
    estimatedHours: 280,
    actualHours: 126,
    manager: "Alice Martin",
    team: [mockTeamMembers[0], mockTeamMembers[3]],
    tasks: [],
    tags: ["Mobile", "React Native", "API"]
  },
  {
    id: "3",
    name: "ERP BigCorp",
    description: "Système de gestion intégré pour la gestion des ressources d'entreprise",
    client: "BigCorp",
    clientId: "3",
    status: "completed",
    priority: "high",
    budget: 120000,
    budgetSpent: 118500,
    progress: 100,
    startDate: "2024-06-01",
    endDate: "2024-11-30",
    estimatedHours: 800,
    actualHours: 790,
    manager: "Claire Bernard",
    team: mockTeamMembers,
    tasks: [],
    tags: ["ERP", "Enterprise", "Vue.js", "PHP"]
  },
  {
    id: "4",
    name: "Site Vitrine InnovateInc",
    description: "Site web vitrine avec CMS intégré et optimisation SEO",
    client: "InnovateInc",
    clientId: "4",
    status: "on_hold",
    priority: "low",
    budget: 15000,
    budgetSpent: 5200,
    progress: 25,
    startDate: "2024-12-01",
    endDate: "2025-01-31",
    estimatedHours: 120,
    actualHours: 42,
    manager: "Bob Dupont",
    team: [mockTeamMembers[1], mockTeamMembers[3]],
    tasks: [],
    tags: ["Site vitrine", "CMS", "SEO"]
  },
  {
    id: "5",
    name: "Dashboard Analytics",
    description: "Tableau de bord analytique pour le suivi des performances",
    client: "TechCorp",
    clientId: "1",
    status: "draft",
    priority: "medium",
    budget: 25000,
    budgetSpent: 0,
    progress: 0,
    startDate: "2025-01-15",
    endDate: "2025-04-15",
    estimatedHours: 200,
    actualHours: 0,
    manager: "Claire Bernard",
    team: [],
    tasks: [],
    tags: ["Analytics", "Dashboard", "React"]
  }
]

export default function ProjectsPage() {
  const t = useTranslations()
  const [projects, setProjects] = useState<Project[]>(mockProjects)
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const [projectForm, setProjectForm] = useState({
    name: "",
    description: "",
    client: "",
    budget: 0,
    startDate: "",
    endDate: "",
    estimatedHours: 0,
    priority: "medium" as const,
    manager: "",
    tags: ""
  })

  const filteredProjects = selectedStatus === "all" 
    ? projects 
    : projects.filter(project => project.status === selectedStatus)

  const columns: ColumnDef<Project>[] = [
    {
      accessorKey: "name",
      header: "Projet",
      cell: ({ row }) => {
        const project = row.original
        return (
          <div>
            <div className="font-medium">{project.name}</div>
            <div className="text-xs text-muted-foreground flex items-center gap-1">
              <Briefcase className="h-3 w-3" />
              {project.client}
            </div>
          </div>
        )
      },
  },
  {
    accessorKey: "status",
    header: "Statut",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
        const priority = row.original.priority
      const statusMap = {
          draft: { label: "Brouillon", variant: "secondary" as const, icon: Edit },
          active: { label: "En cours", variant: "default" as const, icon: Play },
          on_hold: { label: "En pause", variant: "secondary" as const, icon: Pause },
          completed: { label: "Terminé", variant: "default" as const, icon: CheckCircle },
          cancelled: { label: "Annulé", variant: "destructive" as const, icon: XCircle },
        }
        const priorityMap = {
          low: "🟢",
          medium: "🟡", 
          high: "🟠",
          urgent: "🔴"
      }
      const statusInfo = statusMap[status as keyof typeof statusMap]
        const StatusIcon = statusInfo.icon
        return (
          <div className="flex items-center gap-2">
            <StatusIcon className="h-4 w-4" />
            <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
            <span title={`Priorité: ${priority}`}>{priorityMap[priority]}</span>
          </div>
        )
      },
    },
    {
      accessorKey: "progress",
      header: "Progression",
      cell: ({ row }) => {
        const progress = row.getValue("progress") as number
        const project = row.original
        return (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span>{progress}%</span>
              <span className="text-muted-foreground">
                {project.actualHours}h / {project.estimatedHours}h
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )
    },
  },
  {
    accessorKey: "budget",
    header: "Budget",
    cell: ({ row }) => {
        const project = row.original
        const budgetUsed = (project.budgetSpent / project.budget) * 100
        return (
          <div className="space-y-1">
            <div className="font-medium">
              {project.budget.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}
            </div>
            <div className="text-xs text-muted-foreground">
              Utilisé: {budgetUsed.toFixed(0)}% ({project.budgetSpent.toLocaleString("fr-FR")}€)
            </div>
          </div>
        )
    },
  },
  {
      accessorKey: "team",
      header: "Équipe",
    cell: ({ row }) => {
        const project = row.original
        return (
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {project.team.slice(0, 3).map((member) => (
                <Avatar key={member.id} className="h-6 w-6 border-2 border-background">
                  <AvatarImage src={member.avatar} />
                  <AvatarFallback className="text-xs">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
              ))}
              {project.team.length > 3 && (
                <div className="h-6 w-6 rounded-full bg-muted border-2 border-background flex items-center justify-center text-xs font-medium">
                  +{project.team.length - 3}
                </div>
              )}
            </div>
            <span className="text-xs text-muted-foreground">
              {project.team.length} membre{project.team.length > 1 ? 's' : ''}
            </span>
          </div>
        )
    },
  },
  {
      accessorKey: "endDate",
      header: "Échéance",
      cell: ({ row }) => {
        const endDate = new Date(row.getValue("endDate") as string)
        const now = new Date()
        const isOverdue = endDate < now && row.original.status !== "completed"
        const daysLeft = Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
        
        return (
          <div className={`flex items-center gap-2 ${isOverdue ? "text-red-600" : daysLeft < 7 ? "text-orange-600" : ""}`}>
            <Calendar className="h-4 w-4" />
            <div>
              <div className="text-sm">{endDate.toLocaleDateString("fr-FR")}</div>
              {row.original.status !== "completed" && (
                <div className="text-xs">
                  {isOverdue ? `${Math.abs(daysLeft)} jours de retard` : `${daysLeft} jours restants`}
                </div>
              )}
            </div>
          </div>
        )
      },
  },
  {
    id: "actions",
    cell: ({ row }) => {
        const project = row.original
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleViewProject(project)}>
              <Eye className="mr-2 h-4 w-4" />
              Voir détails
            </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleEditProject(project)}>
              <Edit className="mr-2 h-4 w-4" />
              Modifier
            </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleManageTeam(project.id)}>
              <Users className="mr-2 h-4 w-4" />
              Gérer équipe
            </DropdownMenuItem>
              {project.status === "active" && (
                <DropdownMenuItem onClick={() => handlePauseProject(project.id)}>
                  <Pause className="mr-2 h-4 w-4" />
                  Mettre en pause
                </DropdownMenuItem>
              )}
              {project.status === "on_hold" && (
                <DropdownMenuItem onClick={() => handleResumeProject(project.id)}>
                  <Play className="mr-2 h-4 w-4" />
                  Reprendre
                </DropdownMenuItem>
              )}
              {(project.status === "active" || project.status === "on_hold") && (
                <DropdownMenuItem onClick={() => handleCompleteProject(project.id)}>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Marquer terminé
                </DropdownMenuItem>
              )}
              <DropdownMenuItem 
                className="text-destructive"
                onClick={() => handleDeleteProject(project.id)}
              >
              <Trash2 className="mr-2 h-4 w-4" />
              Supprimer
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]

  const handleViewProject = (project: Project) => {
    setSelectedProject(project)
    setIsViewDialogOpen(true)
  }

  const handleEditProject = (project: Project) => {
    console.log("Edit project:", project.id)
  }

  const handleManageTeam = (projectId: string) => {
    console.log("Manage team for project:", projectId)
  }

  const handlePauseProject = (projectId: string) => {
    setProjects(projects.map(project => 
      project.id === projectId ? { ...project, status: "on_hold" as const } : project
    ))
  }

  const handleResumeProject = (projectId: string) => {
    setProjects(projects.map(project => 
      project.id === projectId ? { ...project, status: "active" as const } : project
    ))
  }

  const handleCompleteProject = (projectId: string) => {
    setProjects(projects.map(project => 
      project.id === projectId ? { ...project, status: "completed" as const, progress: 100 } : project
    ))
  }

  const handleDeleteProject = (projectId: string) => {
    setProjects(projects.filter(project => project.id !== projectId))
  }

  const getProjectStats = () => {
    const total = projects.length
    const active = projects.filter(p => p.status === "active").length
    const completed = projects.filter(p => p.status === "completed").length
    const onHold = projects.filter(p => p.status === "on_hold").length
    const totalBudget = projects.reduce((sum, project) => sum + project.budget, 0)
    const totalSpent = projects.reduce((sum, project) => sum + project.budgetSpent, 0)
    const totalHours = projects.reduce((sum, project) => sum + project.actualHours, 0)
    const avgProgress = total > 0 ? projects.reduce((sum, project) => sum + project.progress, 0) / total : 0

    return { 
      total, 
      active, 
      completed, 
      onHold, 
      totalBudget, 
      totalSpent, 
      totalHours, 
      avgProgress 
    }
  }

  const stats = getProjectStats()

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("projects")}
        breadcrumbs={[{ label: t("projects") }]}
        action={{
          label: "Nouveau projet",
          onClick: () => setIsCreateDialogOpen(true),
        }}
      />

      {/* Statistics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Projets</p>
              <p className="text-2xl font-bold">{stats.total}</p>
            </div>
            <FolderOpen className="h-8 w-8 text-muted-foreground" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">En cours</p>
              <p className="text-2xl font-bold text-blue-600">{stats.active}</p>
              <p className="text-xs text-muted-foreground">{stats.onHold} en pause</p>
            </div>
            <Activity className="h-8 w-8 text-blue-600" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Budget Total</p>
              <p className="text-2xl font-bold text-green-600">
                {stats.totalBudget.toLocaleString("fr-FR")}€
              </p>
              <p className="text-xs text-muted-foreground">
                Dépensé: {((stats.totalSpent / stats.totalBudget) * 100).toFixed(0)}%
              </p>
            </div>
            <Euro className="h-8 w-8 text-green-600" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Progression Moy.</p>
              <p className="text-2xl font-bold text-purple-600">{stats.avgProgress.toFixed(0)}%</p>
              <p className="text-xs text-muted-foreground">{stats.totalHours}h travaillées</p>
            </div>
            <TrendingUp className="h-8 w-8 text-purple-600" />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="projects" className="space-y-6">
        <TabsList>
          <TabsTrigger value="projects">Tous les projets</TabsTrigger>
          <TabsTrigger value="active">En cours ({stats.active})</TabsTrigger>
          <TabsTrigger value="completed">Terminés ({stats.completed})</TabsTrigger>
          <TabsTrigger value="dashboard">Tableau de bord</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les statuts</SelectItem>
                      <SelectItem value="draft">Brouillons</SelectItem>
                      <SelectItem value="active">En cours</SelectItem>
                      <SelectItem value="on_hold">En pause</SelectItem>
                      <SelectItem value="completed">Terminés</SelectItem>
                      <SelectItem value="cancelled">Annulés</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Gestion des projets</CardTitle>
              <CardDescription>
                Suivez l'avancement de vos projets et missions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable 
                columns={columns} 
                data={filteredProjects} 
                searchKey="name" 
                searchPlaceholder="Rechercher un projet..." 
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="active" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-600">
                <Play className="h-5 w-5" />
                Projets en cours
              </CardTitle>
              <CardDescription>
                Projets actifs nécessitant votre attention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable 
                columns={columns} 
                data={projects.filter(project => project.status === "active")} 
                searchKey="name" 
                searchPlaceholder="Rechercher un projet actif..." 
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="completed" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-600">
                <CheckCircle className="h-5 w-5" />
                Projets terminés
              </CardTitle>
              <CardDescription>
                Projets livrés et validés par les clients
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable 
                columns={columns} 
                data={projects.filter(project => project.status === "completed")} 
                searchKey="name" 
                searchPlaceholder="Rechercher un projet terminé..." 
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="dashboard" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Active Projects Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Projets prioritaires
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {projects
                  .filter(p => p.status === "active" && (p.priority === "high" || p.priority === "urgent"))
                  .map((project) => (
                    <div key={project.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{project.name}</h4>
                          <span>{project.priority === "urgent" ? "🔴" : "🟠"}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{project.client}</p>
                        <Progress value={project.progress} className="h-2 mt-2" />
                      </div>
                      <div className="text-right text-sm">
                        <div className="font-medium">{project.progress}%</div>
                        <div className="text-muted-foreground">
                          {new Date(project.endDate).toLocaleDateString("fr-FR")}
                        </div>
                      </div>
                    </div>
                  ))}
              </CardContent>
            </Card>

            {/* Team Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Performance équipe
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockTeamMembers.map((member) => (
                  <div key={member.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={member.avatar} />
                        <AvatarFallback>
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium">{member.name}</h4>
                        <p className="text-sm text-muted-foreground">{member.role}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{member.hoursWorked}h</div>
                      <div className="text-sm text-muted-foreground">ce mois</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Create Project Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Nouveau projet</DialogTitle>
            <DialogDescription>
              Créez un nouveau projet pour organiser votre travail
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Nom du projet *</Label>
                <Input
                  placeholder="Nom descriptif du projet"
                  value={projectForm.name}
                  onChange={(e) => setProjectForm({...projectForm, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Client *</Label>
                <Select 
                  value={projectForm.client} 
                  onValueChange={(value) => setProjectForm({...projectForm, client: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un client" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockClients.map((client) => (
                      <SelectItem key={client.id} value={client.id}>
                        {client.name} - {client.company}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                placeholder="Description détaillée du projet"
                value={projectForm.description}
                onChange={(e) => setProjectForm({...projectForm, description: e.target.value})}
                rows={3}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label>Budget (€)</Label>
                <Input
                  type="number"
                  min="0"
                  value={projectForm.budget}
                  onChange={(e) => setProjectForm({...projectForm, budget: parseFloat(e.target.value) || 0})}
                />
              </div>
              <div className="space-y-2">
                <Label>Heures estimées</Label>
                <Input
                  type="number"
                  min="0"
                  value={projectForm.estimatedHours}
                  onChange={(e) => setProjectForm({...projectForm, estimatedHours: parseInt(e.target.value) || 0})}
                />
              </div>
              <div className="space-y-2">
                <Label>Priorité</Label>
                <Select 
                  value={projectForm.priority} 
                  onValueChange={(value: "low" | "medium" | "high" | "urgent") => setProjectForm({...projectForm, priority: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">🟢 Basse</SelectItem>
                    <SelectItem value="medium">🟡 Moyenne</SelectItem>
                    <SelectItem value="high">🟠 Haute</SelectItem>
                    <SelectItem value="urgent">🔴 Urgente</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Date de début</Label>
                <Input
                  type="date"
                  value={projectForm.startDate}
                  onChange={(e) => setProjectForm({...projectForm, startDate: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Date de fin estimée</Label>
                <Input
                  type="date"
                  value={projectForm.endDate}
                  onChange={(e) => setProjectForm({...projectForm, endDate: e.target.value})}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Chef de projet</Label>
                <Select 
                  value={projectForm.manager} 
                  onValueChange={(value) => setProjectForm({...projectForm, manager: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Assigner un chef de projet" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockTeamMembers.map((member) => (
                      <SelectItem key={member.id} value={member.name}>
                        {member.name} - {member.role}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Tags (séparés par des virgules)</Label>
                <Input
                  placeholder="React, API, Mobile, etc."
                  value={projectForm.tags}
                  onChange={(e) => setProjectForm({...projectForm, tags: e.target.value})}
                />
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <Button className="flex-1">
                Créer le projet
              </Button>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                Annuler
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Project Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-6xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedProject?.name}</DialogTitle>
            <DialogDescription>
              Détails complets du projet
            </DialogDescription>
          </DialogHeader>
          {selectedProject && (
            <div className="space-y-6">
              {/* Project Overview */}
              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="h-4 w-4" />
                      <h3 className="font-medium">Progression</h3>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{selectedProject.progress}%</span>
                        <span>{selectedProject.actualHours}h / {selectedProject.estimatedHours}h</span>
                      </div>
                      <Progress value={selectedProject.progress} />
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Euro className="h-4 w-4" />
                      <h3 className="font-medium">Budget</h3>
                    </div>
                    <div className="space-y-1">
                      <div className="text-lg font-bold">
                        {selectedProject.budget.toLocaleString("fr-FR")}€
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Dépensé: {selectedProject.budgetSpent.toLocaleString("fr-FR")}€
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="h-4 w-4" />
                      <h3 className="font-medium">Échéances</h3>
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm">
                        Début: {new Date(selectedProject.startDate).toLocaleDateString("fr-FR")}
                      </div>
                      <div className="text-sm">
                        Fin: {new Date(selectedProject.endDate).toLocaleDateString("fr-FR")}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Project Details */}
              <div className="grid gap-6 lg:grid-cols-2">
                <div>
                  <h3 className="font-semibold mb-3">Informations générales</h3>
                  <div className="space-y-2 text-sm">
                    <div><strong>Client:</strong> {selectedProject.client}</div>
                    <div><strong>Chef de projet:</strong> {selectedProject.manager}</div>
                    <div><strong>Priorité:</strong> {
                      selectedProject.priority === "urgent" ? "🔴 Urgente" :
                      selectedProject.priority === "high" ? "🟠 Haute" :
                      selectedProject.priority === "medium" ? "🟡 Moyenne" : "🟢 Basse"
                    }</div>
                    <div><strong>Statut:</strong> {
                      selectedProject.status === "active" ? "En cours" :
                      selectedProject.status === "completed" ? "Terminé" :
                      selectedProject.status === "on_hold" ? "En pause" :
                      selectedProject.status === "draft" ? "Brouillon" : "Annulé"
                    }</div>
                    {selectedProject.tags.length > 0 && (
                      <div><strong>Tags:</strong> {selectedProject.tags.join(", ")}</div>
                    )}
                  </div>
                  
                  <h4 className="font-medium mt-4 mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground">{selectedProject.description}</p>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Équipe projet</h3>
                  <div className="space-y-2">
                    {selectedProject.team.map((member) => (
                      <div key={member.id} className="flex items-center gap-3 p-2 border rounded">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={member.avatar} />
                          <AvatarFallback>
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="font-medium text-sm">{member.name}</div>
                          <div className="text-xs text-muted-foreground">{member.role}</div>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {member.hoursWorked}h
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tasks */}
              {selectedProject.tasks.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-3">Tâches du projet</h3>
                  <div className="space-y-2">
                    {selectedProject.tasks.map((task) => (
                      <div key={task.id} className="flex items-center gap-3 p-3 border rounded">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium">{task.title}</h4>
                            <Badge variant={
                              task.status === "done" ? "default" :
                              task.status === "in_progress" ? "secondary" : "outline"
                            }>
                              {task.status === "done" ? "Terminé" :
                               task.status === "in_progress" ? "En cours" :
                               task.status === "review" ? "En révision" : "À faire"}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{task.description}</p>
                          <div className="text-xs text-muted-foreground mt-1">
                            Assigné à: {task.assignee} • Échéance: {new Date(task.dueDate).toLocaleDateString("fr-FR")}
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {task.actualHours}h / {task.estimatedHours}h
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}




