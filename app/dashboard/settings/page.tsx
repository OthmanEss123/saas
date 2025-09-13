"use client"

import { useTranslations } from "@/lib/i18n"
import { PageHeader } from "@/components/layout/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Building2, User, Bell, Shield, CreditCard, Download } from "lucide-react"

export default function SettingsPage() {
  const t = useTranslations()

  return (
    <div className="space-y-6">
      <PageHeader title={t("settings")} breadcrumbs={[{ label: t("settings") }]} />

      <div className="grid gap-6">
        {/* Company Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Informations de l'entreprise
            </CardTitle>
            <CardDescription>
              Gérez les informations de votre entreprise et les paramètres de facturation
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="company-name">Nom de l'entreprise</Label>
                <Input id="company-name" defaultValue="Oncree SARL" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company-email">Email de contact</Label>
                <Input id="company-email" type="email" defaultValue="contact@oncree.com" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="company-address">Adresse</Label>
              <Textarea 
                id="company-address" 
                defaultValue="123 Rue de la République&#10;75001 Paris, France"
                rows={3}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="siret">SIRET</Label>
                <Input id="siret" defaultValue="12345678901234" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tva">Numéro de TVA</Label>
                <Input id="tva" defaultValue="FR12345678901" />
              </div>
            </div>
            <Button>Sauvegarder les modifications</Button>
          </CardContent>
        </Card>

        {/* User Profile */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Profil utilisateur
            </CardTitle>
            <CardDescription>
              Gérez vos informations personnelles et vos préférences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="first-name">Prénom</Label>
                <Input id="first-name" defaultValue="John" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="last-name">Nom</Label>
                <Input id="last-name" defaultValue="Doe" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-email">Email</Label>
              <Input id="user-email" type="email" defaultValue="john@oncree.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Téléphone</Label>
              <Input id="phone" defaultValue="+33 1 23 45 67 89" />
            </div>
            <Button>Mettre à jour le profil</Button>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notifications
              </CardTitle>
              <CardDescription>
                Configurez vos préférences de notifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Factures en retard</Label>
                  <p className="text-sm text-muted-foreground">
                    Recevoir des alertes pour les factures impayées
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Nouveaux devis</Label>
                  <p className="text-sm text-muted-foreground">
                    Notification lors de la création d'un devis
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Rapports hebdomadaires</Label>
                  <p className="text-sm text-muted-foreground">
                    Recevoir un résumé chaque semaine
                  </p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          {/* Security */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Sécurité
              </CardTitle>
              <CardDescription>
                Gérez vos paramètres de sécurité
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Authentification à deux facteurs</Label>
                <p className="text-sm text-muted-foreground">
                  Ajouter une couche de sécurité supplémentaire à votre compte
                </p>
                <Button variant="outline">Configurer</Button>
              </div>
              <div className="space-y-2">
                <Label>Changer le mot de passe</Label>
                <p className="text-sm text-muted-foreground">
                  Mettre à jour votre mot de passe actuel
                </p>
                <Button variant="outline">Modifier</Button>
              </div>
              <div className="space-y-2">
                <Label>Sessions actives</Label>
                <p className="text-sm text-muted-foreground">
                  Gérer vos sessions de connexion actives
                </p>
                <Button variant="outline">Voir les sessions</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Billing & Export */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Facturation
              </CardTitle>
              <CardDescription>
                Gérez votre abonnement et vos moyens de paiement
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Plan actuel</Label>
                <p className="text-sm">Plan Professional - 49€/mois</p>
                <Button variant="outline">Changer de plan</Button>
              </div>
              <div className="space-y-2">
                <Label>Moyen de paiement</Label>
                <p className="text-sm text-muted-foreground">•••• •••• •••• 1234</p>
                <Button variant="outline">Modifier</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5" />
                Export des données
              </CardTitle>
              <CardDescription>
                Exportez vos données pour la sauvegarde ou la migration
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Export complet</Label>
                <p className="text-sm text-muted-foreground">
                  Télécharger toutes vos données au format JSON
                </p>
                <Button variant="outline">Télécharger</Button>
              </div>
              <div className="space-y-2">
                <Label>Export comptable</Label>
                <p className="text-sm text-muted-foreground">
                  Export au format compatible avec votre logiciel comptable
                </p>
                <Button variant="outline">Générer</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}







