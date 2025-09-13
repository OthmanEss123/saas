"use client"

import { useState } from "react"
import { useTranslations } from "@/lib/i18n"
import { PageHeader } from "@/components/layout/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DataTable } from "@/components/ui/data-table"
import { 
  Clock, 
  Calendar as CalendarIcon, 
  MapPin, 
  Euro, 
  Plus, 
  Save,
  TimerIcon,
  Car,
  MoreHorizontal,
  Edit,
  Trash2
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import type { ColumnDef } from "@tanstack/react-table"

interface TimeEntry {
  id: string
  date: Date
  project: string
  task: string
  startTime: string
  endTime: string
  hours: number
  description: string
  travelExpenses: number
  travelDescription: string
  status: "draft" | "submitted" | "approved"
}

interface Project {
  id: string
  name: string
  client: string
}

const mockProjects: Project[] = [
  { id: "1", name: "Site Web E-commerce", client: "Client A" },
  { id: "2", name: "Application Mobile", client: "Client B" },
  { id: "3", name: "Refonte Intranet", client: "Client C" },
]

const mockTimeEntries: TimeEntry[] = [
  {
    id: "1",
    date: new Date(2024, 0, 15),
    project: "Site Web E-commerce",
    task: "Développement Frontend",
    startTime: "09:00",
    endTime: "12:00",
    hours: 3,
    description: "Implémentation des pages produits",
    travelExpenses: 0,
    travelDescription: "",
    status: "approved"
  },
  {
    id: "2",
    date: new Date(2024, 0, 15),
    project: "Application Mobile",
    task: "Réunion Client",
    startTime: "14:00",
    endTime: "16:30",
    hours: 2.5,
    description: "Présentation des maquettes",
    travelExpenses: 25.50,
    travelDescription: "Déplacement chez le client (50km)",
    status: "submitted"
  }
]

const timeColumns: ColumnDef<TimeEntry>[] = [
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }) => {
      const date = row.getValue("date") as Date
      return format(date, "dd/MM/yyyy", { locale: fr })
    },
  },
  {
    accessorKey: "project",
    header: "Projet",
  },
  {
    accessorKey: "task",
    header: "Tâche",
  },
  {
    accessorKey: "startTime",
    header: "Début",
  },
  {
    accessorKey: "endTime",
    header: "Fin",
  },
  {
    accessorKey: "hours",
    header: "Heures",
    cell: ({ row }) => {
      const hours = row.getValue("hours") as number
      return `${hours}h`
    },
  },
  {
    accessorKey: "travelExpenses",
    header: "Frais",
    cell: ({ row }) => {
      const expenses = row.getValue("travelExpenses") as number
      return expenses > 0 ? `${expenses.toFixed(2)}€` : "-"
    },
  },
  {
    accessorKey: "status",
    header: "Statut",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      const statusMap = {
        draft: { label: "Brouillon", variant: "secondary" as const },
        submitted: { label: "Soumis", variant: "default" as const },
        approved: { label: "Approuvé", variant: "default" as const },
      }
      const statusInfo = statusMap[status as keyof typeof statusMap]
      return <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Edit className="mr-2 h-4 w-4" />
              Modifier
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Supprimer
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]

export default function TimesheetsPage() {
  const t = useTranslations()
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>(mockTimeEntries)
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)
  
  // Form state
  const [selectedProject, setSelectedProject] = useState("")
  const [task, setTask] = useState("")
  const [startTime, setStartTime] = useState("")
  const [endTime, setEndTime] = useState("")
  const [description, setDescription] = useState("")
  const [travelExpenses, setTravelExpenses] = useState("")
  const [travelDescription, setTravelDescription] = useState("")

  const calculateHours = (start: string, end: string): number => {
    if (!start || !end) return 0
    const [startHour, startMin] = start.split(':').map(Number)
    const [endHour, endMin] = end.split(':').map(Number)
    const startTotal = startHour + startMin / 60
    const endTotal = endHour + endMin / 60
    return Math.max(0, endTotal - startTotal)
  }

  const hours = calculateHours(startTime, endTime)

  const handleSaveTimeEntry = () => {
    if (!selectedProject || !task || !startTime || !endTime) {
      alert("Veuillez remplir tous les champs obligatoires")
      return
    }

    const newEntry: TimeEntry = {
      id: Date.now().toString(),
      date: selectedDate,
      project: mockProjects.find(p => p.id === selectedProject)?.name || "",
      task,
      startTime,
      endTime,
      hours,
      description,
      travelExpenses: parseFloat(travelExpenses) || 0,
      travelDescription,
      status: "draft"
    }

    setTimeEntries([...timeEntries, newEntry])
    
    // Reset form
    setSelectedProject("")
    setTask("")
    setStartTime("")
    setEndTime("")
    setDescription("")
    setTravelExpenses("")
    setTravelDescription("")
  }

  const todayEntries = timeEntries.filter(entry => 
    entry.date.toDateString() === selectedDate.toDateString()
  )

  const totalHoursToday = todayEntries.reduce((sum, entry) => sum + entry.hours, 0)
  const totalExpensesToday = todayEntries.reduce((sum, entry) => sum + entry.travelExpenses, 0)

  return (
    <div className="space-y-6">
      <PageHeader title="Saisie de Temps" />

      <Tabs defaultValue="daily" className="space-y-6">
        <TabsList>
          <TabsTrigger value="daily" className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Saisie Quotidienne
          </TabsTrigger>
          <TabsTrigger value="history" className="flex items-center gap-2">
            <TimerIcon className="h-4 w-4" />
            Historique
          </TabsTrigger>
        </TabsList>

        <TabsContent value="daily" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Calendrier */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="h-5 w-5" />
                  Calendrier
                </CardTitle>
                <CardDescription>
                  Sélectionnez la date pour saisir votre temps
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => date && setSelectedDate(date)}
                  locale={fr}
                  className="rounded-md border"
                />
                
                {/* Résumé du jour */}
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Heures travaillées :</span>
                    <span className="font-medium">{totalHoursToday}h</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Frais de déplacement :</span>
                    <span className="font-medium">{totalExpensesToday.toFixed(2)}€</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Formulaire de saisie */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  Ajouter une entrée de temps
                </CardTitle>
                <CardDescription>
                  {format(selectedDate, "dd MMMM yyyy", { locale: fr })}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Projet *</Label>
                    <Select value={selectedProject} onValueChange={setSelectedProject}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un projet" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockProjects.map((project) => (
                          <SelectItem key={project.id} value={project.id}>
                            {project.name} - {project.client}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Tâche *</Label>
                    <Input
                      placeholder="Ex: Développement, Réunion, Tests..."
                      value={task}
                      onChange={(e) => setTask(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label>Heure de début *</Label>
                    <Input
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Heure de fin *</Label>
                    <Input
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Total heures</Label>
                    <Input
                      value={`${hours}h`}
                      disabled
                      className="bg-muted"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Description du travail</Label>
                  <Textarea
                    placeholder="Décrivez brièvement le travail effectué..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                  />
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="flex items-center gap-2 font-medium">
                    <Car className="h-4 w-4" />
                    Frais de déplacement
                  </h4>
                  
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Montant (€)</Label>
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        value={travelExpenses}
                        onChange={(e) => setTravelExpenses(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Description du déplacement</Label>
                      <Input
                        placeholder="Ex: Déplacement client (50km)"
                        value={travelDescription}
                        onChange={(e) => setTravelDescription(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button onClick={handleSaveTimeEntry} className="flex items-center gap-2">
                    <Save className="h-4 w-4" />
                    Enregistrer
                  </Button>
                  <Button variant="outline" onClick={() => {
                    setSelectedProject("")
                    setTask("")
                    setStartTime("")
                    setEndTime("")
                    setDescription("")
                    setTravelExpenses("")
                    setTravelDescription("")
                  }}>
                    Effacer
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Entrées du jour sélectionné */}
          {todayEntries.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>
                  Temps saisi pour le {format(selectedDate, "dd MMMM yyyy", { locale: fr })}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <DataTable 
                  columns={timeColumns} 
                  data={todayEntries} 
                  searchKey="project" 
                  searchPlaceholder="Rechercher par projet..." 
                />
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Historique des temps</CardTitle>
              <CardDescription>
                Toutes vos saisies de temps et frais de déplacement
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable 
                columns={timeColumns} 
                data={timeEntries} 
                searchKey="project" 
                searchPlaceholder="Rechercher par projet..." 
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}




