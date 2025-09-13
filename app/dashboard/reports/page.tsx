"use client"

import { useState } from "react"
import { useTranslations } from "@/lib/i18n"
import { PageHeader } from "@/components/layout/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Euro, 
  Clock, 
  Users, 
  FileText,
  Download,
  Calendar,
  Filter,
  Eye,
  Target,
  PieChart
} from "lucide-react"

const metrics = [
  {
    title: "Chiffre d'affaires",
    value: "52 000 €",
    change: 8.3,
    trend: "up" as const,
    icon: Euro,
    color: "text-green-600"
  },
  {
    title: "Heures facturables",
    value: "145h",
    change: 12.5,
    trend: "up" as const,
    icon: Clock,
    color: "text-blue-600"
  },
  {
    title: "Projets actifs",
    value: "12",
    change: -5.2,
    trend: "down" as const,
    icon: FileText,
    color: "text-orange-600"
  },
  {
    title: "Nouveaux clients",
    value: "3",
    change: 15.0,
    trend: "up" as const,
    icon: Users,
    color: "text-purple-600"
  }
]

export default function ReportsPage() {
  const t = useTranslations()
  const [selectedPeriod, setSelectedPeriod] = useState("month")

  const handleExportReport = (format: string) => {
    console.log(`Export en ${format}`)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("reports")}
        breadcrumbs={[{ label: t("reports") }]}
        action={{
          label: "Exporter PDF",
          onClick: () => handleExportReport("PDF"),
        }}
      />

      {/* Filtres */}
      <Card>
        <CardContent className="flex items-center justify-between p-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">Semaine</SelectItem>
                  <SelectItem value="month">Mois</SelectItem>
                  <SelectItem value="quarter">Trimestre</SelectItem>
                  <SelectItem value="year">Année</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => handleExportReport("Excel")}>
              <Download className="mr-2 h-4 w-4" />
              Excel
            </Button>
            <Button variant="outline" onClick={() => handleExportReport("PDF")}>
              <Download className="mr-2 h-4 w-4" />
              PDF
            </Button>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
          <TabsTrigger value="financial">Financier</TabsTrigger>
          <TabsTrigger value="projects">Projets</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Métriques principales */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric) => {
              const Icon = metric.icon
              const TrendIcon = metric.trend === "up" ? TrendingUp : TrendingDown
              
              return (
                <Card key={metric.title}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                        <p className="text-2xl font-bold">{metric.value}</p>
                        <div className={`flex items-center gap-1 text-sm ${metric.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                          <TrendIcon className="h-3 w-3" />
                          {Math.abs(metric.change)}%
                        </div>
                      </div>
                      <Icon className={`h-8 w-8 ${metric.color}`} />
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Graphiques */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Évolution du CA
                </CardTitle>
                <CardDescription>6 derniers mois</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { month: "Jan", amount: 32000, percentage: 65 },
                    { month: "Fév", amount: 35000, percentage: 70 },
                    { month: "Mar", amount: 28000, percentage: 56 },
                    { month: "Avr", amount: 42000, percentage: 84 },
                    { month: "Mai", amount: 48000, percentage: 96 },
                    { month: "Jun", amount: 52000, percentage: 100 }
                  ].map((data) => (
                    <div key={data.month} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>{data.month}</span>
                        <span className="font-medium">{data.amount.toLocaleString("fr-FR")} €</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-blue-500"
                          style={{ width: `${data.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5" />
                  Répartition projets
                </CardTitle>
                <CardDescription>Temps par projet</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "Site E-commerce", percentage: 35, color: "bg-blue-500" },
                    { name: "App Mobile", percentage: 25, color: "bg-green-500" },
                    { name: "Intranet", percentage: 20, color: "bg-yellow-500" },
                    { name: "Maintenance", percentage: 20, color: "bg-orange-500" }
                  ].map((project) => (
                    <div key={project.name} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{project.name}</span>
                        <span>{project.percentage}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${project.color}`}
                          style={{ width: `${project.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="financial" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Revenus mensuels</CardTitle>
                <CardDescription>Évolution sur 6 mois</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { month: "Janvier", amount: 32000, growth: 6.7 },
                    { month: "Février", amount: 35000, growth: 9.4 },
                    { month: "Mars", amount: 28000, growth: -20.0 },
                    { month: "Avril", amount: 42000, growth: 50.0 },
                    { month: "Mai", amount: 48000, growth: 14.3 },
                    { month: "Juin", amount: 52000, growth: 8.3 }
                  ].map((data) => (
                    <div key={data.month} className="flex items-center justify-between p-3 border rounded-lg">
                      <span className="font-medium">{data.month}</span>
                      <div className="flex items-center gap-3">
                        <span>{data.amount.toLocaleString("fr-FR")} €</span>
                        <Badge variant={data.growth > 0 ? "default" : "destructive"}>
                          {data.growth > 0 ? "+" : ""}{data.growth}%
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top 5 Clients</CardTitle>
                <CardDescription>Par chiffre d'affaires</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "TechCorp", revenue: 25000, projects: 3 },
                    { name: "StartupX", revenue: 18000, projects: 2 },
                    { name: "BigCorp", revenue: 15000, projects: 1 },
                    { name: "LocalBiz", revenue: 8000, projects: 2 },
                    { name: "NonProfit", revenue: 5000, projects: 1 }
                  ].map((client) => (
                    <div key={client.name} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <span className="font-medium">{client.name}</span>
                        <p className="text-sm text-muted-foreground">{client.projects} projets</p>
                      </div>
                      <span className="font-medium">{client.revenue.toLocaleString("fr-FR")} €</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="projects" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Projets en cours</CardTitle>
              <CardDescription>Performance par projet</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Site E-commerce", client: "TechCorp", progress: 75, budget: 25000, spent: 18750, margin: 35 },
                  { name: "App Mobile", client: "StartupX", progress: 90, budget: 18000, spent: 16200, margin: 42 },
                  { name: "Intranet", client: "BigCorp", progress: 45, budget: 15000, spent: 6750, margin: 28 },
                  { name: "Site Vitrine", client: "LocalBiz", progress: 100, budget: 8000, spent: 7200, margin: 45 }
                ].map((project) => (
                  <div key={project.name} className="p-4 border rounded-lg space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium">{project.name}</h4>
                        <p className="text-sm text-muted-foreground">{project.client}</p>
                      </div>
                      <div className="text-right space-y-1">
                        <Badge variant={project.progress === 100 ? "default" : "secondary"}>
                          {project.progress}% complété
                        </Badge>
                        <Badge variant={project.margin > 40 ? "default" : project.margin > 30 ? "secondary" : "destructive"}>
                          {project.margin}% marge
                        </Badge>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Budget: {project.budget.toLocaleString("fr-FR")} €</span>
                        <span>Dépensé: {project.spent.toLocaleString("fr-FR")} €</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-blue-500"
                          style={{ width: `${(project.spent / project.budget) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Productivité équipe</CardTitle>
                <CardDescription>Heures par membre</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "John Doe", hours: 145, target: 160, efficiency: 91 },
                    { name: "Marie Dubois", hours: 152, target: 160, efficiency: 95 },
                    { name: "Pierre Martin", hours: 138, target: 160, efficiency: 86 },
                    { name: "Sophie Leroy", hours: 125, target: 140, efficiency: 89 }
                  ].map((member) => (
                    <div key={member.name} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{member.name}</span>
                        <span>{member.hours}h / {member.target}h</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${member.efficiency > 90 ? "bg-green-500" : member.efficiency > 80 ? "bg-yellow-500" : "bg-red-500"}`}
                          style={{ width: `${member.efficiency}%` }}
                        />
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Efficacité: {member.efficiency}%
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>KPI Performance</CardTitle>
                <CardDescription>Indicateurs clés</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <span className="font-medium">Taux de facturation</span>
                  <Badge variant="default">82%</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <span className="font-medium">Productivité moyenne</span>
                  <Badge variant="secondary">7.2h/jour</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <span className="font-medium">Projets à temps</span>
                  <Badge variant="default">94%</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <span className="font-medium">Satisfaction client</span>
                  <Badge variant="default">4.8/5</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <span className="font-medium">Marge moyenne</span>
                  <Badge variant="default">37.5%</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}







