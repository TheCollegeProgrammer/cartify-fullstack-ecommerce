"use client"

import { useEffect } from "react"
import Link from "next/link"
import { ArrowRight, ShoppingBag, Truck, ShieldCheck, CreditCard, Sparkles } from "lucide-react"
import { useProductStore } from "@/store/productStore"
import { ProductCard } from "@/components/ProductCard"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { motion } from "framer-motion"
import { ScrollReveal } from "@/components/ScrollReveal"

export default function Home() {
  const { products, fetchProducts, isLoading } = useProductStore()

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const dealsOfTheDay = products.filter(p => p.dealOfTheDay).slice(0, 4)
  const featuredProducts = products.filter(p => p.featured && !p.dealOfTheDay).slice(0, 4)
  const trendingProducts = products.filter(p => p.trending && !p.dealOfTheDay).slice(0, 4)

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-black text-white py-24 md:py-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&q=80" 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-30 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        </div>
        <div className="container relative z-10 px-4 mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-3xl space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-white/90">The 2024 Luxury Collection</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[1.1]">
              Elevate Your <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-200">Everyday.</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 max-w-2xl font-light">
              Discover our curated collection of premium products designed to enhance your lifestyle. Where uncompromising quality meets timeless aesthetics.
            </p>
            <div className="flex flex-wrap gap-4 pt-6">
              <Link href="/products">
                <Button size="lg" className="h-14 px-10 text-lg rounded-full font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all">Shop the Collection</Button>
              </Link>
              <Link href="/categories/electronics">
                <Button size="lg" variant="outline" className="h-14 px-10 text-lg rounded-full font-semibold border-white/20 hover:bg-white hover:text-black transition-all bg-transparent text-white">Explore Tech</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 border-b bg-card relative z-20 -mt-8 rounded-t-[3rem] shadow-[0_-8px_30px_-15px_rgba(0,0,0,0.1)]">
        <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
           <ScrollReveal direction="up" delay={0.1} className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl hover:bg-muted/50 transition-colors">
              <div className="bg-primary/10 p-4 rounded-full text-primary">
                <Truck className="h-8 w-8" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Complimentary Shipping</h4>
                <p className="text-sm text-muted-foreground mt-1">On all orders over $100</p>
              </div>
           </ScrollReveal>
           <ScrollReveal direction="up" delay={0.2} className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl hover:bg-muted/50 transition-colors">
              <div className="bg-primary/10 p-4 rounded-full text-primary">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Secure Transactions</h4>
                <p className="text-sm text-muted-foreground mt-1">End-to-end encrypted</p>
              </div>
           </ScrollReveal>
           <ScrollReveal direction="up" delay={0.3} className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl hover:bg-muted/50 transition-colors">
              <div className="bg-primary/10 p-4 rounded-full text-primary">
                <CreditCard className="h-8 w-8" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Flexible Returns</h4>
                <p className="text-sm text-muted-foreground mt-1">30-day hassle-free policy</p>
              </div>
           </ScrollReveal>
           <ScrollReveal direction="up" delay={0.4} className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl hover:bg-muted/50 transition-colors">
              <div className="bg-primary/10 p-4 rounded-full text-primary">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Premium Quality</h4>
                <p className="text-sm text-muted-foreground mt-1">Sourced from top brands</p>
              </div>
           </ScrollReveal>
        </div>
      </section>

      {/* Deals of the Day */}
      {dealsOfTheDay.length > 0 && (
        <section className="py-20 bg-gradient-to-b from-card to-muted/30">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="left" className="flex justify-between items-end mb-12">
              <div>
                <div className="inline-flex items-center gap-2 text-destructive font-bold mb-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-destructive"></span>
                  </span>
                  LIMITED TIME OFFERS
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Deals of the Day</h2>
              </div>
              <Link href="/products" className="hidden md:flex items-center text-primary hover:text-primary/80 font-bold transition-colors">
                View all deals <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </ScrollReveal>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
              {isLoading ? (
                Array(4).fill(0).map((_, i) => (
                  <div key={i} className="space-y-4">
                    <Skeleton className="h-[400px] w-full rounded-2xl" />
                  </div>
                ))
              ) : (
                dealsOfTheDay.map((product, i) => (
                  <ScrollReveal key={product.id} direction="up" delay={i * 0.1}>
                    <ProductCard product={product} />
                  </ScrollReveal>
                ))
              )}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="py-20 border-t">
        <div className="container mx-auto px-4">
          <ScrollReveal direction="left" className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3">Curated Highlights</h2>
              <p className="text-xl text-muted-foreground">Handpicked selections to elevate your space.</p>
            </div>
            <Link href="/products" className="hidden md:flex items-center text-primary hover:text-primary/80 font-bold transition-colors">
              Explore collection <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            {isLoading ? (
              Array(4).fill(0).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-[400px] w-full rounded-2xl" />
                </div>
              ))
            ) : (
              featuredProducts.map((product, i) => (
                <ScrollReveal key={product.id} direction="up" delay={i * 0.1}>
                  <ProductCard product={product} />
                </ScrollReveal>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-20 bg-muted/30 border-t">
        <div className="container mx-auto px-4">
          <ScrollReveal direction="left" className="mb-12 text-center max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Trending Now</h2>
            <p className="text-xl text-muted-foreground">The styles and tech our community can&apos;t get enough of this week.</p>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            {isLoading ? (
              Array(4).fill(0).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-[400px] w-full rounded-2xl" />
                </div>
              ))
            ) : (
              trendingProducts.map((product, i) => (
                <ScrollReveal key={product.id} direction="up" delay={i * 0.1}>
                  <ProductCard product={product} />
                </ScrollReveal>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
