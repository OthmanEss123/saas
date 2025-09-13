"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Settings, Edit, Plus } from "lucide-react"
import { NumberingConfig } from "@/lib/types/invoice"

interface NumberingConfigProps {
  configs: NumberingConfig[]
  currentConfig?: NumberingConfig
  onConfigChange: (config: NumberingConfig) => void
  onConfigCreate: (config: NumberingConfig) => void
  onConfigUpdate: (config: NumberingConfig) => void
}

export function NumberingConfigComponent({
  configs,
  currentConfig,
  onConfigChange,
  onConfigCreate,
  onConfigUpdate
}: NumberingConfigProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingConfig, setEditingConfig] = useState<NumberingConfig | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    prefix: "INV",
    format: "INV-{YYYY}-{SEQ5}",
    currentSequence: 0,
    isDefault: false
  })

  const handleSave = () => {
    if (editingConfig) {
      // Mise à jour
      const updatedConfig: NumberingConfig = {
        ...editingConfig,
        name: formData.name,
        prefix: formData.prefix,
        format: formData.format,
        currentSequence: formData.currentSequence,
        isDefault: formData.isDefault
      }
      onConfigUpdate(updatedConfig)
    } else {
      // Création
      const newConfig: NumberingConfig = {
        id: Date.now().toString(),
        name: formData.name,
        prefix: formData.prefix,
        format: formData.format,
        currentSequence: formData.currentSequence,
        year: new Date().getFullYear().toString(),
        isDefault: formData.isDefault,
        createdAt: new Date().toISOString()
      }
      onConfigCreate(newConfig)
    }
    
    setIsDialogOpen(false)
    setEditingConfig(null)
    setFormData({
      name: "",
      prefix: "INV",
      format: "INV-{YYYY}-{SEQ5}",
      currentSequence: 0,
      isDefault: false
    })
  }

  const handleEdit = (config: NumberingConfig) => {
    setEditingConfig(config)
    setFormData({
      name: config.name,
      prefix: config.prefix,
      format: config.format,
      currentSequence: config.currentSequence,
      isDefault: config.isDefault
    })
    setIsDialogOpen(true)
  }

  const generatePreview = () => {
    const year = new Date().getFullYear().toString()
    return formData.format
      .replace('{YYYY}', year)
      .replace('{SEQ5}', (formData.currentSequence + 1).toString().padStart(5, '0'))
      .replace('{SEQ3}', (formData.currentSequence + 1).toString().padStart(3, '0'))
      .replace('{SEQ}', (formData.currentSequence + 1).toString())
  }

  const formatTemplates = [
    { value: "INV-{YYYY}-{SEQ5}", label: "INV-2024-00001" },
    { value: "FAC-{YYYY}-{SEQ3}", label: "FAC-2024-001" },
    { value: "{PREFIX}-{YYYY}-{SEQ}", label: "INV-2024-1" },
    { value: "INV-{YYYY}{MM}-{SEQ5}", label: "INV-202412-00001" },
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium">Configuration de numérotation</h3>
          <p className="text-sm text-muted-foreground">
            Gérez les formats de numérotation de vos factures
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" onClick={() => {
              setEditingConfig(null)
              setFormData({
                name: "",
                prefix: "INV",
                format: "INV-{YYYY}-{SEQ5}",
                currentSequence: 0,
                isDefault: false
              })
            }}>
              <Plus className="mr-2 h-4 w-4" />
              Nouvelle configuration
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingConfig ? "Modifier la configuration" : "Nouvelle configuration"}
              </DialogTitle>
              <DialogDescription>
                Configurez le format de numérotation pour vos factures
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Nom de la configuration</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="ex: Factures standard"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Préfixe</Label>
                  <Input
                    value={formData.prefix}
                    onChange={(e) => setFormData({...formData, prefix: e.target.value})}
                    placeholder="INV"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Séquence actuelle</Label>
                  <Input
                    type="number"
                    value={formData.currentSequence}
                    onChange={(e) => setFormData({...formData, currentSequence: parseInt(e.target.value) || 0})}
                    min="0"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Format</Label>
                <Select 
                  value={formData.format} 
                  onValueChange={(value) => setFormData({...formData, format: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {formatTemplates.map((template) => (
                      <SelectItem key={template.value} value={template.value}>
                        {template.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Variables disponibles: {"{YYYY}"} (année), {"{MM}"} (mois), {"{SEQ5}"} (séquence 5 chiffres), {"{SEQ3}"} (séquence 3 chiffres), {"{SEQ}"} (séquence)
                </p>
              </div>

              <div className="space-y-2">
                <Label>Aperçu du prochain numéro</Label>
                <div className="p-3 bg-muted rounded-md">
                  <code className="text-sm font-mono">{generatePreview()}</code>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="isDefault"
                  checked={formData.isDefault}
                  onChange={(e) => setFormData({...formData, isDefault: e.target.checked})}
                  className="rounded"
                />
                <Label htmlFor="isDefault">Configuration par défaut</Label>
              </div>

              <div className="flex gap-2 pt-4">
                <Button onClick={handleSave} className="flex-1">
                  {editingConfig ? "Mettre à jour" : "Créer"}
                </Button>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Annuler
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {configs.map((config) => (
          <Card key={config.id} className={config.isDefault ? "ring-2 ring-primary" : ""}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">{config.name}</CardTitle>
                <div className="flex items-center gap-2">
                  {config.isDefault && (
                    <Badge variant="default">Défaut</Badge>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEdit(config)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <CardDescription>{config.format}</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Préfixe:</span>
                  <span className="font-mono">{config.prefix}</span>
                </div>
                <div className="flex justify-between">
                  <span>Séquence actuelle:</span>
                  <span className="font-mono">{config.currentSequence}</span>
                </div>
                <div className="flex justify-between">
                  <span>Prochain numéro:</span>
                  <span className="font-mono text-primary">
                    {config.format
                      .replace('{YYYY}', new Date().getFullYear().toString())
                      .replace('{SEQ5}', (config.currentSequence + 1).toString().padStart(5, '0'))
                      .replace('{SEQ3}', (config.currentSequence + 1).toString().padStart(3, '0'))
                      .replace('{SEQ}', (config.currentSequence + 1).toString())}
                  </span>
                </div>
              </div>
              {!config.isDefault && (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full mt-3"
                  onClick={() => onConfigChange(config)}
                >
                  Utiliser cette configuration
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}





