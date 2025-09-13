"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Building2, ArrowRight, ArrowLeft, Check } from "lucide-react"
import { toast } from "sonner"

const steps = [
  { id: 1, title: "Informations société", description: "Configurez votre entreprise" },
  { id: 2, title: "Préférences", description: "Personnalisez votre expérience" },
  { id: 3, title: "Import de données", description: "Importez vos données existantes" },
  { id: 4, title: "Équipe", description: "Invitez votre équipe" },
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  // Form data
  const [companyData, setCompanyData] = useState({
    name: "",
    address: "",
    siret: "",
    vatNumber: "",
    currency: "EUR",
    timezone: "Europe/Paris",
  })

  const [preferences, setPreferences] = useState({
    language: "fr",
    dateFormat: "DD/MM/YYYY",
    notifications: true,
    autoBackup: true,
  })

  const [importData, setImportData] = useState({
    importCustomers: false,
    importProjects: false,
    importInvoices: false,
  })

  const [teamData, setTeamData] = useState({
    emails: [""],
  })

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleFinish = async () => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      toast.success("Configuration terminée avec succès !")
      router.push("/dashboard")
    } catch (error) {
      toast.error("Erreur lors de la configuration")
    } finally {
      setIsLoading(false)
    }
  }

  const addTeamMember = () => {
    setTeamData({ emails: [...teamData.emails, ""] })
  }

  const updateTeamEmail = (index: number, email: string) => {
    const newEmails = [...teamData.emails]
    newEmails[index] = email
    setTeamData({ emails: newEmails })
  }

  const removeTeamMember = (index: number) => {
    const newEmails = teamData.emails.filter((_, i) => i !== index)
    setTeamData({ emails: newEmails })
  }

  const progress = (currentStep / steps.length) * 100

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Building2 className="h-12 w-12 text-primary mx-auto mb-4" />
          <h1 className="text-3xl font-bold">Bienvenue sur OncreeSaaS</h1>
          <p className="text-muted-foreground mt-2">Configurons votre espace de travail en quelques étapes</p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>
              Étape {currentStep} sur {steps.length}
            </span>
            <span>{Math.round(progress)}% terminé</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Content */}
        <Card>
          <CardHeader>
            <CardTitle>{steps[currentStep - 1].title}</CardTitle>
            <CardDescription>{steps[currentStep - 1].description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Company Info */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Nom de l'entreprise *</Label>
                    <Input
                      id="companyName"
                      value={companyData.name}
                      onChange={(e) => setCompanyData({ ...companyData, name: e.target.value })}
                      placeholder="Oncree SARL"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="siret">SIRET</Label>
                    <Input
                      id="siret"
                      value={companyData.siret}
                      onChange={(e) => setCompanyData({ ...companyData, siret: e.target.value })}
                      placeholder="12345678901234"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Adresse</Label>
                  <Textarea
                    id="address"
                    value={companyData.address}
                    onChange={(e) => setCompanyData({ ...companyData, address: e.target.value })}
                    placeholder="123 Rue de la Paix, 75001 Paris"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="vatNumber">Numéro de TVA</Label>
                    <Input
                      id="vatNumber"
                      value={companyData.vatNumber}
                      onChange={(e) => setCompanyData({ ...companyData, vatNumber: e.target.value })}
                      placeholder="FR12345678901"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="currency">Devise</Label>
                    <Select
                      value={companyData.currency}
                      onValueChange={(value) => setCompanyData({ ...companyData, currency: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="EUR">Euro (€)</SelectItem>
                        <SelectItem value="USD">Dollar ($)</SelectItem>
                        <SelectItem value="GBP">Livre (£)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Preferences */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="language">Langue</Label>
                    <Select
                      value={preferences.language}
                      onValueChange={(value) => setPreferences({ ...preferences, language: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fr">Français</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dateFormat">Format de date</Label>
                    <Select
                      value={preferences.dateFormat}
                      onValueChange={(value) => setPreferences({ ...preferences, dateFormat: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                        <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                        <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="notifications"
                      checked={preferences.notifications}
                      onCheckedChange={(checked) =>
                        setPreferences({ ...preferences, notifications: checked as boolean })
                      }
                    />
                    <Label htmlFor="notifications">Recevoir les notifications par email</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="autoBackup"
                      checked={preferences.autoBackup}
                      onCheckedChange={(checked) => setPreferences({ ...preferences, autoBackup: checked as boolean })}
                    />
                    <Label htmlFor="autoBackup">Sauvegarde automatique quotidienne</Label>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Import Data */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Vous pouvez importer vos données existantes depuis d'autres outils (optionnel)
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="importCustomers"
                      checked={importData.importCustomers}
                      onCheckedChange={(checked) =>
                        setImportData({ ...importData, importCustomers: checked as boolean })
                      }
                    />
                    <Label htmlFor="importCustomers">Importer les clients</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="importProjects"
                      checked={importData.importProjects}
                      onCheckedChange={(checked) =>
                        setImportData({ ...importData, importProjects: checked as boolean })
                      }
                    />
                    <Label htmlFor="importProjects">Importer les projets</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="importInvoices"
                      checked={importData.importInvoices}
                      onCheckedChange={(checked) =>
                        setImportData({ ...importData, importInvoices: checked as boolean })
                      }
                    />
                    <Label htmlFor="importInvoices">Importer les factures</Label>
                  </div>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm">
                    💡 <strong>Astuce :</strong> Vous pourrez importer vos données plus tard depuis les paramètres
                  </p>
                </div>
              </div>
            )}

            {/* Step 4: Team */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Invitez les membres de votre équipe à rejoindre votre espace de travail
                </p>
                <div className="space-y-3">
                  {teamData.emails.map((email, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        placeholder="email@exemple.com"
                        value={email}
                        onChange={(e) => updateTeamEmail(index, e.target.value)}
                      />
                      {teamData.emails.length > 1 && (
                        <Button type="button" variant="outline" size="sm" onClick={() => removeTeamMember(index)}>
                          Supprimer
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button type="button" variant="outline" onClick={addTeamMember}>
                    Ajouter un membre
                  </Button>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm">
                    💡 <strong>Astuce :</strong> Vous pourrez gérer votre équipe plus tard depuis les paramètres
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button variant="outline" onClick={handlePrevious} disabled={currentStep === 1}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Précédent
          </Button>

          {currentStep < steps.length ? (
            <Button onClick={handleNext}>
              Suivant
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={handleFinish} disabled={isLoading}>
              {isLoading ? (
                "Configuration..."
              ) : (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Terminer
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
