"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { getArtistById, getCategoryById, getSubcategoryById } from "@/lib/mock-data"
import type { BookingFormData } from "@/lib/types"
import Link from "next/link"
import { ArrowLeft, Calendar, Clock, User, Mail, Phone, Star, MapPin } from "lucide-react"

export function BookingForm() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const artistId = searchParams.get("artist")
  const categoryId = searchParams.get("category")
  const subcategoryId = searchParams.get("subcategory")

  const [formData, setFormData] = useState<BookingFormData>({
    userName: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    artistId: artistId || "",
    categoryId: categoryId || "",
    subcategoryId: subcategoryId || "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Partial<BookingFormData>>({})

  const artist = artistId ? getArtistById(artistId) : null
  const category = categoryId ? getCategoryById(categoryId) : null
  const subcategory = categoryId && subcategoryId ? getSubcategoryById(categoryId, subcategoryId) : null

  useEffect(() => {
    if (artistId && categoryId && subcategoryId) {
      setFormData((prev) => ({
        ...prev,
        artistId,
        categoryId,
        subcategoryId,
      }))
    }
  }, [artistId, categoryId, subcategoryId])

  const validateForm = (): boolean => {
    const newErrors: Partial<BookingFormData> = {}

    if (!formData.userName.trim()) {
      newErrors.userName = "Name is required"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email"
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required"
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ""))) {
      newErrors.phone = "Please enter a valid 10-digit phone number"
    }

    if (!formData.date) {
      newErrors.date = "Date is required"
    } else {
      const selectedDate = new Date(formData.date)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (selectedDate < today) {
        newErrors.date = "Please select a future date"
      }
    }

    if (!formData.time) {
      newErrors.time = "Time is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Generate booking ID and redirect to confirmation
    const bookingId = `BK${Date.now()}`
    const queryParams = new URLSearchParams({
      bookingId,
      artistId: formData.artistId,
      categoryId: formData.categoryId,
      subcategoryId: formData.subcategoryId,
      userName: formData.userName,
      email: formData.email,
      phone: formData.phone,
      date: formData.date,
      time: formData.time,
    })

    router.push(`/confirmation?${queryParams.toString()}`)
  }

  const handleInputChange = (field: keyof BookingFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price)
  }

  // Get minimum date (today)
  const today = new Date().toISOString().split("T")[0]

  // Conditional rendering after all hooks
  if (!artist || !category || !subcategory) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Booking Information Missing</h2>
          <p className="text-muted-foreground mb-6">Please select an artist from the artists page to continue.</p>
          <Button asChild>
            <Link href="/artists">Browse Artists</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex items-center gap-4 mb-6">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/artists" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Artists
              </Link>
            </Button>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground text-balance">Book Your Session</h1>
          <p className="text-base sm:text-lg text-muted-foreground mt-2 text-pretty">
            Complete your booking with {artist.name} for {subcategory.name}
          </p>
        </div>
      </div>

      {/* Booking Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Artist Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardContent className="p-0">
                <div className="relative h-40 sm:h-48 overflow-hidden rounded-t-lg">
                  <img
                    src={artist.image || "/placeholder.svg"}
                    alt={artist.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-background/90 text-foreground border-border">
                      <Star className="h-3 w-3 fill-primary text-primary mr-1" />
                      {artist.rating}
                    </Badge>
                  </div>
                </div>

                <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground">{artist.name}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground text-pretty">{artist.bio}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                      <Badge variant="secondary">{category.name}</Badge>
                      <Badge variant="outline">{subcategory.name}</Badge>
                    </div>
                    <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4 sm:h-5 sm:w-5" />
                        {artist.experience} exp.
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
                        Mumbai
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-border pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs sm:text-sm text-muted-foreground">Session Price</span>
                      <span className="text-xl sm:text-2xl font-bold text-primary">{formatPrice(artist.price)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                  <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  Booking Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                  {/* Personal Information */}
                  <div className="space-y-3 sm:space-y-4">
                    <h3 className="text-base sm:text-lg font-semibold text-foreground">Personal Information</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="userName" className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          Full Name *
                        </Label>
                        <Input
                          id="userName"
                          value={formData.userName}
                          onChange={(e) => handleInputChange("userName", e.target.value)}
                          placeholder="Enter your full name"
                          className={errors.userName ? "border-destructive" : ""}
                        />
                        {errors.userName && <p className="text-sm text-destructive">{errors.userName}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone" className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          Phone Number *
                        </Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          placeholder="+91 98765 43210"
                          className={errors.phone ? "border-destructive" : ""}
                        />
                        {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="your.email@example.com"
                        className={errors.email ? "border-destructive" : ""}
                      />
                      {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Appointment Details */}
                  <div className="space-y-3 sm:space-y-4">
                    <h3 className="text-base sm:text-lg font-semibold text-foreground">Appointment Details</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="date" className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 sm:h-5 sm:w-5" />
                          Preferred Date *
                        </Label>
                        <Input
                          id="date"
                          type="date"
                          value={formData.date}
                          onChange={(e) => handleInputChange("date", e.target.value)}
                          min={today}
                          className={errors.date ? "border-destructive" : ""}
                        />
                        {errors.date && <p className="text-sm text-destructive">{errors.date}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="time" className="flex items-center gap-2">
                          <Clock className="h-4 w-4 sm:h-5 sm:w-5" />
                          Preferred Time *
                        </Label>
                        <Input
                          id="time"
                          type="time"
                          value={formData.time}
                          onChange={(e) => handleInputChange("time", e.target.value)}
                          className={errors.time ? "border-destructive" : ""}
                        />
                        {errors.time && <p className="text-sm text-destructive">{errors.time}</p>}
                      </div>
                    </div>

                    {/* Service Summary */}
                    <div className="bg-muted/30 rounded-lg p-3 sm:p-4 space-y-2">
                      <h4 className="font-medium text-foreground text-sm sm:text-base">Service Summary</h4>
                      <div className="text-xs sm:text-sm text-muted-foreground space-y-1">
                        <p>Artist: {artist.name}</p>
                        <p>Service: {subcategory.name}</p>
                        <p>Category: {category.name}</p>
                        <p>Duration: Approximately 2-3 hours</p>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 sm:pt-6">
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1 bg-transparent text-sm sm:text-base"
                      asChild
                    >
                      <Link href="/artists">Cancel</Link>
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground text-sm sm:text-base"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Processing..." : `Confirm Booking - ${formatPrice(artist.price)}`}
                    </Button>
                  </div>

                  <p className="text-xs text-muted-foreground text-center">
                    By confirming this booking, you agree to our terms of service and cancellation policy.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
