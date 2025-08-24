"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { donorStorage } from "@/lib/donor-storage"
import { Heart, UserCheck, Shield, Sparkles } from "lucide-react"

export function DonorRegistrationForm({ onRegistrationSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    gender: "",
    bloodGroup: "",
    city: "",
    aadharNumber: "",
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState(null)

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]
  const genders = ["Male", "Female", "Other"]

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid"
    }
    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required"
    } else if (!/^\d{10}$/.test(formData.mobile)) {
      newErrors.mobile = "Mobile number must be 10 digits"
    }
    if (!formData.gender) newErrors.gender = "Gender is required"
    if (!formData.bloodGroup) newErrors.bloodGroup = "Blood group is required"
    if (!formData.city.trim()) newErrors.city = "City is required"
    if (!formData.aadharNumber.trim()) {
      newErrors.aadharNumber = "Aadhar number is required"
    } else if (!/^\d{12}$/.test(formData.aadharNumber)) {
      newErrors.aadharNumber = "Aadhar number must be 12 digits"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)
    setSubmitMessage(null)

    try {
      const result = donorStorage.addDonor(formData)

      if (result.success && result.donor) {
        setSubmitMessage({ type: "success", message: result.message })
        setFormData({
          name: "",
          email: "",
          mobile: "",
          gender: "",
          bloodGroup: "",
          city: "",
          aadharNumber: "",
        })
        onRegistrationSuccess(result.donor)
      } else {
        setSubmitMessage({ type: "error", message: result.message })
      }
    } catch (error) {
      setSubmitMessage({ type: "error", message: "Registration failed. Please try again." })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  return (
    <Card className="w-full max-w-3xl mx-auto shadow-xl border-0 bg-card/90 backdrop-blur-sm">
      <CardHeader className="text-center pb-8 bg-gradient-to-r from-primary/5 via-accent/5 to-secondary/5 rounded-t-lg">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="relative">
            <Heart className="h-10 w-10 text-accent drop-shadow-lg" fill="currentColor" />
            <UserCheck className="h-5 w-5 text-secondary absolute -bottom-1 -right-1 bg-background rounded-full p-0.5" />
          </div>
          <CardTitle className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Donor Registration
          </CardTitle>
        </div>
        <CardDescription className="text-lg leading-relaxed max-w-lg mx-auto text-muted-foreground">
          Join our verified network of life-saving blood donors. Your information is secure and protected.
        </CardDescription>

        <div className="flex items-center justify-center gap-6 mt-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2 bg-card/60 px-3 py-1 rounded-full">
            <Shield className="h-4 w-4 text-accent" />
            <span className="font-medium">Secure</span>
          </div>
          <div className="flex items-center gap-2 bg-card/60 px-3 py-1 rounded-full">
            <Sparkles className="h-4 w-4 text-secondary" />
            <span className="font-medium">Verified</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label htmlFor="name" className="text-sm font-semibold text-foreground">
                Full Name *
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="Enter your full name"
                className={`h-12 transition-all duration-200 ${errors.name ? "border-destructive focus:border-destructive" : "focus:border-accent focus:ring-accent/20"}`}
              />
              {errors.name && <p className="text-sm text-destructive font-medium">{errors.name}</p>}
            </div>

            <div className="space-y-3">
              <Label htmlFor="email" className="text-sm font-semibold text-foreground">
                Email Address *
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="Enter your email address"
                className={`h-12 transition-all duration-200 ${errors.email ? "border-destructive focus:border-destructive" : "focus:border-accent focus:ring-accent/20"}`}
              />
              {errors.email && <p className="text-sm text-destructive font-medium">{errors.email}</p>}
            </div>

            <div className="space-y-3">
              <Label htmlFor="mobile" className="text-sm font-semibold text-foreground">
                Mobile Number *
              </Label>
              <Input
                id="mobile"
                value={formData.mobile}
                onChange={(e) => handleInputChange("mobile", e.target.value)}
                placeholder="Enter 10-digit mobile number"
                className={`h-12 transition-all duration-200 ${errors.mobile ? "border-destructive focus:border-destructive" : "focus:border-accent focus:ring-accent/20"}`}
              />
              {errors.mobile && <p className="text-sm text-destructive font-medium">{errors.mobile}</p>}
            </div>

            <div className="space-y-3">
              <Label htmlFor="gender" className="text-sm font-semibold text-foreground">
                Gender *
              </Label>
              <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                <SelectTrigger
                  className={`h-12 transition-all duration-200 ${errors.gender ? "border-destructive" : "focus:border-accent"}`}
                >
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  {genders.map((gender) => (
                    <SelectItem key={gender} value={gender}>
                      {gender}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.gender && <p className="text-sm text-destructive font-medium">{errors.gender}</p>}
            </div>

            <div className="space-y-3">
              <Label htmlFor="bloodGroup" className="text-sm font-semibold text-foreground">
                Blood Group *
              </Label>
              <Select value={formData.bloodGroup} onValueChange={(value) => handleInputChange("bloodGroup", value)}>
                <SelectTrigger
                  className={`h-12 transition-all duration-200 ${errors.bloodGroup ? "border-destructive" : "focus:border-accent"}`}
                >
                  <SelectValue placeholder="Select blood group" />
                </SelectTrigger>
                <SelectContent>
                  {bloodGroups.map((group) => (
                    <SelectItem key={group} value={group}>
                      <span className="font-semibold">{group}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.bloodGroup && <p className="text-sm text-destructive font-medium">{errors.bloodGroup}</p>}
            </div>

            <div className="space-y-3">
              <Label htmlFor="city" className="text-sm font-semibold text-foreground">
                City *
              </Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) => handleInputChange("city", e.target.value)}
                placeholder="Enter your city"
                className={`h-12 transition-all duration-200 ${errors.city ? "border-destructive focus:border-destructive" : "focus:border-accent focus:ring-accent/20"}`}
              />
              {errors.city && <p className="text-sm text-destructive font-medium">{errors.city}</p>}
            </div>

            <div className="space-y-3 md:col-span-2">
              <Label htmlFor="aadharNumber" className="text-sm font-semibold text-foreground">
                Aadhar Number *
              </Label>
              <Input
                id="aadharNumber"
                value={formData.aadharNumber}
                onChange={(e) => handleInputChange("aadharNumber", e.target.value)}
                placeholder="Enter 12-digit Aadhar number"
                className={`h-12 transition-all duration-200 ${errors.aadharNumber ? "border-destructive focus:border-destructive" : "focus:border-accent focus:ring-accent/20"}`}
              />
              {errors.aadharNumber && <p className="text-sm text-destructive font-medium">{errors.aadharNumber}</p>}
            </div>
          </div>

          {submitMessage && (
            <Alert
              className={`border-2 ${submitMessage.type === "error" ? "border-destructive bg-destructive/5" : "border-accent bg-accent/5"}`}
            >
              <AlertDescription
                className={`font-medium ${submitMessage.type === "error" ? "text-destructive" : "text-accent"}`}
              >
                {submitMessage.message}
              </AlertDescription>
            </Alert>
          )}

          <Button
            type="submit"
            className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-primary via-accent to-secondary hover:from-primary/90 hover:via-accent/90 hover:to-secondary/90 transition-all duration-300 shadow-lg hover:shadow-xl"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Registering...
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Heart className="h-5 w-5" fill="currentColor" />
                Register as Life Saver
              </div>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
