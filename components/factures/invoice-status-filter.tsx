"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { InvoiceStatus } from "@/lib/types/invoice"

interface InvoiceStatusFilterProps {
  value: string
  onValueChange: (value: string) => void
  className?: string
}

const statusOptions = [
  { value: "all", label: "Tous les statuts" },
  { value: "brouillon", label: "Brouillons" },
  { value: "emise", label: "Émises" },
  { value: "payee", label: "Payées" },
  { value: "partiellement_payee", label: "Partiellement payées" },
  { value: "en_retard", label: "En retard" },
  { value: "avoir", label: "Avoirs" },
]

export function InvoiceStatusFilter({ value, onValueChange, className }: InvoiceStatusFilterProps) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className={className}>
        <SelectValue placeholder="Filtrer par statut" />
      </SelectTrigger>
      <SelectContent>
        {statusOptions.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}





