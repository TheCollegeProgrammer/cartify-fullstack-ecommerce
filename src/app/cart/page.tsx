"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Trash2, ArrowRight } from "lucide-react"
import { useCartStore } from "@/store/cartStore"
import { api } from "@/services/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"

export default function CartPage() {
  const router = useRouter()
  const { items, updateQuantity, removeItem, applyCoupon, coupon, getTotals } = useCartStore()
  const [couponCode, setCouponCode] = useState("")
  const [isApplying, setIsApplying] = useState(false)
  
  const { subtotal, discount, total, shipping } = getTotals()

  const handleApplyCoupon = async () => {
    if (!couponCode) return
    setIsApplying(true)
    try {
      const validCoupon = await api.coupons.validate(couponCode)
      if (validCoupon) {
        if (validCoupon.minPurchase && subtotal < validCoupon.minPurchase) {
          toast.error(`Coupon requires a minimum purchase of $${validCoupon.minPurchase}`)
        } else {
          applyCoupon(validCoupon)
          toast.success("Coupon applied successfully!")
        }
      } else {
        toast.error("Invalid coupon code")
      }
    } finally {
      setIsApplying(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center max-w-md">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">Looks like you haven&apos;t added anything to your cart yet.</p>
        <Link href="/products">
          <Button size="lg" className="w-full">Continue Shopping</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      
      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="flex gap-4 md:gap-6 border rounded-xl p-4 md:p-6 bg-card items-center relative">
              <Link href={`/products/${product.id}`} className="shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-lg border"
                />
              </Link>
              
              <div className="flex-1 flex flex-col justify-between h-full">
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{product.category}</div>
                  <Link href={`/products/${product.id}`} className="font-semibold text-lg hover:text-primary transition-colors line-clamp-2 mb-2">
                    {product.name}
                  </Link>
                  <div className="font-bold">${product.price.toFixed(2)}</div>
                </div>
                
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center border rounded-md w-fit">
                    <button 
                      onClick={() => updateQuantity(product.id, Math.max(1, quantity - 1))}
                      className="px-3 py-1 hover:bg-muted transition-colors"
                    >
                      -
                    </button>
                    <div className="w-10 text-center font-medium text-sm">{quantity}</div>
                    <button 
                      onClick={() => updateQuantity(product.id, Math.min(product.stock, quantity + 1))}
                      className="px-3 py-1 hover:bg-muted transition-colors disabled:opacity-50"
                      disabled={quantity >= product.stock}
                    >
                      +
                    </button>
                  </div>
                  
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                    onClick={() => removeItem(product.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="lg:col-span-1">
          <div className="border rounded-xl p-6 bg-card sticky top-24">
            <h3 className="font-semibold text-xl mb-6">Order Summary</h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              
              {discount > 0 && (
                <div className="flex justify-between text-green-600 font-medium">
                  <span>Discount ({coupon?.code})</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
              </div>
            </div>
            
            <div className="border-t pt-4 mb-6">
              <div className="flex justify-between font-bold text-2xl">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="mb-6 space-y-2">
              <label className="text-sm font-medium">Have a coupon code?</label>
              <div className="flex gap-2">
                <Input 
                  placeholder="Enter code..." 
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                />
                <Button 
                  variant="secondary" 
                  onClick={handleApplyCoupon}
                  disabled={isApplying || !couponCode}
                >
                  Apply
                </Button>
              </div>
            </div>
            
            <Button 
              className="w-full h-12 text-lg" 
              onClick={() => router.push('/checkout')}
            >
              Checkout <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
