"use client"

import { useState } from "react"
import { useAdminStore } from "@/store/adminStore"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Plus, Trash2, Edit, Tag, Star, ChevronLeft, ChevronRight } from "lucide-react"
import { toast } from "sonner"

const ITEMS_PER_PAGE = 10

export default function AdminProductsPage() {
  const { products, updateProductStock, deleteProduct, updateProductStatus } = useAdminStore()
  const [search, setSearch] = useState("")
  const [currentPage, setCurrentPage] = useState(1)

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.id.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  )

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const toggleDeal = (id: string, current: boolean) => {
    updateProductStatus(id, { dealOfTheDay: !current })
    toast.success(`Deal of the day ${!current ? 'enabled' : 'disabled'}`)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Products Catalog</h1>
          <p className="text-muted-foreground">Manage your luxury store inventory and active deals.</p>
        </div>
        <Button className="shadow-sm">
          <Plus className="mr-2 h-4 w-4" /> Add New Product
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by name, ID, or category..." 
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setCurrentPage(1) // Reset pagination on search
            }}
            className="pl-9 w-full bg-card"
          />
        </div>
        <div className="text-sm text-muted-foreground">
          Showing <span className="font-medium text-foreground">{paginatedProducts.length}</span> of <span className="font-medium text-foreground">{filteredProducts.length}</span> products
        </div>
      </div>

      <div className="border border-border/50 rounded-2xl bg-card overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/30 border-b border-border/50">
              <tr>
                <th className="px-6 py-4 font-medium tracking-wider">Product Info</th>
                <th className="px-6 py-4 font-medium tracking-wider">Pricing</th>
                <th className="px-6 py-4 font-medium tracking-wider text-center">Status</th>
                <th className="px-6 py-4 font-medium tracking-wider">Inventory</th>
                <th className="px-6 py-4 font-medium tracking-wider text-right">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {paginatedProducts.map((product) => (
                <tr key={product.id} className="hover:bg-muted/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={product.image} alt={product.name} className="h-12 w-12 rounded-lg border object-cover shadow-sm" />
                      <div>
                        <div className="font-bold line-clamp-1 max-w-[200px] xl:max-w-[300px] text-foreground">{product.name}</div>
                        <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1 font-semibold">{product.category} • {product.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-foreground">${product.price.toFixed(2)}</div>
                    {product.originalPrice && (
                      <div className="text-xs text-muted-foreground line-through decoration-muted-foreground/50">${product.originalPrice.toFixed(2)}</div>
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center gap-2">
                      <button 
                        onClick={() => toggleDeal(product.id, !!product.dealOfTheDay)}
                        className={`p-1.5 rounded-md transition-all border ${product.dealOfTheDay ? 'bg-primary/10 border-primary text-primary shadow-sm' : 'border-transparent text-muted-foreground hover:bg-muted'}`}
                        title="Toggle Deal of the Day"
                      >
                        <Tag className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => {
                          updateProductStatus(product.id, { featured: !product.featured })
                          toast.success(`Featured status ${!product.featured ? 'enabled' : 'disabled'}`)
                        }}
                        className={`p-1.5 rounded-md transition-all border ${product.featured ? 'bg-amber-500/10 border-amber-500 text-amber-500 shadow-sm' : 'border-transparent text-muted-foreground hover:bg-muted'}`}
                        title="Toggle Featured"
                      >
                        <Star className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1 max-w-[100px]">
                      <Input 
                        type="number" 
                        value={product.stock}
                        onChange={(e) => updateProductStock(product.id, parseInt(e.target.value) || 0)}
                        className={`h-8 text-sm font-medium ${product.stock === 0 ? 'border-destructive/50 text-destructive' : ''}`}
                      />
                      {product.stock === 0 && <span className="text-[10px] text-destructive font-bold uppercase tracking-wider">Out of Stock</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => deleteProduct(product.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              
              {paginatedProducts.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <div className="max-w-xs mx-auto space-y-3">
                      <Search className="h-8 w-8 text-muted-foreground mx-auto opacity-50" />
                      <p className="text-muted-foreground font-medium">No products found matching &quot;{search}&quot;</p>
                      <Button variant="outline" onClick={() => setSearch("")} size="sm">Clear Search</Button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-border/50 px-6 py-3 bg-muted/10">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4 mr-1" /> Previous
            </Button>
            <div className="text-sm font-medium">
              Page {currentPage} of {totalPages}
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              Next <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
