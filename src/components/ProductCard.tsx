import Link from "next/link"
import { Product } from "@/types"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"
import { useCartStore } from "@/store/cartStore"
import { toast } from "sonner"
import { motion } from "framer-motion"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore(state => state.addItem)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product, 1)
    toast.success(`${product.name} added to cart`)
  }

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="h-full"
    >
      <Link href={`/products/${product.id}`} className="h-full block">
        <Card className="h-full overflow-hidden transition-all duration-500 shadow-sm hover:shadow-xl group flex flex-col border-border/50 hover:border-primary/20">
          <div className="relative aspect-square overflow-hidden bg-muted/30">
          
          {/* Badges Container */}
          <div className="absolute top-2 left-2 z-10 flex flex-col gap-2">
            {product.dealOfTheDay && (
              <Badge className="bg-primary text-primary-foreground shadow-md animate-pulse">Deal of the Day</Badge>
            )}
            {product.discountPercentage && (
              <Badge variant="destructive" className="shadow-sm">-{product.discountPercentage}%</Badge>
            )}
            {product.featured && !product.dealOfTheDay && (
              <Badge variant="secondary" className="shadow-sm bg-background/80 backdrop-blur-md">Featured</Badge>
            )}
          </div>

          {product.stock === 0 && (
             <div className="absolute inset-0 bg-background/70 flex items-center justify-center z-20 backdrop-blur-[2px]">
               <Badge variant="outline" className="text-sm border-destructive text-destructive bg-background/90 px-4 py-1">Out of Stock</Badge>
             </div>
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.name}
            className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.08]"
          />
        </div>
        <CardContent className="p-5 flex-1 flex flex-col">
          <div className="flex justify-between items-start mb-2 gap-2">
            <div className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-widest font-semibold">{product.category}</div>
            <div className="flex items-center gap-1 text-sm bg-muted/50 px-2 py-0.5 rounded-full">
              <span className="text-primary text-xs">★</span>
              <span className="font-semibold text-xs">{product.rating}</span>
              <span className="text-muted-foreground text-[10px]">({product.reviews})</span>
            </div>
          </div>
          <h3 className="font-semibold text-base sm:text-lg line-clamp-2 mb-3 group-hover:text-primary transition-colors flex-1">{product.name}</h3>
          
          <div className="mt-auto">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-lg sm:text-xl text-foreground">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through decoration-muted-foreground/50">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-5 pt-0">
          <Button 
            className="w-full relative overflow-hidden group/btn shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            variant={product.dealOfTheDay ? "default" : "outline"}
          >
            <span className="flex items-center justify-center gap-2 z-10 relative">
              <ShoppingCart className="h-4 w-4" />
              {product.stock === 0 ? "Sold Out" : "Add to Cart"}
            </span>
            {/* Hover reveal effect */}
            {!product.dealOfTheDay && (
              <div className="absolute inset-0 h-full w-full bg-primary -translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out z-0" />
            )}
          </Button>
        </CardFooter>
      </Card>
      </Link>
    </motion.div>
  )
}
