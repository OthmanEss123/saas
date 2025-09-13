"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Locale = "fr" | "en"

interface I18nContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string) => string
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

const translations = {
  fr: {
    // Navigation
    "nav.dashboard": "Tableau de bord",
    "nav.customers": "Clients",
    "nav.projects": "Projets",
    "nav.quotes": "Devis",
    "nav.invoices": "Factures",
    "nav.items": "Articles",
    "nav.timesheets": "Temps",
    "nav.reports": "Rapports",
    "nav.team": "Équipe",
    "nav.settings": "Paramètres",
    
    // Page titles
    "settings": "Paramètres",
    "customers": "Clients",
    "projects": "Projets",
    "quotes": "Devis",
    "invoices": "Factures",
    "items": "Articles",
    "timesheets": "Feuilles de temps",
    "reports": "Rapports",
    "team": "Équipe",

    // Dashboard
    "dashboard.title": "Tableau de bord",
    "dashboard.revenue": "Chiffre d'affaires",
    "dashboard.quotes_pending": "Devis en attente",
    "dashboard.invoices_overdue": "Factures en retard",
    "dashboard.time_unvalidated": "Temps non validé",
    "dashboard.revenue_chart": "Évolution du chiffre d'affaires",
    "dashboard.todo_title": "À faire",

    // Common
    "common.search": "Rechercher...",
    "common.notifications": "Notifications",
    "common.profile": "Profil",
    "common.logout": "Déconnexion",
    "common.add": "Ajouter",
    "common.edit": "Modifier",
    "common.delete": "Supprimer",
    "common.save": "Enregistrer",
    "common.cancel": "Annuler",
    "common.loading": "Chargement...",
    "common.no_data": "Aucune donnée disponible",
  },
  en: {
    // Navigation
    "nav.dashboard": "Dashboard",
    "nav.customers": "Customers",
    "nav.projects": "Projects",
    "nav.quotes": "Quotes",
    "nav.invoices": "Invoices",
    "nav.items": "Items",
    "nav.timesheets": "Timesheets",
    "nav.reports": "Reports",
    "nav.team": "Team",
    "nav.settings": "Settings",
    
    // Page titles
    "settings": "Settings",
    "customers": "Customers",
    "projects": "Projects",
    "quotes": "Quotes",
    "invoices": "Invoices",
    "items": "Items",
    "timesheets": "Timesheets",
    "reports": "Reports",
    "team": "Team",

    // Dashboard
    "dashboard.title": "Dashboard",
    "dashboard.revenue": "Revenue",
    "dashboard.quotes_pending": "Pending Quotes",
    "dashboard.invoices_overdue": "Overdue Invoices",
    "dashboard.time_unvalidated": "Unvalidated Time",
    "dashboard.revenue_chart": "Revenue Evolution",
    "dashboard.todo_title": "To Do",

    // Common
    "common.search": "Search...",
    "common.notifications": "Notifications",
    "common.profile": "Profile",
    "common.logout": "Logout",
    "common.add": "Add",
    "common.edit": "Edit",
    "common.delete": "Delete",
    "common.save": "Save",
    "common.cancel": "Cancel",
    "common.loading": "Loading...",
    "common.no_data": "No data available",
  },
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("fr")

  const t = (key: string): string => {
    return translations[locale][key as keyof (typeof translations)[typeof locale]] || key
  }

  return <I18nContext.Provider value={{ locale, setLocale, t }}>{children}</I18nContext.Provider>
}

export function useTranslations() {
  const context = useContext(I18nContext)
  if (context === undefined) {
    throw new Error("useTranslations must be used within an I18nProvider")
  }
  return context.t
}

export function useLocale() {
  const context = useContext(I18nContext)
  if (context === undefined) {
    throw new Error("useLocale must be used within an I18nProvider")
  }
  return { locale: context.locale, setLocale: context.setLocale }
}
