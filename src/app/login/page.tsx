"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useUserStore } from "@/store/userStore"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { toast } from "sonner"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const login = useUserStore(state => state.login)
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    
    login(email)
    toast.success("Successfully logged in!")
    
    if (email.includes("admin")) {
      router.push("/admin")
    } else {
      router.push("/dashboard")
    }
  }

  const loginAsAdmin = () => {
    setEmail("admin@example.com")
  }

  const loginAsUser = () => {
    setEmail("user@example.com")
  }

  return (
    <div className="container mx-auto px-4 py-24 flex justify-center items-center">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Welcome Back</CardTitle>
          <CardDescription>Sign in to your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Email address</label>
              <Input 
                type="email" 
                placeholder="you@example.com" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <Input type="password" placeholder="••••••••" required />
            </div>
            <Button type="submit" className="w-full">Sign In</Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col gap-4 border-t pt-6">
          <div className="text-sm text-muted-foreground text-center">Demo Quick Login</div>
          <div className="flex gap-4 w-full">
            <Button variant="outline" className="flex-1" onClick={loginAsUser}>As User</Button>
            <Button variant="outline" className="flex-1" onClick={loginAsAdmin}>As Admin</Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
