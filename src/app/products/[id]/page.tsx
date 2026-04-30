"use client"

import { useEffect, useState, useMemo } from "react"
import { useParams, useRouter } from "next/navigation"
import { useProductStore } from "@/store/productStore"
import { useCartStore } from "@/store/cartStore"
import { useUserStore } from "@/store/userStore"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { ShoppingCart, Heart, Share2, ArrowLeft, Truck, ShieldCheck, RefreshCcw } from "lucide-react"
import { toast } from "sonner"
import Link from "next/link"
import { ScrollReveal } from "@/components/ScrollReveal"
import { ProductCard } from "@/components/ProductCard"
import { motion, AnimatePresence } from "framer-motion"

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { products, fetchProducts, isLoading } = useProductStore()
  const addItem = useCartStore(state => state.addItem)
  const { toggleWishlist, wishlist, recentlyViewed, addRecentlyViewed } = useUserStore()
  
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  const productId = params.id as string
  const product = products.find(p => p.id === productId)
  const isWished = wishlist.includes(productId)

  useEffect(() => {
    if (products.length === 0) {
      fetchProducts()
    }
  }, [fetchProducts, products.length])

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product.id)
    }
  }, [product, addRecentlyViewed])

  // Get Related Products (Same category, excluding current)
  const relatedProducts = useMemo(() => {
    if (!product) return []
    return products
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 4)
  }, [products, product])

  // Get Recently Viewed Products
  const recentProducts = useMemo(() => {
    if (!product) return []
    return recentlyViewed
      .filter(id => id !== product.id)
      .map(id => products.find(p => p.id === id))
      .filter(p => p !== undefined)
      .slice(0, 4)
  }, [recentlyViewed, products, product])

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          <Skeleton className="aspect-square rounded-2xl" />
          <div className="space-y-6">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <Button onClick={() => router.push("/products")}>Back to Products</Button>
      </div>
    )
  }

  const handleAddToCart = () => {
    addItem(product, quantity)
    toast.success(`${quantity} ${product.name} added to cart`)
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 min-h-screen">
      <ScrollReveal direction="none">
        <Link href="/products" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Products
        </Link>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-16 mb-24">
        {/* Images */}
        <ScrollReveal direction="left" className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-muted/50 border border-border/50 group">
            {product.stock === 0 && (
              <div className="absolute inset-0 bg-background/50 flex items-center justify-center z-10 backdrop-blur-sm">
                <Badge variant="destructive" className="text-lg py-1 px-3">Out of Stock</Badge>
              </div>
            )}
            {product.discountPercentage && (
              <Badge variant="destructive" className="absolute top-4 right-4 z-10 text-sm shadow-md">
                -{product.discountPercentage}% OFF
              </Badge>
            )}
            <AnimatePresence mode="wait">
              <motion.img 
                key={selectedImage}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.3 }}
                src={product.images[selectedImage] || product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.15]"
              />
            </AnimatePresence>
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative w-24 h-24 rounded-xl overflow-hidden border-2 transition-all ${selectedImage === idx ? 'border-primary ring-4 ring-primary/20 ring-offset-2' : 'border-transparent opacity-60 hover:opacity-100 shadow-sm'}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </ScrollReveal>

        {/* Info */}
        <ScrollReveal direction="right" className="flex flex-col">
          <div className="mb-3">
            <span className="text-xs font-bold tracking-widest text-primary uppercase">{product.category}</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 leading-tight">{product.name}</h1>
          
          <div className="flex flex-wrap items-end gap-4 mb-8">
            <div className="text-4xl font-black text-foreground">${product.price.toFixed(2)}</div>
            {product.originalPrice && (
              <div className="text-2xl text-muted-foreground line-through decoration-muted-foreground/40 font-medium mb-1">
                ${product.originalPrice.toFixed(2)}
              </div>
            )}
            <div className="flex items-center gap-1.5 text-sm bg-muted/60 px-3 py-1.5 rounded-full ml-auto mb-1">
              <span className="text-primary text-base">★</span>
              <span className="font-bold">{product.rating}</span>
              <span className="text-muted-foreground">({product.reviews} reviews)</span>
            </div>
          </div>

          <p className="text-lg text-muted-foreground mb-10 leading-relaxed max-w-prose">
            {product.description}
          </p>

          <div className="space-y-8 mb-10 border-y border-border/40 py-10">
            <div className="flex items-center gap-6">
              <div className="font-bold uppercase tracking-wider text-sm">Quantity</div>
              <div className="flex items-center bg-muted/50 rounded-full border p-1 shadow-sm">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-background transition-colors disabled:opacity-50"
                  disabled={quantity <= 1 || product.stock === 0}
                >
                  -
                </button>
                <div className="w-12 text-center font-bold text-lg">{quantity}</div>
                <button 
                  onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                  className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-background transition-colors disabled:opacity-50"
                  disabled={quantity >= product.stock || product.stock === 0}
                >
                  +
                </button>
              </div>
              <div className="text-sm font-medium">
                {product.stock > 0 ? (
                  <span className={product.stock < 10 ? "text-orange-500 flex items-center gap-2" : "text-emerald-600 flex items-center gap-2"}>
                    <span className="relative flex h-2.5 w-2.5">
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${product.stock < 10 ? 'bg-orange-400' : 'bg-emerald-400'}`}></span>
                      <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${product.stock < 10 ? 'bg-orange-500' : 'bg-emerald-500'}`}></span>
                    </span>
                    {product.stock} left in stock
                  </span>
                ) : (
                  <span className="text-destructive font-bold">Out of stock</span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="flex-1 text-lg h-16 shadow-lg hover:shadow-primary/25 transition-all active:scale-[0.98]" 
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                <ShoppingCart className="mr-3 h-5 w-5" /> Add to Cart
              </Button>
              <Button 
                size="icon" 
                variant="outline" 
                className={`h-16 w-16 rounded-2xl shadow-sm transition-all active:scale-95 ${isWished ? 'text-red-500 border-red-500/50 bg-red-50 dark:bg-red-950/30' : 'hover:border-foreground/30'}`}
                onClick={() => {
                  toggleWishlist(product.id)
                  toast.success(isWished ? 'Removed from wishlist' : 'Added to wishlist')
                }}
              >
                <Heart className="h-6 w-6" fill={isWished ? "currentColor" : "none"} />
              </Button>
              <Button size="icon" variant="outline" className="h-16 w-16 rounded-2xl shadow-sm transition-all active:scale-95 hover:border-foreground/30">
                <Share2 className="h-6 w-6" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm bg-muted/20 p-6 rounded-2xl border">
            <div className="flex items-start gap-4">
              <Truck className="h-6 w-6 text-primary shrink-0" />
              <div>
                <div className="font-bold mb-1">Free Next-Day Delivery</div>
                <div className="text-muted-foreground leading-relaxed text-xs">For all orders placed before 2PM local time.</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <RefreshCcw className="h-6 w-6 text-primary shrink-0" />
              <div>
                <div className="font-bold mb-1">30-Day Free Returns</div>
                <div className="text-muted-foreground leading-relaxed text-xs">Return items for free within 30 days of receipt.</div>
              </div>
            </div>
            <div className="flex items-start gap-4 sm:col-span-2 mt-2 pt-4 border-t">
              <ShieldCheck className="h-6 w-6 text-primary shrink-0" />
              <div>
                <div className="font-bold mb-1">Premium 2-Year Warranty</div>
                <div className="text-muted-foreground leading-relaxed text-xs">Covered against any manufacturing defects globally.</div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Frequently Bought Together (Related by Category) */}
      {relatedProducts.length > 0 && (
        <ScrollReveal className="py-16 border-t">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-extrabold tracking-tight">Frequently Bought Together</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </ScrollReveal>
      )}

      {/* Recently Viewed */}
      {recentProducts.length > 0 && (
        <ScrollReveal className="py-16 border-t">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-extrabold tracking-tight">Recently Viewed</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {recentProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </ScrollReveal>
      )}
    </div>
  )
}
