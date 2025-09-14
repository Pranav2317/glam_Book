"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getArtistById, getCategoryById, getSubcategoryById } from "@/lib/mock-data"
import type { BookingConfirmation as BookingConfirmationType } from "@/lib/types"
import Link from "next/link"
import { CheckCircle, Calendar, User, Mail, Phone, Download, Share2, Home, Sparkles } from "lucide-react"

export function BookingConfirmation() {
  const searchParams = useSearchParams()
  const [bookingData, setBookingData] = useState<BookingConfirmationType | null>(null)

  useEffect(() => {
    const bookingId = searchParams.get("bookingId")
    const artistId = searchParams.get("artistId")
    const categoryId = searchParams.get("categoryId")
    const subcategoryId = searchParams.get("subcategoryId")
    const userName = searchParams.get("userName")
    const email = searchParams.get("email")
    const phone = searchParams.get("phone")
    const date = searchParams.get("date")
    const time = searchParams.get("time")

    if (bookingId && artistId && categoryId && subcategoryId && userName && email && phone && date && time) {
      const artist = getArtistById(artistId)
      const category = getCategoryById(categoryId)
      const subcategory = getSubcategoryById(categoryId, subcategoryId)

      if (artist && category && subcategory) {
        setBookingData({
          bookingId,
          artistName: artist.name,
          categoryName: category.name,
          subcategoryName: subcategory.name,
          date,
          time,
          userName,
          email,
          phone,
          price: artist.price,
        })
      }
    }
  }, [searchParams])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(":")
    const date = new Date()
    date.setHours(Number.parseInt(hours), Number.parseInt(minutes))
    return date.toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  const handleShare = async () => {
    if (navigator.share && bookingData) {
      try {
        await navigator.share({
          title: "Makeup Booking Confirmation",
          text: `Booking confirmed with ${bookingData.artistName} for ${bookingData.subcategoryName} on ${formatDate(bookingData.date)}`,
          url: window.location.href,
        })
      } catch (error) {
        console.log("Error sharing:", error)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
    }
  }

  if (!bookingData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Booking Not Found</h2>
          <p className="text-muted-foreground mb-6">The booking confirmation could not be loaded.</p>
          <Button asChild>
            <Link href="/">Go Home</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Success Header */}
      <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <CheckCircle className="h-16 w-16 text-primary" />
              <Sparkles className="h-6 w-6 text-secondary absolute -top-1 -right-1" />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Booking Confirmed Successfully!
          </h1>
          <p className="text-lg text-muted-foreground text-pretty">
            Your makeup session has been booked. We've sent a confirmation email with all the details.
          </p>
        </div>
      </div>

      {/* Booking Details */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Summary */}
          <div className="lg:col-span-2 space-y-6">
            {/* Booking Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Booking Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Booking ID */}
                <div className="bg-muted/30 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Booking ID</p>
                      <p className="text-lg font-mono font-bold text-foreground">{bookingData.bookingId}</p>
                    </div>
                    <Badge className="bg-primary/10 text-primary border-primary/20">Confirmed</Badge>
                  </div>
                </div>

                {/* Service Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Artist</p>
                      <p className="font-semibold text-foreground">{bookingData.artistName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Service</p>
                      <div className="space-y-1">
                        <p className="font-semibold text-foreground">{bookingData.subcategoryName}</p>
                        <Badge variant="secondary" className="text-xs">
                          {bookingData.categoryName}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Date & Time</p>
                      <div className="space-y-1">
                        <p className="font-semibold text-foreground">{formatDate(bookingData.date)}</p>
                        <p className="text-sm text-muted-foreground">{formatTime(bookingData.time)}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Total Amount</p>
                      <p className="text-2xl font-bold text-primary">{formatPrice(bookingData.price)}</p>
                    </div>
                  </div>
                </div>

                {/* Customer Details */}
                <div className="border-t border-border pt-6">
                  <h3 className="font-semibold text-foreground mb-4">Customer Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="flex items-start gap-3">
                      <User className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-1" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-muted-foreground">Name</p>
                        <p className="font-medium text-foreground break-words">{bookingData.userName}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-1" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-muted-foreground">Email</p>
                        <p className="font-medium text-foreground break-all text-sm">{bookingData.email}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-1" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-muted-foreground">Phone</p>
                        <p className="font-medium text-foreground break-words">{bookingData.phone}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Next Steps */}
            <Card>
              <CardHeader>
                <CardTitle>What's Next?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-bold">
                      1
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Confirmation Email</p>
                      <p className="text-sm text-muted-foreground">
                        Check your email for detailed booking information and preparation guidelines.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-bold">
                      2
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Artist Contact</p>
                      <p className="text-sm text-muted-foreground">
                        Your artist will contact you 24 hours before the appointment to confirm details.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-bold">
                      3
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Preparation</p>
                      <p className="text-sm text-muted-foreground">
                        Come with a clean face and any reference images you'd like to share with your artist.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Actions Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-4">
              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    onClick={handleShare}
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Share Booking
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Download className="h-4 w-4 mr-2" />
                    Download Receipt
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="/artists">
                      <Calendar className="h-4 w-4 mr-2" />
                      Book Another Session
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Support */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Need Help?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    If you need to modify or cancel your booking, please contact us at least 24 hours in advance.
                  </p>
                  <div className="space-y-2 text-sm">
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      +91 98765 43210
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      support@glambook.com
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Navigation */}
              <Button variant="outline" className="w-full bg-transparent" asChild>
                <Link href="/">
                  <Home className="h-4 w-4 mr-2" />
                  Back to Home
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
