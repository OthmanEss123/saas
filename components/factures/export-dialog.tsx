"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Download } from "lucide-react"
import { ExportOptions } from "@/lib/types/invoice"

interface ExportDialogProps {
  invoiceIds?: string[]
  onExport: (options: ExportOptions) => void
  trigger?: React.ReactNode
}

export function ExportDialog({ invoiceIds, onExport, trigger }: ExportDialogProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [exportOptions, setExportOptions] = useState<ExportOptions>({
    format: "csv",
    includeItems: false
  })

  const handleExport = () => {
    onExport(exportOptions)
    setIsOpen(false)
  }

  const defaultTrigger = (
    <Button variant="outline">
      <Download className="mr-2 h-4 w-4" />
      Exporter
    </Button>
  )

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || defaultTrigger}
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Exporter les factures</DialogTitle>
          <DialogDescription>
            Choisissez le format et les options d'export
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Format d'export</Label>
            <Select 
              value={exportOptions.format} 
              onValueChange={(format: "csv" | "pdf" | "xlsx") => 
                setExportOptions(prev => ({...prev, format}))
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="csv">CSV (Excel)</SelectItem>
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="xlsx">Excel (.xlsx)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Période</Label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-xs">Du</Label>
                <Input
                  type="date"
                  value={exportOptions.dateRange?.start || ""}
                  onChange={(e) => setExportOptions(prev => ({
                    ...prev,
                    dateRange: {
                      ...prev.dateRange,
                      start: e.target.value
                    } as any
                  }))}
                />
              </div>
              <div>
                <Label className="text-xs">Au</Label>
                <Input
                  type="date"
                  value={exportOptions.dateRange?.end || ""}
                  onChange={(e) => setExportOptions(prev => ({
                    ...prev,
                    dateRange: {
                      ...prev.dateRange,
                      end: e.target.value
                    } as any
                  }))}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Statuts</Label>
            <Select 
              value="all"
              onValueChange={(value) => {
                if (value === "all") {
                  setExportOptions(prev => ({...prev, status: undefined}))
                } else {
                  setExportOptions(prev => ({...prev, status: [value as any]}))
                }
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Tous les statuts" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="brouillon">Brouillons</SelectItem>
                <SelectItem value="emise">Émises</SelectItem>
                <SelectItem value="payee">Payées</SelectItem>
                <SelectItem value="partiellement_payee">Partiellement payées</SelectItem>
                <SelectItem value="en_retard">En retard</SelectItem>
                <SelectItem value="avoir">Avoirs</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {exportOptions.format === "csv" && (
            <div className="flex items-center space-x-2">
              <Checkbox
                id="includeItems"
                checked={exportOptions.includeItems}
                onCheckedChange={(checked) => 
                  setExportOptions(prev => ({...prev, includeItems: !!checked}))
                }
              />
              <Label htmlFor="includeItems" className="text-sm">
                Inclure les détails des articles
              </Label>
            </div>
          )}

          <div className="flex gap-2 pt-4">
            <Button onClick={handleExport} className="flex-1">
              <Download className="mr-2 h-4 w-4" />
              Exporter
            </Button>
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Annuler
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}





