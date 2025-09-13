import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface KPICardProps {
  title: string
  value: string
  subtitle?: string
  change?: number
  icon: LucideIcon
  description?: string
  variant?: "default" | "warning" | "success"
}

export function KPICard({
  title,
  value,
  subtitle,
  change,
  icon: Icon,
  description,
  variant = "default",
}: KPICardProps) {
  const isPositiveChange = change && change > 0
  const isNegativeChange = change && change < 0

  return (
    <Card
      className={cn(
        variant === "warning" && "border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-950",
      )}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className={cn("h-4 w-4", variant === "warning" ? "text-orange-600" : "text-muted-foreground")} />
      </CardHeader>
      <CardContent>
        <div className="space-y-1">
          <div className="text-2xl font-bold">{value}</div>
          {subtitle && <div className="text-sm text-muted-foreground">{subtitle}</div>}
          <div className="flex items-center space-x-2">
            {change !== undefined && (
              <Badge
                variant={isPositiveChange ? "default" : isNegativeChange ? "destructive" : "secondary"}
                className="text-xs"
              >
                {isPositiveChange && <TrendingUp className="mr-1 h-3 w-3" />}
                {isNegativeChange && <TrendingDown className="mr-1 h-3 w-3" />}
                {Math.abs(change)}%
              </Badge>
            )}
            {description && <p className="text-xs text-muted-foreground">{description}</p>}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
