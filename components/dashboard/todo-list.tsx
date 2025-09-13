import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle2, FileText, Mail, Clock, AlertTriangle } from "lucide-react"

const todoItems = [
  {
    id: 1,
    title: "Envoyer devis #2024-045",
    description: "Client: Acme Corp",
    priority: "high" as const,
    type: "quote" as const,
    dueDate: "Aujourd'hui",
  },
  {
    id: 2,
    title: "Relancer facture #INV-2024-123",
    description: "Échue depuis 15 jours",
    priority: "high" as const,
    type: "invoice" as const,
    dueDate: "Urgent",
  },
  {
    id: 3,
    title: "Valider temps équipe",
    description: "Semaine du 9-13 déc",
    priority: "medium" as const,
    type: "time" as const,
    dueDate: "Vendredi",
  },
  {
    id: 4,
    title: "Préparer rapport mensuel",
    description: "Novembre 2024",
    priority: "low" as const,
    type: "report" as const,
    dueDate: "Lundi",
  },
]

const typeIcons = {
  quote: FileText,
  invoice: Mail,
  time: Clock,
  report: AlertTriangle,
}

const priorityColors = {
  high: "destructive",
  medium: "default",
  low: "secondary",
} as const

export function TodoList() {
  return (
    <div className="space-y-3">
      {todoItems.map((item) => {
        const Icon = typeIcons[item.type]
        return (
          <div
            key={item.id}
            className="flex items-start space-x-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
          >
            <Icon className="h-4 w-4 mt-0.5 text-muted-foreground" />
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium leading-none">{item.title}</p>
                <Badge variant={priorityColors[item.priority]} className="text-xs">
                  {item.dueDate}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">{item.description}</p>
            </div>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
              <CheckCircle2 className="h-4 w-4" />
            </Button>
          </div>
        )
      })}
    </div>
  )
}
