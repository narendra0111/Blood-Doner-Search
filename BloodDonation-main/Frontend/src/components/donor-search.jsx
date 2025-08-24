"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { donorStorage } from "@/lib/donor-storage"
import { Search, Filter, Phone, Mail, MapPin, User, Droplets, Heart, Clock, Sparkles } from "lucide-react"

export function DonorSearch() {
  const [donors, setDonors] = useState([])
  const [filteredDonors, setFilteredDonors] = useState([])
  const [filters, setFilters] = useState({
    gender: "all",
    city: "all",
    bloodGroup: "all",
    searchTerm: "",
  })
  const [filterOptions, setFilterOptions] = useState({
    cities: [],
    bloodGroups: [],
    genders: [],
  })

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]

  useEffect(() => {
    loadDonors()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [donors, filters])

  const loadDonors = () => {
    const allDonors = donorStorage.getAllDonors()
    setDonors(allDonors)

    const options = donorStorage.getFilterOptions()
    setFilterOptions(options)
  }

  const applyFilters = () => {
    let filtered = donors

    if (filters.gender !== "all") {
      filtered = filtered.filter((donor) => donor.gender === filters.gender)
    }
    if (filters.city !== "all") {
      filtered = filtered.filter((donor) => donor.city.toLowerCase() === filters.city.toLowerCase())
    }
    if (filters.bloodGroup !== "all") {
      filtered = filtered.filter((donor) => donor.bloodGroup === filters.bloodGroup)
    }

    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase()
      filtered = filtered.filter(
        (donor) =>
          donor.name.toLowerCase().includes(searchLower) ||
          donor.city.toLowerCase().includes(searchLower) ||
          donor.bloodGroup.toLowerCase().includes(searchLower),
      )
    }

    setFilteredDonors(filtered)
  }

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }))
  }

  const clearFilters = () => {
    setFilters({
      gender: "all",
      city: "all",
      bloodGroup: "all",
      searchTerm: "",
    })
  }

  const getBloodGroupColor = (bloodGroup) => {
    const colors = {
      "A+": "bg-red-50 text-red-700 border-red-200",
      "A-": "bg-red-100 text-red-800 border-red-300",
      "B+": "bg-blue-50 text-blue-700 border-blue-200",
      "B-": "bg-blue-100 text-blue-800 border-blue-300",
      "AB+": "bg-purple-50 text-purple-700 border-purple-200",
      "AB-": "bg-purple-100 text-purple-800 border-purple-300",
      "O+": "bg-accent/10 text-accent border-accent/20",
      "O-": "bg-secondary/10 text-secondary border-secondary/20",
    }
    return colors[bloodGroup] || "bg-muted text-muted-foreground border-border"
  }

  return (
    <div className="space-y-8">
      <Card className="shadow-xl border-0 bg-card/90 backdrop-blur-sm">
        <CardHeader className="bg-gradient-to-r from-primary/5 via-accent/5 to-secondary/5 rounded-t-lg">
          <CardTitle className="flex items-center gap-3 text-2xl">
            <div className="relative">
              <Search className="h-7 w-7 text-accent" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-secondary rounded-full animate-pulse" />
            </div>
            Search Blood Donors
            <Sparkles className="h-6 w-6 text-secondary ml-auto" />
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="space-y-3">
              <Label htmlFor="search" className="text-sm font-semibold text-foreground">
                Search
              </Label>
              <Input
                id="search"
                placeholder="Search by name, city, or blood group"
                value={filters.searchTerm}
                onChange={(e) => handleFilterChange("searchTerm", e.target.value)}
                className="h-12 focus:border-accent focus:ring-accent/20 transition-all duration-200"
              />
            </div>

            <div className="space-y-3">
              <Label htmlFor="gender-filter" className="text-sm font-semibold text-foreground">
                Gender
              </Label>
              <Select value={filters.gender} onValueChange={(value) => handleFilterChange("gender", value)}>
                <SelectTrigger className="h-12 focus:border-accent transition-all duration-200">
                  <SelectValue placeholder="All Genders" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Genders</SelectItem>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label htmlFor="city-filter" className="text-sm font-semibold text-foreground">
                City
              </Label>
              <Select value={filters.city} onValueChange={(value) => handleFilterChange("city", value)}>
                <SelectTrigger className="h-12 focus:border-accent transition-all duration-200">
                  <SelectValue placeholder="All Cities" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cities</SelectItem>
                  {filterOptions.cities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label htmlFor="blood-group-filter" className="text-sm font-semibold text-foreground">
                Blood Group
              </Label>
              <Select value={filters.bloodGroup} onValueChange={(value) => handleFilterChange("bloodGroup", value)}>
                <SelectTrigger className="h-12 focus:border-accent transition-all duration-200">
                  <SelectValue placeholder="All Blood Groups" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Blood Groups</SelectItem>
                  {bloodGroups.map((group) => (
                    <SelectItem key={group} value={group}>
                      <span className="font-semibold">{group}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-border/50">
            <div className="flex items-center gap-3">
              <Heart className="h-5 w-5 text-accent" fill="currentColor" />
              <p className="text-base font-medium text-foreground">
                Found <span className="text-accent font-bold text-lg">{filteredDonors.length}</span> donor
                {filteredDonors.length !== 1 ? "s" : ""}
              </p>
            </div>
            <Button
              variant="outline"
              onClick={clearFilters}
              className="flex items-center gap-2 hover:bg-accent/5 hover:border-accent transition-all duration-200 bg-transparent"
            >
              <Filter className="h-4 w-4" />
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDonors.length === 0 ? (
          <div className="col-span-full text-center py-20">
            <div className="relative mb-8">
              <Droplets className="h-20 w-20 mx-auto text-muted-foreground/40" />
              <Heart className="h-8 w-8 absolute top-0 right-1/2 translate-x-8 text-accent/60" fill="currentColor" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-foreground">No donors found</h3>
            <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed text-lg">
              {donors.length === 0
                ? "No donors have registered yet. Be the first to join our life-saving network!"
                : "Try adjusting your search criteria to find more donors."}
            </p>
          </div>
        ) : (
          filteredDonors.map((donor) => (
            <Card
              key={donor.id}
              className="hover:shadow-2xl transition-all duration-300 border-0 bg-card/90 backdrop-blur-sm hover:bg-card group hover:scale-105"
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <h3 className="font-bold text-xl text-foreground mb-3 group-hover:text-accent transition-colors duration-200">
                      {donor.name}
                    </h3>
                    <Badge className={`font-semibold border-2 ${getBloodGroupColor(donor.bloodGroup)} shadow-sm`}>
                      {donor.bloodGroup}
                    </Badge>
                  </div>
                  <div className="relative">
                    <Droplets
                      className="h-10 w-10 text-accent group-hover:scale-110 transition-transform duration-200"
                      fill="currentColor"
                    />
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-secondary rounded-full animate-pulse" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-sm">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <span className="font-medium text-foreground text-base">{donor.gender}</span>
                  </div>

                  <div className="flex items-center gap-4 text-sm">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-accent" />
                    </div>
                    <span className="font-medium text-foreground text-base">{donor.city}</span>
                  </div>

                  <div className="flex items-center gap-4 text-sm">
                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                      <Phone className="h-5 w-5 text-secondary" />
                    </div>
                    <span className="font-medium text-foreground text-base">{donor.mobile}</span>
                  </div>

                  <div className="flex items-center gap-4 text-sm">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <span className="font-medium text-foreground text-base truncate">{donor.email}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border/50">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>Registered: {new Date(donor.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
