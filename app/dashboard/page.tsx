"use client"

import { useTranslations } from "@/lib/i18n"
import { PageHeader } from "@/components/layout/page-header"
import { KPICard } from "@/components/dashboard/kpi-card"
import { RevenueChart } from "@/components/charts/revenue-chart"
import { TodoList } from "@/components/dashboard/todo-list"
import { QuickTimesheet } from "@/components/dashboard/quick-timesheet"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Euro, FileText, AlertTriangle, Clock, Timer } from "lucide-react"

export default function DashboardPage() {
  const t = useTranslations()

  // Mock data - in real app, this would come from API
  const kpiData = {
    revenue: {
      current: 45230,
      previous: 42150,
      change: 7.3,
    },
    pendingQuotes: {
      count: 12,
      value: 28500,
    },
    overdueInvoices: {
      count: 3,
      value: 8750,
    },
    unvalidatedTime: {
      hours: 24.5,
    },
    weeklyTime: {
      current: 32.5,
      target: 40,
      change: 8.2,
    },
  }

  return (
    <div className="space-y-6">
      <PageHeader title={t("dashboard.title")} />

      {/* KPI Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <KPICard
          title={t("dashboard.revenue")}
          value={`${kpiData.revenue.current.toLocaleString("fr-FR")} €`}
          change={kpiData.revenue.change}
          icon={Euro}
          description="vs mois précédent"
        />
        <KPICard
          title={t("dashboard.quotes_pending")}
          value={kpiData.pendingQuotes.count.toString()}
          subtitle={`${kpiData.pendingQuotes.value.toLocaleString("fr-FR")} €`}
          icon={FileText}
          description="en attente de validation"
        />
        <KPICard
          title={t("dashboard.invoices_overdue")}
          value={kpiData.overdueInvoices.count.toString()}
          subtitle={`${kpiData.overdueInvoices.value.toLocaleString("fr-FR")} €`}
          icon={AlertTriangle}
          description="à relancer"
          variant="warning"
        />
        <KPICard
          title={t("dashboard.time_unvalidated")}
          value={`${kpiData.unvalidatedTime.hours}h`}
          icon={Clock}
          description="à valider cette semaine"
        />
        <KPICard
          title="Temps hebdomadaire"
          value={`${kpiData.weeklyTime.current}h`}
          subtitle={`/ ${kpiData.weeklyTime.target}h`}
          change={kpiData.weeklyTime.change}
          icon={Timer}
          description="cette semaine"
        />
      </div>

      {/* Charts and Widgets */}
      <div className="grid gap-6 lg:grid-cols-4">
        {/* Revenue Chart */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>{t("dashboard.revenue_chart")}</CardTitle>
              <CardDescription>Évolution du chiffre d'affaires mensuel</CardDescription>
            </CardHeader>
            <CardContent>
              <RevenueChart />
            </CardContent>
          </Card>
        </div>

        {/* Quick Timesheet */}
        <div>
          <QuickTimesheet />
        </div>

        {/* Todo List */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>{t("dashboard.todo_title")}</CardTitle>
              <CardDescription>Tâches prioritaires à traiter</CardDescription>
            </CardHeader>
            <CardContent>
              <TodoList />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
