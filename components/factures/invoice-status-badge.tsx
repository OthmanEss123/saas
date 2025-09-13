"use client"

import { Badge } from "@/components/ui/badge"
import { 
  Clock, 
  Send, 
  CheckCircle, 
  TrendingUp, 
  AlertTriangle, 
  FileText,
  LucideIcon
} from "lucide-react"
import { InvoiceStatus } from "@/lib/types/invoice"

interface InvoiceStatusBadgeProps {
  status: InvoiceStatus
  showIcon?: boolean
  className?: string
}

const statusConfig: Record<InvoiceStatus, {
  label: string
  variant: "default" | "secondary" | "destructive" | "outline"
  icon: LucideIcon
  color: string
}> = {
  brouillon: {
    label: "Brouillon",
    variant: "secondary",
    icon: Clock,
    color: "text-gray-600"
  },
  emise: {
    label: "Émise",
    variant: "default",
    icon: Send,
    color: "text-blue-600"
  },
  payee: {
    label: "Payée",
    variant: "default",
    icon: CheckCircle,
    color: "text-green-600"
  },
  partiellement_payee: {
    label: "Partiellement payée",
    variant: "default",
    icon: TrendingUp,
    color: "text-orange-600"
  },
  en_retard: {
    label: "En retard",
    variant: "destructive",
    icon: AlertTriangle,
    color: "text-red-600"
  },
  avoir: {
    label: "Avoir",
    variant: "outline",
    icon: FileText,
    color: "text-purple-600"
  }
}

export function InvoiceStatusBadge({ status, showIcon = true, className }: InvoiceStatusBadgeProps) {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <Badge variant={config.variant} className={`${config.color} ${className}`}>
      {showIcon && <Icon className="mr-1 h-3 w-3" />}
      {config.label}
    </Badge>
  )
}





