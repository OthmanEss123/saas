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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Users, 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  Mail, 
  Phone,
  Plus,
  Filter,
  Eye,
  Building,
  MapPin,
  Globe,
  Calendar,
  Euro,
  Activity,
  Star,
  MessageSquare,
  FileText,
  Receipt,
  TrendingUp,
  UserPlus,
  Search,
  Download,
  Target,
  Heart,
  AlertCircle
} from "lucide-react"
import type { ColumnDef } from "@tanstack/react-table"

interface Customer {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  company: string
  position: string
  website?: string
  address: string
  city: string
  postalCode: string
  country: string
  status: "active" | "inactive" | "prospect" | "lead"
  priority: "low" | "medium" | "high" | "vip"
  source: "website" | "referral" | "social" | "event" | "cold_call" | "other"
  totalInvoiced: number
  totalProjects: number
  averageProjectValue: number
  lastActivity: string
  createdAt: string
  notes: string
  tags: string[]
  interactions: Interaction[]
  projects: ProjectSummary[]
}

interface Interaction {
  id: string
  type: "email" | "call" | "meeting" | "note"
  subject: string
  description: string
  date: string
  outcome?: string
}

interface ProjectSummary {
  id: string
  name: string
  status: "active" | "completed" | "cancelled"
  value: number
  startDate: string
  endDate?: string
}

const mockCustomers: Customer[] = [
  {
    id: "1",
    firstName: "Marie",
    lastName: "Dubois",
    email: "marie.dubois@techcorp.com",
    phone: "+33 1 23 45 67 89",
    company: "TechCorp SAS",
    position: "Directrice Technique",
    website: "https://techcorp.com",
    address: "123 Rue de la Tech",
    city: "Paris",
    postalCode: "75001",
    country: "France",
    status: "active",
    priority: "vip",
    source: "referral",
    totalInvoiced: 156000,
    totalProjects: 3,
    averageProjectValue: 52000,
    lastActivity: "2024-12-10",
    createdAt: "2023-08-15",
    notes: "Client très important, projets haute valeur. Préfère les réunions le matin.",
    tags: ["VIP", "E-commerce", "Long terme"],
    interactions: [
      {
        id: "1",
        type: "meeting",
        subject: "Suivi projet e-commerce",
        description: "Réunion de validation des livrables",
        date: "2024-12-10",
        outcome: "Validation obtenue, prochaine phase approuvée"
      },
      {
        id: "2",
        type: "email",
        subject: "Proposition nouveau projet",
        description: "Envoi du devis pour le module analytics",
        date: "2024-12-05"
      }
    ],
    projects: [
      { id: "1", name: "E-commerce TechCorp", status: "active", value: 50000, startDate: "2024-10-01" },
      { id: "2", name: "CRM Interne", status: "completed", value: 35000, startDate: "2024-06-01", endDate: "2024-09-30" },
      { id: "3", name: "Site Corporate", status: "completed", value: 71000, startDate: "2023-12-01", endDate: "2024-03-15" }
    ]
  },
  {
    id: "2",
    firstName: "Thomas",
    lastName: "Martin",
    email: "thomas@startupx.io",
    phone: "+33 6 98 76 54 32",
    company: "StartupX Ltd",
    position: "CEO & Fondateur",
    website: "https://startupx.io",
    address: "456 Innovation Avenue",
    city: "Lyon",
    postalCode: "69000",
    country: "France",
    status: "active",
    priority: "high",
    source: "website",
    totalInvoiced: 84000,
    totalProjects: 2,
    averageProjectValue: 42000,
    lastActivity: "2024-12-08",
    createdAt: "2024-01-20",
    notes: "Startup en forte croissance, budget limité mais potentiel important.",
    tags: ["Startup", "Mobile", "API"],
    interactions: [
      {
        id: "1",
        type: "call",
        subject: "Point avancement app mobile",
        description: "Discussion sur les nouvelles fonctionnalités",
        date: "2024-12-08",
        outcome: "Ajout de 2 nouvelles features validé"
      }
    ],
    projects: [
      { id: "1", name: "App Mobile StartupX", status: "active", value: 35000, startDate: "2024-11-15" },
      { id: "2", name: "Landing Page", status: "completed", value: 49000, startDate: "2024-02-01", endDate: "2024-04-30" }
    ]
  },
  {
    id: "3",
    firstName: "Claire",
    lastName: "Bernard",
    email: "c.bernard@bigcorp.com",
    phone: "+33 4 56 78 90 12",
    company: "BigCorp International",
    position: "Responsable SI",
    address: "789 Business Boulevard",
    city: "Marseille",
    postalCode: "13000",
    country: "France",
    status: "inactive",
    priority: "medium",
    source: "event",
    totalInvoiced: 320000,
    totalProjects: 1,
    averageProjectValue: 320000,
    lastActivity: "2024-11-30",
    createdAt: "2024-05-10",
    notes: "Grand compte, processus de validation long. Projet ERP terminé avec succès.",
    tags: ["Enterprise", "ERP", "Grande entreprise"],
    interactions: [
      {
        id: "1",
        type: "email",
        subject: "Clôture projet ERP",
        description: "Validation finale et facturation",
        date: "2024-11-30",
        outcome: "Projet finalisé, paiement reçu"
      }
    ],
    projects: [
      { id: "1", name: "ERP BigCorp", status: "completed", value: 320000, startDate: "2024-06-01", endDate: "2024-11-30" }
    ]
  },
  {
    id: "4",
    firstName: "Sophie",
    lastName: "Leroy",
    email: "sophie@innovate.com",
    phone: "+33 2 34 56 78 90",
    company: "Innovate Inc",
    position: "Chef de Projet",
    website: "https://innovate.com",
    address: "321 Creative Street",
    city: "Nantes",
    postalCode: "44000",
    country: "France",
    status: "prospect",
    priority: "high",
    source: "social",
    totalInvoiced: 0,
    totalProjects: 0,
    averageProjectValue: 0,
    lastActivity: "2024-12-12",
    createdAt: "2024-12-01",
    notes: "Prospect très intéressé par nos services. Premier rendez-vous prévu.",
    tags: ["Prospect", "Design", "Innovation"],
    interactions: [
      {
        id: "1",
        type: "email",
        subject: "Premier contact",
        description: "Présentation de nos services et proposition de RDV",
        date: "2024-12-12",
        outcome: "RDV fixé pour le 20/12"
      },
      {
        id: "2",
        type: "note",
        subject: "Recherche partenaire tech",
        description: "Contact via LinkedIn, recherche développeur React",
        date: "2024-12-01"
      }
    ],
    projects: []
  },
  {
    id: "5",
    firstName: "David",
    lastName: "Petit",
    email: "contact@petitcorp.fr",
    phone: "+33 5 67 89 01 23",
    company: "Petit Corp",
    position: "Gérant",
    address: "159 Small Business Road",
    city: "Toulouse",
    postalCode: "31000",
    country: "France",
    status: "lead",
    priority: "low",
    source: "cold_call",
    totalInvoiced: 0,
    totalProjects: 0,
    averageProjectValue: 0,
    lastActivity: "2024-12-05",
    createdAt: "2024-12-05",
    notes: "Lead généré via cold calling. Intérêt pour site vitrine.",
    tags: ["Lead", "Site vitrine", "PME"],
    interactions: [
      {
        id: "1",
        type: "call",
        subject: "Premier appel commercial",
        description: "Découverte des besoins - site vitrine",
        date: "2024-12-05",
        outcome: "Intéressé, devis à envoyer"
      }
    ],
    projects: []
  }
]

export default function CustomersPage() {
  const t = useTranslations()
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers)
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)

  const [customerForm, setCustomerForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    position: "",
    website: "",
    address: "",
    city: "",
    postalCode: "",
    country: "France",
    priority: "medium" as const,
    source: "website" as const,
    notes: "",
    tags: ""
  })

  const filteredCustomers = selectedStatus === "all" 
    ? customers 
    : customers.filter(customer => customer.status === selectedStatus)

  const columns: ColumnDef<Customer>[] = [
    {
      accessorKey: "name",
      header: "Client",
      cell: ({ row }) => {
        const customer = row.original
        return (
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${customer.firstName} ${customer.lastName}`} />
              <AvatarFallback>
                {customer.firstName[0]}{customer.lastName[0]}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="font-medium">{customer.firstName} {customer.lastName}</div>
              <div className="text-sm text-muted-foreground flex items-center gap-1">
                <Building className="h-3 w-3" />
                {customer.company}
              </div>
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: "contact",
      header: "Contact",
      cell: ({ row }) => {
        const customer = row.original
        return (
          <div className="space-y-1">
            <div className="text-sm">{customer.email}</div>
            <div className="text-sm text-muted-foreground">{customer.phone}</div>
          </div>
        )
      },
  },
  {
    accessorKey: "status",
    header: "Statut",
    cell: ({ row }) => {
        const customer = row.original
        const statusMap = {
          active: { label: "Actif", variant: "default" as const, icon: Activity },
          inactive: { label: "Inactif", variant: "secondary" as const, icon: AlertCircle },
          prospect: { label: "Prospect", variant: "outline" as const, icon: Target },
          lead: { label: "Lead", variant: "secondary" as const, icon: UserPlus },
        }
        const priorityMap = {
          low: "🟢",
          medium: "🟡",
          high: "🟠", 
          vip: "⭐"
        }
        const statusInfo = statusMap[customer.status as keyof typeof statusMap]
        const StatusIcon = statusInfo.icon
      return (
          <div className="flex items-center gap-2">
            <StatusIcon className="h-4 w-4" />
            <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
            <span title={`Priorité: ${customer.priority}`}>{priorityMap[customer.priority]}</span>
          </div>
      )
    },
  },
  {
      accessorKey: "business",
      header: "Activité",
    cell: ({ row }) => {
        const customer = row.original
        return (
          <div className="space-y-1">
            <div className="font-medium">
              {customer.totalInvoiced.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}
            </div>
            <div className="text-sm text-muted-foreground">
              {customer.totalProjects} projet{customer.totalProjects > 1 ? 's' : ''}
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: "location",
      header: "Localisation",
      cell: ({ row }) => {
        const customer = row.original
        return (
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{customer.city}, {customer.country}</span>
          </div>
        )
      },
    },
    {
      accessorKey: "lastActivity",
      header: "Dernière activité",
      cell: ({ row }) => {
        const customer = row.original
        const lastActivityDate = new Date(customer.lastActivity)
        const daysSince = Math.floor((new Date().getTime() - lastActivityDate.getTime()) / (1000 * 60 * 60 * 24))
        return (
          <div className="space-y-1">
            <div className="text-sm">{lastActivityDate.toLocaleDateString("fr-FR")}</div>
            <div className="text-xs text-muted-foreground">
              {daysSince === 0 ? "Aujourd'hui" : 
               daysSince === 1 ? "Hier" : 
               `Il y a ${daysSince} jours`}
            </div>
          </div>
        )
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
        const customer = row.original
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleViewCustomer(customer)}>
                <Eye className="mr-2 h-4 w-4" />
                Voir profil
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleEditCustomer(customer)}>
              <Edit className="mr-2 h-4 w-4" />
              Modifier
            </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleEmailCustomer(customer.email)}>
              <Mail className="mr-2 h-4 w-4" />
              Envoyer email
            </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleCallCustomer(customer.phone)}>
              <Phone className="mr-2 h-4 w-4" />
              Appeler
            </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleCreateProject(customer.id)}>
                <Plus className="mr-2 h-4 w-4" />
                Nouveau projet
              </DropdownMenuItem>
              <DropdownMenuItem 
                className="text-destructive"
                onClick={() => handleDeleteCustomer(customer.id)}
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

  const handleViewCustomer = (customer: Customer) => {
    setSelectedCustomer(customer)
    setIsViewDialogOpen(true)
  }

  const handleEditCustomer = (customer: Customer) => {
    console.log("Edit customer:", customer.id)
  }

  const handleEmailCustomer = (email: string) => {
    window.location.href = `mailto:${email}`
  }

  const handleCallCustomer = (phone: string) => {
    window.location.href = `tel:${phone}`
  }

  const handleCreateProject = (customerId: string) => {
    console.log("Create project for customer:", customerId)
  }

  const handleDeleteCustomer = (customerId: string) => {
    setCustomers(customers.filter(customer => customer.id !== customerId))
  }

  const getCustomerStats = () => {
    const total = customers.length
    const active = customers.filter(c => c.status === "active").length
    const prospects = customers.filter(c => c.status === "prospect").length
    const leads = customers.filter(c => c.status === "lead").length
    const totalRevenue = customers.reduce((sum, customer) => sum + customer.totalInvoiced, 0)
    const avgCustomerValue = total > 0 ? totalRevenue / customers.filter(c => c.totalInvoiced > 0).length : 0
    const totalProjects = customers.reduce((sum, customer) => sum + customer.totalProjects, 0)

    return { 
      total, 
      active, 
      prospects, 
      leads, 
      totalRevenue, 
      avgCustomerValue, 
      totalProjects 
    }
  }

  const stats = getCustomerStats()

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("customers")}
        breadcrumbs={[{ label: t("customers") }]}
        action={{
          label: "Ajouter un client",
          onClick: () => setIsCreateDialogOpen(true),
        }}
      />

      {/* Statistics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Clients</p>
              <p className="text-2xl font-bold">{stats.total}</p>
            </div>
            <Users className="h-8 w-8 text-muted-foreground" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Clients Actifs</p>
              <p className="text-2xl font-bold text-green-600">{stats.active}</p>
              <p className="text-xs text-muted-foreground">{stats.prospects} prospects</p>
            </div>
            <Activity className="h-8 w-8 text-green-600" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Chiffre d'affaires</p>
              <p className="text-2xl font-bold text-blue-600">
                {stats.totalRevenue.toLocaleString("fr-FR")}€
              </p>
            </div>
            <Euro className="h-8 w-8 text-blue-600" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Valeur moy. client</p>
              <p className="text-2xl font-bold text-purple-600">
                {stats.avgCustomerValue.toLocaleString("fr-FR")}€
              </p>
              <p className="text-xs text-muted-foreground">{stats.totalProjects} projets</p>
            </div>
            <TrendingUp className="h-8 w-8 text-purple-600" />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="customers" className="space-y-6">
        <TabsList>
          <TabsTrigger value="customers">Tous les clients</TabsTrigger>
          <TabsTrigger value="active">Actifs ({stats.active})</TabsTrigger>
          <TabsTrigger value="prospects">Prospects ({stats.prospects})</TabsTrigger>
          <TabsTrigger value="leads">Leads ({stats.leads})</TabsTrigger>
        </TabsList>

        <TabsContent value="customers" className="space-y-6">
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
                      <SelectItem value="active">Actifs</SelectItem>
                      <SelectItem value="inactive">Inactifs</SelectItem>
                      <SelectItem value="prospect">Prospects</SelectItem>
                      <SelectItem value="lead">Leads</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={() => console.log("Export")}>
                  <Download className="mr-2 h-4 w-4" />
                  Exporter
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Gestion des clients</CardTitle>
              <CardDescription>
                Gérez votre base clients et prospects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable 
                columns={columns} 
                data={filteredCustomers} 
                searchKey="firstName" 
                searchPlaceholder="Rechercher un client..." 
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="active" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-600">
                <Activity className="h-5 w-5" />
                Clients actifs
              </CardTitle>
              <CardDescription>
                Clients avec des projets en cours ou récents
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable 
                columns={columns} 
                data={customers.filter(customer => customer.status === "active")} 
                searchKey="firstName" 
                searchPlaceholder="Rechercher un client actif..." 
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="prospects" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-600">
                <Target className="h-5 w-5" />
                Prospects qualifiés
              </CardTitle>
              <CardDescription>
                Prospects intéressés par vos services
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable 
                columns={columns} 
                data={customers.filter(customer => customer.status === "prospect")} 
                searchKey="firstName" 
                searchPlaceholder="Rechercher un prospect..." 
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="leads" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-orange-600">
                <UserPlus className="h-5 w-5" />
                Leads à qualifier
              </CardTitle>
              <CardDescription>
                Nouveaux contacts à développer
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable 
                columns={columns} 
                data={customers.filter(customer => customer.status === "lead")} 
                searchKey="firstName" 
                searchPlaceholder="Rechercher un lead..." 
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Create Customer Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Nouveau client</DialogTitle>
            <DialogDescription>
              Ajoutez un nouveau client à votre base de données
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Prénom *</Label>
                <Input
                  placeholder="Prénom"
                  value={customerForm.firstName}
                  onChange={(e) => setCustomerForm({...customerForm, firstName: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Nom *</Label>
                <Input
                  placeholder="Nom de famille"
                  value={customerForm.lastName}
                  onChange={(e) => setCustomerForm({...customerForm, lastName: e.target.value})}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Email *</Label>
                <Input
                  type="email"
                  placeholder="email@exemple.com"
                  value={customerForm.email}
                  onChange={(e) => setCustomerForm({...customerForm, email: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Téléphone</Label>
                <Input
                  placeholder="+33 1 23 45 67 89"
                  value={customerForm.phone}
                  onChange={(e) => setCustomerForm({...customerForm, phone: e.target.value})}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Entreprise *</Label>
                <Input
                  placeholder="Nom de l'entreprise"
                  value={customerForm.company}
                  onChange={(e) => setCustomerForm({...customerForm, company: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Poste</Label>
                <Input
                  placeholder="Directeur, Chef de projet..."
                  value={customerForm.position}
                  onChange={(e) => setCustomerForm({...customerForm, position: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Site web</Label>
              <Input
                placeholder="https://exemple.com"
                value={customerForm.website}
                onChange={(e) => setCustomerForm({...customerForm, website: e.target.value})}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label>Adresse</Label>
                <Input
                  placeholder="123 Rue Example"
                  value={customerForm.address}
                  onChange={(e) => setCustomerForm({...customerForm, address: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Ville</Label>
                <Input
                  placeholder="Paris"
                  value={customerForm.city}
                  onChange={(e) => setCustomerForm({...customerForm, city: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Code postal</Label>
                <Input
                  placeholder="75001"
                  value={customerForm.postalCode}
                  onChange={(e) => setCustomerForm({...customerForm, postalCode: e.target.value})}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label>Priorité</Label>
                <Select 
                  value={customerForm.priority} 
                  onValueChange={(value: "low" | "medium" | "high" | "vip") => setCustomerForm({...customerForm, priority: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">🟢 Basse</SelectItem>
                    <SelectItem value="medium">🟡 Moyenne</SelectItem>
                    <SelectItem value="high">🟠 Haute</SelectItem>
                    <SelectItem value="vip">⭐ VIP</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Source</Label>
                <Select 
                  value={customerForm.source} 
                  onValueChange={(value: "website" | "referral" | "social" | "event" | "cold_call" | "other") => setCustomerForm({...customerForm, source: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="website">Site web</SelectItem>
                    <SelectItem value="referral">Recommandation</SelectItem>
                    <SelectItem value="social">Réseaux sociaux</SelectItem>
                    <SelectItem value="event">Événement</SelectItem>
                    <SelectItem value="cold_call">Prospection</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Pays</Label>
                <Input
                  placeholder="France"
                  value={customerForm.country}
                  onChange={(e) => setCustomerForm({...customerForm, country: e.target.value})}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Notes</Label>
                <Textarea
                  placeholder="Notes internes sur le client"
                  value={customerForm.notes}
                  onChange={(e) => setCustomerForm({...customerForm, notes: e.target.value})}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>Tags (séparés par des virgules)</Label>
                <Textarea
                  placeholder="VIP, E-commerce, Long terme"
                  value={customerForm.tags}
                  onChange={(e) => setCustomerForm({...customerForm, tags: e.target.value})}
                  rows={3}
                />
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <Button className="flex-1">
                Ajouter le client
              </Button>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                Annuler
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Customer Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-6xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedCustomer?.firstName} {selectedCustomer?.lastName}
            </DialogTitle>
            <DialogDescription>
              Profil complet du client
            </DialogDescription>
          </DialogHeader>
          {selectedCustomer && (
            <div className="space-y-6">
              {/* Customer Overview */}
              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Euro className="h-4 w-4" />
                      <h3 className="font-medium">Chiffre d'affaires</h3>
                    </div>
                    <div className="text-2xl font-bold">
                      {selectedCustomer.totalInvoiced.toLocaleString("fr-FR")}€
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {selectedCustomer.totalProjects} projets
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-4 w-4" />
                      <h3 className="font-medium">Valeur moyenne</h3>
                    </div>
                    <div className="text-2xl font-bold">
                      {selectedCustomer.averageProjectValue.toLocaleString("fr-FR")}€
                    </div>
                    <div className="text-sm text-muted-foreground">
                      par projet
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="h-4 w-4" />
                      <h3 className="font-medium">Client depuis</h3>
                    </div>
                    <div className="text-2xl font-bold">
                      {Math.floor((new Date().getTime() - new Date(selectedCustomer.createdAt).getTime()) / (1000 * 60 * 60 * 24 * 30))} mois
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(selectedCustomer.createdAt).toLocaleDateString("fr-FR")}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Customer Details */}
              <div className="grid gap-6 lg:grid-cols-2">
                <div>
                  <h3 className="font-semibold mb-3">Informations de contact</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedCustomer.email}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedCustomer.phone}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Building className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedCustomer.company} - {selectedCustomer.position}</span>
                    </div>
                    {selectedCustomer.website && (
                      <div className="flex items-center gap-3">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        <a href={selectedCustomer.website} target="_blank" rel="noopener noreferrer" 
                           className="text-blue-600 hover:underline">
                          {selectedCustomer.website}
                        </a>
                      </div>
                    )}
                    <div className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>
                        {selectedCustomer.address}, {selectedCustomer.city} {selectedCustomer.postalCode}, {selectedCustomer.country}
                      </span>
                    </div>
                  </div>

                  {selectedCustomer.notes && (
                    <div className="mt-4">
                      <h4 className="font-medium mb-2">Notes</h4>
                      <p className="text-sm text-muted-foreground">{selectedCustomer.notes}</p>
                    </div>
                  )}

                  {selectedCustomer.tags.length > 0 && (
                    <div className="mt-4">
                      <h4 className="font-medium mb-2">Tags</h4>
                      <div className="flex flex-wrap gap-1">
                        {selectedCustomer.tags.map((tag, index) => (
                          <Badge key={index} variant="secondary">{tag}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Projets</h3>
                  <div className="space-y-2">
                    {selectedCustomer.projects.map((project) => (
                      <div key={project.id} className="flex items-center justify-between p-3 border rounded">
                        <div>
                          <div className="font-medium">{project.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {new Date(project.startDate).toLocaleDateString("fr-FR")}
                            {project.endDate && ` - ${new Date(project.endDate).toLocaleDateString("fr-FR")}`}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">
                            {project.value.toLocaleString("fr-FR")}€
                          </div>
                          <Badge variant={project.status === "completed" ? "default" : "secondary"}>
                            {project.status === "active" ? "En cours" : 
                             project.status === "completed" ? "Terminé" : "Annulé"}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactions History */}
              <div>
                <h3 className="font-semibold mb-3">Historique des interactions</h3>
                <div className="space-y-3">
                  {selectedCustomer.interactions.map((interaction) => (
                    <div key={interaction.id} className="flex gap-3 p-3 border rounded">
                      <div className="flex-shrink-0">
                        {interaction.type === "email" && <Mail className="h-5 w-5 text-blue-600" />}
                        {interaction.type === "call" && <Phone className="h-5 w-5 text-green-600" />}
                        {interaction.type === "meeting" && <Calendar className="h-5 w-5 text-purple-600" />}
                        {interaction.type === "note" && <FileText className="h-5 w-5 text-gray-600" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{interaction.subject}</h4>
                          <span className="text-sm text-muted-foreground">
                            {new Date(interaction.date).toLocaleDateString("fr-FR")}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{interaction.description}</p>
                        {interaction.outcome && (
                          <p className="text-sm font-medium text-green-600 mt-2">
                            Résultat: {interaction.outcome}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex gap-2 pt-4 border-t">
                <Button onClick={() => handleEmailCustomer(selectedCustomer.email)}>
                  <Mail className="mr-2 h-4 w-4" />
                  Envoyer email
                </Button>
                <Button variant="outline" onClick={() => handleCallCustomer(selectedCustomer.phone)}>
                  <Phone className="mr-2 h-4 w-4" />
                  Appeler
                </Button>
                <Button variant="outline" onClick={() => handleCreateProject(selectedCustomer.id)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Nouveau projet
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}


