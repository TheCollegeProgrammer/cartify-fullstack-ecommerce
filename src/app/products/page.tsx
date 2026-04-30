"use client"

import { useEffect, useState } from "react"
import { useProductStore } from "@/store/productStore"
import { ProductCard } from "@/components/ProductCard"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Category } from "@/types"
import { ScrollReveal } from "@/components/ScrollReveal"
import { motion } from "framer-motion"

type SortOption = "featured" | "price-asc" | "price-desc" | "rating-desc"

export default function ProductsPage() {
  const { products, fetchProducts, isLoading } = useProductStore()
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all")
  const [sortOption, setSortOption] = useState<SortOption>("featured")
  
  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  let filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.description.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = selectedCategory === "all" || p.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  // Sorting
  filteredProducts = filteredProducts.sort((a, b) => {
    switch (sortOption) {
      case "price-asc": return a.price - b.price
      case "price-desc": return b.price - a.price
      case "rating-desc": return b.rating - a.rating
      case "featured": 
      default:
        if (a.featured && !b.featured) return -1
        if (!a.featured && b.featured) return 1
        return 0
    }
  })

  const categories: (Category | "all")[] = ["all", "electronics", "clothing", "home", "sports", "accessories"]

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <ScrollReveal direction="down">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8">Collection</h1>
      </ScrollReveal>
      
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Sticky Filters Sidebar */}
        <aside className="w-full lg:w-64 shrink-0">
          <div className="sticky top-24 space-y-8 p-6 bg-card border rounded-2xl shadow-sm">
            <div>
              <h3 className="font-semibold mb-4 text-sm tracking-wider uppercase text-muted-foreground">Search</h3>
              <Input 
                type="search" 
                placeholder="Find products..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-muted/50 border-transparent focus:border-primary"
              />
            </div>
            
            <div>
              <h3 className="font-semibold mb-4 text-sm tracking-wider uppercase text-muted-foreground">Categories</h3>
              <div className="space-y-1">
                {categories.map(cat => (
                  <Button
                    key={cat}
                    variant={selectedCategory === cat ? "secondary" : "ghost"}
                    className={`w-full justify-start capitalize transition-all ${selectedCategory === cat ? "font-bold text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid Area */}
        <div className="flex-1">
          <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-muted/30 p-4 rounded-xl">
            <p className="text-sm font-medium text-muted-foreground">
              Showing <span className="text-foreground">{filteredProducts.length}</span> {filteredProducts.length === 1 ? 'result' : 'results'}
            </p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Sort by:</span>
              <select 
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as SortOption)}
                className="text-sm bg-transparent border-b border-muted-foreground/30 pb-1 outline-none focus:border-primary cursor-pointer font-medium"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Top Rated</option>
              </select>
            </div>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array(12).fill(0).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-[300px] w-full rounded-2xl" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.05 }
                }
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredProducts.map(product => (
                <motion.div 
                  key={product.id}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-32 bg-muted/20 rounded-3xl border border-dashed border-border/60"
            >
              <h3 className="text-2xl font-bold mb-3">No products found</h3>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">We couldn&apos;t find anything matching your current filters. Try adjusting your search query or category.</p>
              <Button 
                size="lg"
                onClick={() => { setSearch(""); setSelectedCategory("all") }}
              >
                Clear All Filters
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
