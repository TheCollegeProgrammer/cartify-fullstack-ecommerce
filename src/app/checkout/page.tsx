"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useCartStore } from "@/store/cartStore"
import { useUserStore } from "@/store/userStore"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Address, Order } from "@/types"
import { toast } from "sonner"
import { CreditCard, CheckCircle2 } from "lucide-react"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getTotals, clearCart } = useCartStore()
  const { user, addOrder } = useUserStore()
  const { total, subtotal, discount, shipping } = getTotals()
  
  const [isProcessing, setIsProcessing] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  
  const [address, setAddress] = useState<Address>({
    fullName: user?.name || "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "USA"
  })

  // Basic mock payment simulation
  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Simple validation
    if (!address.fullName || !address.street || !address.city || !address.zipCode) {
      toast.error("Please fill in all required fields")
      return
    }

    setIsProcessing(true)
    
    // Simulate network request
    setTimeout(() => {
      setIsProcessing(false)
      setIsSuccess(true)
      
      const newOrder: Order = {
        id: `ORD-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
        userId: user?.id || "guest",
        items: [...items],
        total,
        status: "processing",
        createdAt: new Date().toISOString(),
        shippingAddress: address
      }
      
      addOrder(newOrder)
      clearCart()
      
      toast.success("Order placed successfully!")
    }, 2000)
  }

  if (items.length === 0 && !isSuccess) {
    router.push('/cart')
    return null
  }

  if (isSuccess) {
    return (
      <div className="container mx-auto px-4 py-24 text-center max-w-lg">
        <div className="flex justify-center mb-6">
          <CheckCircle2 className="h-24 w-24 text-green-500" />
        </div>
        <h1 className="text-4xl font-bold mb-4">Payment Successful!</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Thank you for your purchase. We&apos;ve received your order and are getting it ready to ship.
        </p>
        <Button size="lg" className="w-full" onClick={() => router.push('/')}>
          Return to Home
        </Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      
      <div className="grid lg:grid-cols-2 gap-12">
        <form onSubmit={handleCheckout} className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold border-b pb-2">Shipping Information</h2>
            
            <div className="space-y-4 pt-2">
              <div>
                <label className="text-sm font-medium mb-1 block">Full Name</label>
                <Input 
                  required
                  value={address.fullName} 
                  onChange={e => setAddress({...address, fullName: e.target.value})}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Street Address</label>
                <Input 
                  required
                  value={address.street} 
                  onChange={e => setAddress({...address, street: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">City</label>
                  <Input 
                    required
                    value={address.city} 
                    onChange={e => setAddress({...address, city: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">State</label>
                  <Input 
                    required
                    value={address.state} 
                    onChange={e => setAddress({...address, state: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Zip Code</label>
                  <Input 
                    required
                    value={address.zipCode} 
                    onChange={e => setAddress({...address, zipCode: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Country</label>
                  <Input 
                    required
                    value={address.country} 
                    onChange={e => setAddress({...address, country: e.target.value})}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold border-b pb-2">Payment</h2>
            <p className="text-sm text-muted-foreground pt-2">This is a demo. No real payment will be processed.</p>
            <div className="p-4 border rounded-lg bg-muted/50 flex items-center gap-4">
               <CreditCard className="text-muted-foreground" />
               <div className="flex-1">
                 <div className="font-medium">Mock Payment Gateway</div>
                 <div className="text-sm text-muted-foreground">Clicking &quot;Place Order&quot; will simulate a successful payment.</div>
               </div>
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full h-14 text-lg" disabled={isProcessing}>
            {isProcessing ? "Processing..." : `Place Order - $${total.toFixed(2)}`}
          </Button>
        </form>

        <div>
          <div className="border rounded-xl p-6 bg-card sticky top-24">
            <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2">
              {items.map(({product, quantity}) => (
                <div key={product.id} className="flex gap-4 items-center">
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded border" />
                    <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs w-5 h-5 flex items-center justify-center rounded-full">
                      {quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium line-clamp-1 text-sm">{product.name}</div>
                    <div className="text-muted-foreground text-sm">${product.price.toFixed(2)}</div>
                  </div>
                  <div className="font-medium">
                    ${(product.price * quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-4 mb-6">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600 font-medium">
                  <span>Discount</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
              </div>
            </div>
            
            <div className="border-t pt-4">
              <div className="flex justify-between font-bold text-2xl">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
