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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  UserCheck, 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  Mail, 
  UserX, 
  Plus,
  Users,
  Shield,
  Crown,
  Briefcase,
  Calculator,
  Eye,
  UserPlus,
  Settings,
  Ban
} from "lucide-react"
import type { ColumnDef } from "@tanstack/react-table"

interface TeamMember {
  id: string
  name: string
  email: string
  avatar?: string
  role: "Owner" | "Admin" | "Manager" | "Collaborateur" | "Comptable"
  status: "active" | "invited" | "inactive"
  lastLogin: string
  joinedAt: string
  permissions: string[]
}

interface Role {
  name: string
  description: string
  icon: any
  color: string
  permissions: string[]
}

const roles: Role[] = [
  {
    name: "Owner",
    description: "Propriétaire avec tous les droits",
    icon: Crown,
    color: "text-yellow-600",
    permissions: ["all"]
  },
  {
    name: "Admin",
    description: "Administrateur avec droits étendus",
    icon: Shield,
    color: "text-red-600",
    permissions: ["manage_users", "manage_settings", "view_reports", "manage_projects", "manage_clients", "manage_finances"]
  },
  {
    name: "Manager",
    description: "Gestionnaire de projets et d'équipe",
    icon: Briefcase,
    color: "text-blue-600",
    permissions: ["manage_projects", "manage_clients", "view_reports", "manage_timesheets"]
  },
  {
    name: "Collaborateur",
    description: "Collaborateur standard",
    icon: Users,
    color: "text-green-600",
    permissions: ["view_projects", "manage_timesheets", "view_clients"]
  },
  {
    name: "Comptable",
    description: "Accès comptabilité et finances",
    icon: Calculator,
    color: "text-purple-600",
    permissions: ["manage_finances", "view_reports", "manage_invoices"]
  }
]

const mockTeamMembers: TeamMember[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@oncree.com",
    avatar: "/placeholder.jpg",
    role: "Owner",
    status: "active",
    lastLogin: "Il y a 2 heures",
    joinedAt: "15 janvier 2024",
    permissions: ["all"]
  },
  {
    id: "2",
    name: "Marie Dubois",
    email: "marie@oncree.com",
    role: "Admin",
    status: "active",
    lastLogin: "Il y a 1 jour",
    joinedAt: "20 janvier 2024",
    permissions: ["manage_users", "manage_settings", "view_reports"]
  },
  {
    id: "3",
    name: "Pierre Martin",
    email: "pierre@oncree.com",
    role: "Manager",
    status: "active",
    lastLogin: "Il y a 3 jours",
    joinedAt: "1 février 2024",
    permissions: ["manage_projects", "manage_clients"]
  },
  {
    id: "4",
    name: "Sophie Leroy",
    email: "sophie@oncree.com",
    role: "Comptable",
    status: "invited",
    lastLogin: "Jamais",
    joinedAt: "5 mars 2024",
    permissions: ["manage_finances", "view_reports"]
  }
]

export default function TeamPage() {
  const t = useTranslations()
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(mockTeamMembers)
  const [isInviteDialogOpen, setIsInviteDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null)
  
  // Form state for invite
  const [inviteForm, setInviteForm] = useState({
    email: "",
    role: "" as TeamMember["role"] | "",
    name: ""
  })

  const getRoleInfo = (roleName: string) => {
    return roles.find(role => role.name === roleName)
  }

  const columns: ColumnDef<TeamMember>[] = [
    {
      accessorKey: "name",
      header: "Utilisateur",
      cell: ({ row }) => {
        const member = row.original
        const roleInfo = getRoleInfo(member.role)
        const RoleIcon = roleInfo?.icon || Users

        return (
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={member.avatar} />
              <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div>
              <div className="font-medium">{member.name}</div>
              <div className="text-sm text-muted-foreground">{member.email}</div>
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: "role",
      header: "Rôle",
      cell: ({ row }) => {
        const role = row.getValue("role") as string
        const roleInfo = getRoleInfo(role)
        const RoleIcon = roleInfo?.icon || Users

        return (
          <div className="flex items-center gap-2">
            <RoleIcon className={`h-4 w-4 ${roleInfo?.color}`} />
            <Badge variant="secondary">{role}</Badge>
          </div>
        )
      },
    },
    {
      accessorKey: "status",
      header: "Statut",
      cell: ({ row }) => {
        const status = row.getValue("status") as string
        const statusMap = {
          active: { label: "Actif", variant: "default" as const },
          invited: { label: "Invité", variant: "secondary" as const },
          inactive: { label: "Inactif", variant: "destructive" as const },
        }
        const statusInfo = statusMap[status as keyof typeof statusMap]
        return <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
      },
    },
    {
      accessorKey: "lastLogin",
      header: "Dernière connexion",
    },
    {
      accessorKey: "joinedAt",
      header: "Membre depuis",
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const member = row.original
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleEditMember(member)}>
                <Edit className="mr-2 h-4 w-4" />
                Modifier
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Mail className="mr-2 h-4 w-4" />
                Envoyer un email
              </DropdownMenuItem>
              {member.status === "active" ? (
                <DropdownMenuItem onClick={() => handleToggleStatus(member.id, "inactive")}>
                  <UserX className="mr-2 h-4 w-4" />
                  Désactiver
                </DropdownMenuItem>
              ) : (
                <DropdownMenuItem onClick={() => handleToggleStatus(member.id, "active")}>
                  <UserPlus className="mr-2 h-4 w-4" />
                  Activer
                </DropdownMenuItem>
              )}
              {member.role !== "Owner" && (
                <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteMember(member.id)}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Supprimer
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  const handleInviteMember = () => {
    if (!inviteForm.email || !inviteForm.role || !inviteForm.name) return

    const newMember: TeamMember = {
      id: Date.now().toString(),
      name: inviteForm.name,
      email: inviteForm.email,
      role: inviteForm.role,
      status: "invited",
      lastLogin: "Jamais",
      joinedAt: new Date().toLocaleDateString('fr-FR'),
      permissions: getRoleInfo(inviteForm.role)?.permissions || []
    }

    setTeamMembers([...teamMembers, newMember])
    setInviteForm({ email: "", role: "", name: "" })
    setIsInviteDialogOpen(false)
  }

  const handleEditMember = (member: TeamMember) => {
    setSelectedMember(member)
    setIsEditDialogOpen(true)
  }

  const handleUpdateMember = (updatedRole: TeamMember["role"]) => {
    if (!selectedMember) return

    setTeamMembers(members => 
      members.map(member => 
        member.id === selectedMember.id 
          ? { ...member, role: updatedRole, permissions: getRoleInfo(updatedRole)?.permissions || [] }
          : member
      )
    )
    setIsEditDialogOpen(false)
    setSelectedMember(null)
  }

  const handleToggleStatus = (memberId: string, newStatus: TeamMember["status"]) => {
    setTeamMembers(members => 
      members.map(member => 
        member.id === memberId ? { ...member, status: newStatus } : member
      )
    )
  }

  const handleDeleteMember = (memberId: string) => {
    setTeamMembers(members => members.filter(member => member.id !== memberId))
  }

  const getStatusCounts = () => {
    return {
      total: teamMembers.length,
      active: teamMembers.filter(m => m.status === "active").length,
      invited: teamMembers.filter(m => m.status === "invited").length,
      inactive: teamMembers.filter(m => m.status === "inactive").length
    }
  }

  const statusCounts = getStatusCounts()

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("team")}
        breadcrumbs={[{ label: t("team") }]}
        action={{
          label: "Inviter un membre",
          onClick: () => setIsInviteDialogOpen(true),
        }}
      />

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Membres</p>
              <p className="text-2xl font-bold">{statusCounts.total}</p>
            </div>
            <Users className="h-8 w-8 text-muted-foreground" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Membres Actifs</p>
              <p className="text-2xl font-bold text-green-600">{statusCounts.active}</p>
            </div>
            <UserCheck className="h-8 w-8 text-green-600" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Invitations</p>
              <p className="text-2xl font-bold text-blue-600">{statusCounts.invited}</p>
            </div>
            <Mail className="h-8 w-8 text-blue-600" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Inactifs</p>
              <p className="text-2xl font-bold text-gray-600">{statusCounts.inactive}</p>
            </div>
            <Ban className="h-8 w-8 text-gray-600" />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="members" className="space-y-6">
        <TabsList>
          <TabsTrigger value="members">Membres</TabsTrigger>
          <TabsTrigger value="roles">Rôles & Permissions</TabsTrigger>
        </TabsList>

        <TabsContent value="members" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Gestion de l'équipe</CardTitle>
              <CardDescription>
                Gérez les membres de votre équipe, leurs rôles et leurs permissions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable 
                columns={columns} 
                data={teamMembers} 
                searchKey="name" 
                searchPlaceholder="Rechercher un membre..." 
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roles" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Rôles et Permissions</CardTitle>
              <CardDescription>
                Vue d'ensemble des rôles disponibles et de leurs permissions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {roles.map((role) => {
                  const RoleIcon = role.icon
                  const memberCount = teamMembers.filter(m => m.role === role.name).length
                  
                  return (
                    <Card key={role.name} className="border-2">
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-2">
                          <RoleIcon className={`h-5 w-5 ${role.color}`} />
                          <CardTitle className="text-lg">{role.name}</CardTitle>
                          <Badge variant="secondary" className="ml-auto">
                            {memberCount} {memberCount === 1 ? 'membre' : 'membres'}
                          </Badge>
                        </div>
                        <CardDescription>{role.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <Label className="text-sm font-medium">Permissions :</Label>
                          <div className="space-y-1">
                            {role.permissions[0] === "all" ? (
                              <Badge variant="default" className="mr-1 mb-1">
                                Toutes les permissions
                              </Badge>
                            ) : (
                              role.permissions.map((permission) => (
                                <Badge key={permission} variant="outline" className="mr-1 mb-1 text-xs">
                                  {permission.replace("_", " ")}
                                </Badge>
                              ))
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Invite Member Dialog */}
      <Dialog open={isInviteDialogOpen} onOpenChange={setIsInviteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Inviter un nouveau membre</DialogTitle>
            <DialogDescription>
              Invitez une personne à rejoindre votre équipe
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nom complet</Label>
              <Input
                id="name"
                placeholder="Jean Dupont"
                value={inviteForm.name}
                onChange={(e) => setInviteForm({...inviteForm, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Adresse email</Label>
              <Input
                id="email"
                type="email"
                placeholder="jean.dupont@exemple.com"
                value={inviteForm.email}
                onChange={(e) => setInviteForm({...inviteForm, email: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Rôle</Label>
              <Select value={inviteForm.role} onValueChange={(value) => setInviteForm({...inviteForm, role: value as TeamMember["role"]})}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un rôle" />
                </SelectTrigger>
                <SelectContent>
                  {roles.filter(role => role.name !== "Owner").map((role) => {
                    const RoleIcon = role.icon
                    return (
                      <SelectItem key={role.name} value={role.name}>
                        <div className="flex items-center gap-2">
                          <RoleIcon className={`h-4 w-4 ${role.color}`} />
                          <span>{role.name}</span>
                        </div>
                      </SelectItem>
                    )
                  })}
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2 pt-4">
              <Button onClick={handleInviteMember} className="flex-1">
                Envoyer l'invitation
              </Button>
              <Button variant="outline" onClick={() => setIsInviteDialogOpen(false)}>
                Annuler
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Member Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Modifier le membre</DialogTitle>
            <DialogDescription>
              Modifiez le rôle de {selectedMember?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedMember && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <Avatar>
                  <AvatarImage src={selectedMember.avatar} />
                  <AvatarFallback>{selectedMember.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">{selectedMember.name}</div>
                  <div className="text-sm text-muted-foreground">{selectedMember.email}</div>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Nouveau rôle</Label>
                <Select 
                  defaultValue={selectedMember.role} 
                  onValueChange={(value) => handleUpdateMember(value as TeamMember["role"])}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.filter(role => role.name !== "Owner" || selectedMember.role === "Owner").map((role) => {
                      const RoleIcon = role.icon
                      return (
                        <SelectItem key={role.name} value={role.name}>
                          <div className="flex items-center gap-2">
                            <RoleIcon className={`h-4 w-4 ${role.color}`} />
                            <span>{role.name}</span>
                          </div>
                        </SelectItem>
                      )
                    })}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}