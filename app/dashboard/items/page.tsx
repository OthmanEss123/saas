"use client"

import { useState } from "react"
import { useTranslations } from "@/lib/i18n"
import { PageHeader } from "@/components/layout/page-header"
import { DataTable } from "@/components/ui/data-table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { 
  Package, 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  Copy,
  Plus,
  Filter,
  List,
  Grid3X3,
  Tag,
  Wrench,
  Laptop,
  PaintBucket,
  Globe,
  Lightbulb
} from "lucide-react"
import type { ColumnDef } from "@tanstack/react-table"

interface CatalogItem {
  id: string
  name: string
  description: string
  type: "product" | "service"
  category: string
  price: number
  costPrice?: number
  unit: string
  sku?: string
  isActive: boolean
  tags: string[]
  createdAt: string
}

interface Category {
  id: string
  name: string
  type: "product" | "service"
  icon: any
  color: string
  itemCount: number
}

const categories: Category[] = [
  { id: "dev", name: "Développement", type: "service", icon: Laptop, color: "text-blue-600", itemCount: 8 },
  { id: "design", name: "Design", type: "service", icon: PaintBucket, color: "text-purple-600", itemCount: 5 },
  { id: "consulting", name: "Conseil", type: "service", icon: Lightbulb, color: "text-yellow-600", itemCount: 3 },
  { id: "maintenance", name: "Maintenance", type: "service", icon: Wrench, color: "text-green-600", itemCount: 4 },
  { id: "hosting", name: "Hébergement", type: "service", icon: Globe, color: "text-red-600", itemCount: 2 },
  { id: "software", name: "Logiciel", type: "product", icon: Package, color: "text-indigo-600", itemCount: 6 }
]

const mockItems: CatalogItem[] = [
  {
    id: "1",
    name: "Développement site web",
    description: "Création d'un site web sur mesure avec CMS intégré",
    type: "service",
    category: "dev",
    price: 5000,
    costPrice: 3000,
    unit: "forfait",
    sku: "DEV-SITE-001",
    isActive: true,
    tags: ["web", "cms", "responsive"],
    createdAt: "2024-01-15"
  },
  {
    id: "2",
    name: "Application mobile",
    description: "Développement d'application mobile native iOS/Android",
    type: "service",
    category: "dev",
    price: 15000,
    costPrice: 9000,
    unit: "forfait",
    sku: "DEV-APP-002",
    isActive: true,
    tags: ["mobile", "ios", "android"],
    createdAt: "2024-02-01"
  },
  {
    id: "3",
    name: "Design UI/UX",
    description: "Conception d'interface utilisateur et expérience utilisateur",
    type: "service",
    category: "design",
    price: 150,
    unit: "heure",
    sku: "DES-UX-003",
    isActive: true,
    tags: ["ui", "ux", "design"],
    createdAt: "2024-01-20"
  },
  {
    id: "4",
    name: "Maintenance mensuelle",
    description: "Maintenance et support technique mensuel",
    type: "service",
    category: "maintenance",
    price: 200,
    unit: "mois",
    sku: "MAINT-001",
    isActive: true,
    tags: ["maintenance", "support"],
    createdAt: "2024-01-10"
  },
  {
    id: "5",
    name: "Licence CRM Pro",
    description: "Licence annuelle pour le logiciel CRM professionnel",
    type: "product",
    category: "software",
    price: 1200,
    costPrice: 600,
    unit: "licence/an",
    sku: "CRM-PRO-005",
    isActive: true,
    tags: ["crm", "licence"],
    createdAt: "2024-02-15"
  }
]

export default function ItemsPage() {
  const t = useTranslations()
  const [items, setItems] = useState<CatalogItem[]>(mockItems)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedType, setSelectedType] = useState<string>("all")
  const [viewMode, setViewMode] = useState<"grid" | "list">("list")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null)

  const [itemForm, setItemForm] = useState({
    name: "",
    description: "",
    type: "service" as "product" | "service",
    category: "",
    price: "",
    costPrice: "",
    unit: "",
    sku: "",
    tags: ""
  })

  const filteredItems = items.filter(item => {
    const categoryMatch = selectedCategory === "all" || item.category === selectedCategory
    const typeMatch = selectedType === "all" || item.type === selectedType
    return categoryMatch && typeMatch
  })

  const columns: ColumnDef<CatalogItem>[] = [
    {
      accessorKey: "name",
      header: "Nom",
      cell: ({ row }) => {
        const item = row.original
        return (
          <div>
            <div className="font-medium">{item.name}</div>
            {item.sku && <div className="text-xs text-muted-foreground">SKU: {item.sku}</div>}
          </div>
        )
      },
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: ({ row }) => {
        const description = row.getValue("description") as string
        return (
          <div className="max-w-[300px]">
            <p className="truncate text-sm">{description}</p>
          </div>
        )
      },
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => {
      const type = row.getValue("type") as string
        return (
          <Badge variant={type === "product" ? "default" : "secondary"}>
            {type === "product" ? "Produit" : "Service"}
          </Badge>
        )
    },
  },
  {
    accessorKey: "category",
    header: "Catégorie",
      cell: ({ row }) => {
        const categoryId = row.getValue("category") as string
        const category = categories.find(c => c.id === categoryId)
        const CategoryIcon = category?.icon || Package
        
        return (
          <div className="flex items-center gap-2">
            <CategoryIcon className={`h-4 w-4 ${category?.color}`} />
            <span>{category?.name || categoryId}</span>
          </div>
        )
      },
  },
  {
    accessorKey: "price",
      header: "Prix",
    cell: ({ row }) => {
        const item = row.original
        return (
          <div>
            <div className="font-medium">{item.price.toLocaleString("fr-FR")} €</div>
            <div className="text-xs text-muted-foreground">/{item.unit}</div>
          </div>
        )
    },
  },
  {
      accessorKey: "tags",
      header: "Tags",
      cell: ({ row }) => {
        const tags = row.getValue("tags") as string[]
        return (
          <div className="flex gap-1 flex-wrap max-w-[200px]">
            {tags.slice(0, 2).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
            {tags.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{tags.length - 2}
              </Badge>
            )}
          </div>
        )
      },
  },
  {
    accessorKey: "isActive",
    header: "Statut",
    cell: ({ row }) => {
      const isActive = row.getValue("isActive") as boolean
        return (
          <Badge variant={isActive ? "default" : "secondary"}>
            {isActive ? "Actif" : "Inactif"}
          </Badge>
        )
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
        const item = row.original
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleEditItem(item)}>
              <Edit className="mr-2 h-4 w-4" />
              Modifier
            </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleDuplicateItem(item)}>
              <Copy className="mr-2 h-4 w-4" />
              Dupliquer
            </DropdownMenuItem>
              <DropdownMenuItem 
                className="text-destructive"
                onClick={() => handleDeleteItem(item.id)}
              >
              <Trash2 className="mr-2 h-4 w-4" />
              Supprimer
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]

  const handleAddItem = () => {
    if (!itemForm.name || !itemForm.category || !itemForm.price) return

    const newItem: CatalogItem = {
      id: Date.now().toString(),
      name: itemForm.name,
      description: itemForm.description,
      type: itemForm.type,
      category: itemForm.category,
      price: parseFloat(itemForm.price),
      costPrice: itemForm.costPrice ? parseFloat(itemForm.costPrice) : undefined,
      unit: itemForm.unit || "unité",
      sku: itemForm.sku,
      isActive: true,
      tags: itemForm.tags ? itemForm.tags.split(",").map(tag => tag.trim()) : [],
      createdAt: new Date().toISOString().split('T')[0]
    }

    setItems([...items, newItem])
    resetForm()
    setIsAddDialogOpen(false)
  }

  const handleEditItem = (item: CatalogItem) => {
    setSelectedItem(item)
    setItemForm({
      name: item.name,
      description: item.description,
      type: item.type,
      category: item.category,
      price: item.price.toString(),
      costPrice: item.costPrice?.toString() || "",
      unit: item.unit,
      sku: item.sku || "",
      tags: item.tags.join(", ")
    })
    setIsEditDialogOpen(true)
  }

  const handleUpdateItem = () => {
    if (!selectedItem || !itemForm.name || !itemForm.category || !itemForm.price) return

    setItems(items.map(item => 
      item.id === selectedItem.id 
        ? {
            ...item,
            name: itemForm.name,
            description: itemForm.description,
            type: itemForm.type,
            category: itemForm.category,
            price: parseFloat(itemForm.price),
            costPrice: itemForm.costPrice ? parseFloat(itemForm.costPrice) : undefined,
            unit: itemForm.unit || "unité",
            sku: itemForm.sku,
            tags: itemForm.tags ? itemForm.tags.split(",").map(tag => tag.trim()) : []
          }
        : item
    ))
    setIsEditDialogOpen(false)
    setSelectedItem(null)
  }

  const handleDuplicateItem = (item: CatalogItem) => {
    const duplicatedItem: CatalogItem = {
      ...item,
      id: Date.now().toString(),
      name: `${item.name} (Copie)`,
      sku: item.sku ? `${item.sku}-COPY` : undefined,
      createdAt: new Date().toISOString().split('T')[0]
    }
    setItems([...items, duplicatedItem])
  }

  const handleDeleteItem = (itemId: string) => {
    setItems(items.filter(item => item.id !== itemId))
  }

  const resetForm = () => {
    setItemForm({
      name: "", description: "", type: "service", category: "", 
      price: "", costPrice: "", unit: "", sku: "", tags: ""
    })
  }

  const getItemStats = () => {
    return {
      total: items.length,
      products: items.filter(i => i.type === "product").length,
      services: items.filter(i => i.type === "service").length,
      active: items.filter(i => i.isActive).length
    }
  }

  const stats = getItemStats()

  return (
    <div className="space-y-6">
      <PageHeader
        title="Catalogue"
        breadcrumbs={[{ label: "Produits & Services" }]}
        action={{
          label: "Nouveau produit/service",
          onClick: () => setIsAddDialogOpen(true),
        }}
      />

      {/* Statistics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total</p>
              <p className="text-2xl font-bold">{stats.total}</p>
            </div>
            <Package className="h-8 w-8 text-muted-foreground" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Produits</p>
              <p className="text-2xl font-bold text-blue-600">{stats.products}</p>
            </div>
            <Package className="h-8 w-8 text-blue-600" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Services</p>
              <p className="text-2xl font-bold text-green-600">{stats.services}</p>
            </div>
            <Wrench className="h-8 w-8 text-green-600" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Actifs</p>
              <p className="text-2xl font-bold text-purple-600">{stats.active}</p>
            </div>
            <Tag className="h-8 w-8 text-purple-600" />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="catalog" className="space-y-6">
        <TabsList>
          <TabsTrigger value="catalog">Catalogue</TabsTrigger>
          <TabsTrigger value="categories">Catégories</TabsTrigger>
        </TabsList>

        <TabsContent value="catalog" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tout</SelectItem>
                      <SelectItem value="product">Produits</SelectItem>
                      <SelectItem value="service">Services</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 text-muted-foreground" />
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Catégorie" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes catégories</SelectItem>
                      {categories.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Content */}
          {viewMode === "list" ? (
            <Card>
              <CardHeader>
                <CardTitle>Liste des produits et services</CardTitle>
                <CardDescription>
                  Gérez votre catalogue de produits et services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DataTable 
                  columns={columns} 
                  data={filteredItems} 
                  searchKey="name" 
                  searchPlaceholder="Rechercher un produit ou service..." 
                />
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => {
                const category = categories.find(c => c.id === item.category)
                const CategoryIcon = category?.icon || Package
                
                return (
                  <Card key={item.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <CategoryIcon className={`h-5 w-5 ${category?.color}`} />
                          <Badge variant={item.type === "product" ? "default" : "secondary"}>
                            {item.type === "product" ? "Produit" : "Service"}
                          </Badge>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleEditItem(item)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Modifier
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDuplicateItem(item)}>
                              <Copy className="mr-2 h-4 w-4" />
                              Dupliquer
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      <div>
                        <CardTitle className="text-lg">{item.name}</CardTitle>
                        {item.sku && (
                          <p className="text-xs text-muted-foreground">SKU: {item.sku}</p>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div className="font-semibold text-lg">{item.price.toLocaleString("fr-FR")} €</div>
                          <div className="text-xs text-muted-foreground">/{item.unit}</div>
                        </div>
                        <Badge variant={item.isActive ? "default" : "secondary"}>
                          {item.isActive ? "Actif" : "Inactif"}
                        </Badge>
                      </div>
                      <div className="flex gap-1 flex-wrap">
                        {item.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="categories" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Catégories</CardTitle>
              <CardDescription>
                Organisez vos produits et services par catégorie
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {categories.map((category) => {
                  const CategoryIcon = category.icon
                  return (
                    <Card key={category.id} className="border-2">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <CategoryIcon className={`h-6 w-6 ${category.color}`} />
                            <h3 className="font-semibold">{category.name}</h3>
                          </div>
                          <Badge variant={category.type === "product" ? "default" : "secondary"}>
                            {category.type === "product" ? "Produit" : "Service"}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {category.itemCount} {category.itemCount === 1 ? 'élément' : 'éléments'}
                        </p>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add Item Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Nouveau produit/service</DialogTitle>
            <DialogDescription>
              Ajoutez un nouveau produit ou service à votre catalogue
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Nom *</Label>
                <Input
                  placeholder="Nom du produit/service"
                  value={itemForm.name}
                  onChange={(e) => setItemForm({...itemForm, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Type *</Label>
                <Select 
                  value={itemForm.type} 
                  onValueChange={(value) => setItemForm({...itemForm, type: value as "product" | "service"})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="product">Produit</SelectItem>
                    <SelectItem value="service">Service</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                placeholder="Description détaillée"
                value={itemForm.description}
                onChange={(e) => setItemForm({...itemForm, description: e.target.value})}
                rows={3}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Catégorie *</Label>
                <Select 
                  value={itemForm.category} 
                  onValueChange={(value) => setItemForm({...itemForm, category: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une catégorie" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>SKU</Label>
                <Input
                  placeholder="Code produit (optionnel)"
                  value={itemForm.sku}
                  onChange={(e) => setItemForm({...itemForm, sku: e.target.value})}
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label>Prix de vente *</Label>
                <Input
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={itemForm.price}
                  onChange={(e) => setItemForm({...itemForm, price: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Prix de revient</Label>
                <Input
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={itemForm.costPrice}
                  onChange={(e) => setItemForm({...itemForm, costPrice: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Unité</Label>
                <Input
                  placeholder="ex: heure, forfait, pièce"
                  value={itemForm.unit}
                  onChange={(e) => setItemForm({...itemForm, unit: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Tags</Label>
              <Input
                placeholder="Tags séparés par des virgules"
                value={itemForm.tags}
                onChange={(e) => setItemForm({...itemForm, tags: e.target.value})}
              />
            </div>
            <div className="flex gap-2 pt-4">
              <Button onClick={handleAddItem} className="flex-1">
                Ajouter
              </Button>
              <Button variant="outline" onClick={() => {
                setIsAddDialogOpen(false)
                resetForm()
              }}>
                Annuler
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Item Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Modifier {selectedItem?.name}</DialogTitle>
            <DialogDescription>
              Modifiez les informations de ce produit/service
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Nom *</Label>
                <Input
                  value={itemForm.name}
                  onChange={(e) => setItemForm({...itemForm, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Type *</Label>
                <Select 
                  value={itemForm.type} 
                  onValueChange={(value) => setItemForm({...itemForm, type: value as "product" | "service"})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="product">Produit</SelectItem>
                    <SelectItem value="service">Service</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={itemForm.description}
                onChange={(e) => setItemForm({...itemForm, description: e.target.value})}
                rows={3}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label>Prix de vente *</Label>
                <Input
                  type="number"
                  step="0.01"
                  value={itemForm.price}
                  onChange={(e) => setItemForm({...itemForm, price: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Prix de revient</Label>
                <Input
                  type="number"
                  step="0.01"
                  value={itemForm.costPrice}
                  onChange={(e) => setItemForm({...itemForm, costPrice: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Unité</Label>
                <Input
                  value={itemForm.unit}
                  onChange={(e) => setItemForm({...itemForm, unit: e.target.value})}
                />
              </div>
            </div>
            <div className="flex gap-2 pt-4">
              <Button onClick={handleUpdateItem} className="flex-1">
                Mettre à jour
              </Button>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                Annuler
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}







