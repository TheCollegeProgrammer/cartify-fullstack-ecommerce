"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useUserStore } from "@/store/userStore"
import { useProductStore } from "@/store/productStore"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Package, Heart, LogOut, Clock } from "lucide-react"
import { ProductCard } from "@/components/ProductCard"
import { format } from "date-fns"

export default function DashboardPage() {
  const router = useRouter()
  const { user, orders, wishlist, logout } = useUserStore()
  const { products, fetchProducts } = useProductStore()
  const [activeTab, setActiveTab] = useState<"orders" | "wishlist">("orders")

  useEffect(() => {
    if (!user) {
      router.push("/login")
    }
  }, [user, router])

  useEffect(() => {
    if (products.length === 0) {
      fetchProducts()
    }
  }, [fetchProducts, products.length])

  if (!user) return null

  const wishlistProducts = products.filter(p => wishlist.includes(p.id))

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'delivered': return 'bg-green-100 text-green-800 border-green-200'
      case 'shipped': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'processing': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'pending': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200'
      default: return ''
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-4 gap-8">
        
        {/* Sidebar */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-card border rounded-xl p-6 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=random`} 
              alt={user.name}
              className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-background shadow-sm"
            />
            <h2 className="text-xl font-bold">{user.name}</h2>
            <p className="text-muted-foreground text-sm mb-6">{user.email}</p>
            
            <Button 
              variant="outline" 
              className="w-full text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={() => { logout(); router.push('/') }}
            >
              <LogOut className="mr-2 h-4 w-4" /> Sign Out
            </Button>
          </div>
          
          <div className="bg-card border rounded-xl overflow-hidden">
            <button 
              className={`w-full flex items-center p-4 transition-colors ${activeTab === 'orders' ? 'bg-primary/10 border-l-4 border-primary font-medium text-primary' : 'hover:bg-muted'}`}
              onClick={() => setActiveTab('orders')}
            >
              <Package className="mr-3 h-5 w-5" /> Order History
            </button>
            <button 
              className={`w-full flex items-center p-4 transition-colors ${activeTab === 'wishlist' ? 'bg-primary/10 border-l-4 border-primary font-medium text-primary' : 'hover:bg-muted'}`}
              onClick={() => setActiveTab('wishlist')}
            >
              <Heart className="mr-3 h-5 w-5" /> Wishlist ({wishlist.length})
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="md:col-span-3">
          {activeTab === 'orders' ? (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold mb-6">Order History</h2>
              
              {orders.length === 0 ? (
                <div className="text-center py-16 bg-muted/30 border border-dashed rounded-xl">
                  <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No orders yet</h3>
                  <p className="text-muted-foreground mb-6">Looks like you haven&apos;t made any purchases.</p>
                  <Button onClick={() => router.push('/products')}>Start Shopping</Button>
                </div>
              ) : (
                orders.map((order) => (
                  <div key={order.id} className="bg-card border rounded-xl overflow-hidden">
                    <div className="bg-muted/50 p-4 border-b flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">Order Placed</div>
                        <div className="font-medium">{format(new Date(order.createdAt), 'MMMM d, yyyy')}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">Total</div>
                        <div className="font-medium">${order.total.toFixed(2)}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">Order #</div>
                        <div className="font-medium">{order.id}</div>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-2">
                          <Clock className="h-5 w-5 text-muted-foreground" />
                          <span className="font-semibold capitalize text-lg">{order.status}</span>
                        </div>
                        <Badge className={`${getStatusColor(order.status)} capitalize`}>
                          {order.status}
                        </Badge>
                      </div>
                      
                      {/* Timeline indicator for visual appeal */}
                      <div className="relative pt-2 pb-8 px-4 hidden sm:block">
                         <div className="absolute top-1/2 left-0 right-0 h-1 bg-muted -translate-y-1/2 z-0"></div>
                         <div className={`absolute top-1/2 left-0 h-1 transition-all duration-500 z-0 ${['processing', 'shipped', 'delivered'].includes(order.status) ? 'bg-primary' : 'bg-muted'}`} style={{ width: order.status === 'delivered' ? '100%' : order.status === 'shipped' ? '66%' : order.status === 'processing' ? '33%' : '0%' }}></div>
                         
                         <div className="relative z-10 flex justify-between">
                            <div className="flex flex-col items-center">
                              <div className={`w-4 h-4 rounded-full ${order.status !== 'cancelled' ? 'bg-primary' : 'bg-muted'} mb-2`}></div>
                              <span className="text-xs font-medium">Placed</span>
                            </div>
                            <div className="flex flex-col items-center">
                              <div className={`w-4 h-4 rounded-full ${['processing', 'shipped', 'delivered'].includes(order.status) ? 'bg-primary' : 'bg-muted'} mb-2`}></div>
                              <span className="text-xs font-medium">Processing</span>
                            </div>
                            <div className="flex flex-col items-center">
                              <div className={`w-4 h-4 rounded-full ${['shipped', 'delivered'].includes(order.status) ? 'bg-primary' : 'bg-muted'} mb-2`}></div>
                              <span className="text-xs font-medium">Shipped</span>
                            </div>
                            <div className="flex flex-col items-center">
                              <div className={`w-4 h-4 rounded-full ${order.status === 'delivered' ? 'bg-primary' : 'bg-muted'} mb-2`}></div>
                              <span className="text-xs font-medium">Delivered</span>
                            </div>
                         </div>
                      </div>

                      <div className="space-y-4">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex gap-4 items-center">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={item.product.image} alt={item.product.name} className="w-16 h-16 rounded border object-cover" />
                            <div className="flex-1">
                              <div className="font-medium line-clamp-1">{item.product.name}</div>
                              <div className="text-sm text-muted-foreground">Qty: {item.quantity}</div>
                            </div>
                            <div className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold mb-6">Your Wishlist</h2>
              
              {wishlistProducts.length === 0 ? (
                <div className="text-center py-16 bg-muted/30 border border-dashed rounded-xl">
                  <Heart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Wishlist is empty</h3>
                  <p className="text-muted-foreground mb-6">Save items you like for later.</p>
                  <Button onClick={() => router.push('/products')}>Explore Products</Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wishlistProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
