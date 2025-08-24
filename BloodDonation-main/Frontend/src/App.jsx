"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DonorRegistrationForm } from "@/components/donor-registration-form"
import { DonorSearch } from "@/components/donor-search"
import { Heart, Search, UserPlus, Shield, Users, Activity, Sparkles } from "lucide-react"

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("search")

  const handleRegistrationSuccess = (donor) => {
    setActiveTab("search")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <header className="border-b bg-card/80 backdrop-blur-sm shadow-lg">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="relative">
              <Heart className="h-12 w-12 text-accent drop-shadow-lg" fill="currentColor" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-secondary rounded-full animate-pulse" />
            </div>
            <div className="text-center">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                BloodConnect
              </h1>
              <p className="text-sm font-semibold text-accent/80 tracking-wide">Modern Donor Network</p>
            </div>
          </div>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto leading-relaxed text-lg">
            Connecting life-saving donors with those in need through modern technology. Join our trusted network and
            make a difference in your community.
          </p>

          <div className="flex items-center justify-center gap-8 mt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2 bg-card/50 px-4 py-2 rounded-full">
              <Shield className="h-5 w-5 text-accent" />
              <span className="font-medium">Secure & Private</span>
            </div>
            <div className="flex items-center gap-2 bg-card/50 px-4 py-2 rounded-full">
              <Users className="h-5 w-5 text-accent" />
              <span className="font-medium">Verified Network</span>
            </div>
            <div className="flex items-center gap-2 bg-card/50 px-4 py-2 rounded-full">
              <Activity className="h-5 w-5 text-accent" />
              <span className="font-medium">24/7 Available</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-12 h-14 bg-card border-2 shadow-lg rounded-xl">
            <TabsTrigger
              value="search"
              className="flex items-center gap-3 text-base font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-300 rounded-lg"
            >
              <Search className="h-5 w-5" />
              Find Donors
            </TabsTrigger>
            <TabsTrigger
              value="register"
              className="flex items-center gap-3 text-base font-medium data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground transition-all duration-300 rounded-lg"
            >
              <UserPlus className="h-5 w-5" />
              Register
            </TabsTrigger>
          </TabsList>

          <TabsContent value="search" className="space-y-8">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Sparkles className="h-6 w-6 text-accent" />
                <h2 className="text-4xl font-bold text-foreground">Find Blood Donors</h2>
                <Sparkles className="h-6 w-6 text-accent" />
              </div>
              <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed text-lg">
                Search our verified network of blood donors by location, blood type, and availability
              </p>
            </div>
            <DonorSearch />
          </TabsContent>

          <TabsContent value="register" className="space-y-8">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Heart className="h-6 w-6 text-accent" fill="currentColor" />
                <h2 className="text-4xl font-bold text-foreground">Become a Life Saver</h2>
                <Heart className="h-6 w-6 text-accent" fill="currentColor" />
              </div>
              <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed text-lg">
                Join our trusted network of blood donors and help save lives in your community
              </p>
            </div>
            <DonorRegistrationForm onRegistrationSuccess={handleRegistrationSuccess} />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="border-t bg-card/60 backdrop-blur-sm mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Heart className="h-6 w-6 text-accent" fill="currentColor" />
              <span className="font-bold text-xl text-primary">BloodConnect</span>
            </div>
            <p className="text-sm text-muted-foreground mb-2">
              © 2025 BloodConnect Modern Donor Network. Saving lives through technology.
            </p>
            <p className="text-xs text-muted-foreground">Secure • Verified • Trusted by Healthcare Professionals</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
