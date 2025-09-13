"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  Clock, 
  Play, 
  Square, 
  Timer,
  MapPin,
  ArrowRight,
  CalendarDays
} from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

interface Project {
  id: string
  name: string
  client: string
}

interface TodayTimeEntry {
  id: string
  project: string
  task: string
  hours: number
  status: "running" | "paused" | "completed"
}

const mockProjects: Project[] = [
  { id: "1", name: "Site Web E-commerce", client: "Client A" },
  { id: "2", name: "Application Mobile", client: "Client B" },
  { id: "3", name: "Refonte Intranet", client: "Client C" },
]

const mockTodayEntries: TodayTimeEntry[] = [
  {
    id: "1",
    project: "Site Web E-commerce",
    task: "Développement Frontend",
    hours: 3.5,
    status: "completed"
  },
  {
    id: "2",
    project: "Application Mobile", 
    task: "Réunion équipe",
    hours: 1.5,
    status: "running"
  }
]

export function QuickTimesheet() {
  const [selectedProject, setSelectedProject] = useState("")
  const [task, setTask] = useState("")
  const [isTracking, setIsTracking] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [todayEntries] = useState<TodayTimeEntry[]>(mockTodayEntries)

  const today = new Date()
  const totalHoursToday = todayEntries.reduce((sum, entry) => sum + entry.hours, 0)
  const runningEntry = todayEntries.find(entry => entry.status === "running")

  const handleStartTracking = () => {
    if (!selectedProject || !task) {
      alert("Veuillez sélectionner un projet et une tâche")
      return
    }
    setIsTracking(true)
    // Ici vous pourriez démarrer un timer
  }

  const handleStopTracking = () => {
    setIsTracking(false)
    setCurrentTime(0)
    // Ici vous pourriez sauvegarder le temps
  }

  const formatTime = (hours: number): string => {
    const h = Math.floor(hours)
    const m = Math.round((hours - h) * 60)
    return `${h}h${m > 0 ? ` ${m}m` : ''}`
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Timer className="h-5 w-5" />
              Saisie de Temps
            </CardTitle>
            <CardDescription>
              {format(today, "EEEE dd MMMM yyyy", { locale: fr })}
            </CardDescription>
          </div>
          <Link href="/dashboard/timesheets">
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              Voir tout
              <ArrowRight className="h-3 w-3" />
            </Button>
          </Link>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Résumé du jour */}
        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Aujourd'hui</span>
          </div>
          <div className="text-right">
            <div className="font-medium">{formatTime(totalHoursToday)}</div>
            <div className="text-xs text-muted-foreground">
              {todayEntries.length} {todayEntries.length === 1 ? 'entrée' : 'entrées'}
            </div>
          </div>
        </div>

        {/* Tracking en cours */}
        {runningEntry && (
          <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
              <div>
                <div className="font-medium text-sm">{runningEntry.project}</div>
                <div className="text-xs text-muted-foreground">{runningEntry.task}</div>
              </div>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
              En cours
            </Badge>
          </div>
        )}

        <Separator />

        {/* Formulaire rapide */}
        <div className="space-y-3">
          <div className="space-y-2">
            <Label htmlFor="project" className="text-xs font-medium">Projet</Label>
            <Select value={selectedProject} onValueChange={setSelectedProject}>
              <SelectTrigger className="h-8">
                <SelectValue placeholder="Sélectionner..." />
              </SelectTrigger>
              <SelectContent>
                {mockProjects.map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    <div className="flex flex-col">
                      <span className="text-sm">{project.name}</span>
                      <span className="text-xs text-muted-foreground">{project.client}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="task" className="text-xs font-medium">Tâche</Label>
            <Input
              id="task"
              placeholder="Ex: Développement, Réunion..."
              value={task}
              onChange={(e) => setTask(e.target.value)}
              className="h-8"
            />
          </div>

          <div className="flex gap-2">
            {!isTracking ? (
              <Button 
                onClick={handleStartTracking}
                className="flex-1 h-8 flex items-center gap-2"
                size="sm"
              >
                <Play className="h-3 w-3" />
                Démarrer
              </Button>
            ) : (
              <Button 
                onClick={handleStopTracking}
                variant="destructive"
                className="flex-1 h-8 flex items-center gap-2"
                size="sm"
              >
                <Square className="h-3 w-3" />
                Arrêter
              </Button>
            )}
            
            <Link href="/dashboard/timesheets" className="flex-1">
              <Button variant="outline" className="w-full h-8" size="sm">
                Saisie manuelle
              </Button>
            </Link>
          </div>
        </div>

        {/* Entrées récentes */}
        {todayEntries.length > 0 && (
          <>
            <Separator />
            <div className="space-y-2">
              <Label className="text-xs font-medium text-muted-foreground">Temps d'aujourd'hui</Label>
              <div className="space-y-2 max-h-24 overflow-y-auto">
                {todayEntries.slice(0, 3).map((entry) => (
                  <div key={entry.id} className="flex items-center justify-between text-sm">
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate">{entry.task}</div>
                      <div className="text-xs text-muted-foreground truncate">{entry.project}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs">{formatTime(entry.hours)}</span>
                      {entry.status === "running" && (
                        <div className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
