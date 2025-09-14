"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { artists, getArtistsByCategory, getCategoryById, getSubcategoryById } from "@/lib/mock-data"
import type { Artist } from "@/lib/mock-data"
import Link from "next/link"
import { ArrowLeft, Star, Search, Filter, MapPin, Clock, Sparkles, Award, Heart } from "lucide-react"

export function ArtistListing() {
  const searchParams = useSearchParams()
  const categoryId = searchParams.get("category")
  const subcategoryId = searchParams.get("subcategory")

  const [filteredArtists, setFilteredArtists] = useState<Artist[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("rating")
  const [priceRange, setPriceRange] = useState("all")

  const category = categoryId ? getCategoryById(categoryId) : null
  const subcategory = categoryId && subcategoryId ? getSubcategoryById(categoryId, subcategoryId) : null

  useEffect(() => {
    let artistList: Artist[] = []

    if (categoryId) {
      artistList = getArtistsByCategory(categoryId, subcategoryId || undefined)
    } else {
      artistList = artists
    }

    // Apply search filter
    if (searchTerm) {
      artistList = artistList.filter(
        (artist) =>
          artist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          artist.bio.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Apply price filter
    if (priceRange !== "all") {
      const [min, max] = priceRange.split("-").map(Number)
      artistList = artistList.filter((artist) => {
        if (max) {
          return artist.price >= min && artist.price <= max
        }
        return artist.price >= min
      })
    }

    // Apply sorting
    artistList.sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "experience":
          return Number.parseInt(b.experience) - Number.parseInt(a.experience)
        default:
          return 0
      }
    })

    setFilteredArtists(artistList)
  }, [categoryId, subcategoryId, searchTerm, sortBy, priceRange])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-amber-50/30">
      <div className="bg-gradient-to-r from-amber-50 via-white to-orange-50 border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
          <div className="flex items-center gap-4 mb-8">
            <Button variant="ghost" size="sm" asChild className="hover:bg-amber-100">
              <Link href="/" className="flex items-center gap-2 text-amber-700 hover:text-amber-800">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <Sparkles className="h-8 w-8 text-amber-600" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full animate-pulse"></div>
              </div>
              {category && (
                <Badge className="bg-amber-100 text-amber-800 border-amber-300 text-sm font-medium">
                  {category.name}
                </Badge>
              )}
              {subcategory && (
                <Badge variant="outline" className="border-orange-300 text-orange-700">
                  {subcategory.name}
                </Badge>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-balance">
              <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-600 bg-clip-text text-transparent">
                {subcategory ? subcategory.name : category ? category.name : "All Artists"}
              </span>
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground text-pretty max-w-3xl leading-relaxed">
              {subcategory
                ? subcategory.description
                : category
                  ? category.description
                  : "Discover talented makeup artists for all your beauty needs"}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3 sm:gap-4 lg:gap-6 pt-4 text-xs sm:text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-amber-600" />
                <span>{filteredArtists.length} Professional Artists</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-amber-600 fill-current" />
                <span>Verified & Rated</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-pink-500 fill-current" />
                <span>Trusted by 1000+ Clients</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-effect border-b border-amber-100/50 sticky top-20 sm:top-24 lg:top-28 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Search */}
            <div className="relative w-full lg:flex-1 lg:max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-amber-600" />
              <Input
                placeholder="Search artists by name or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white/80 backdrop-blur-sm border-amber-200 focus:border-amber-400 focus:ring-amber-400/20 text-sm sm:text-base"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-[160px] lg:w-[180px] bg-white/80 backdrop-blur-sm border-amber-200 text-sm">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="experience">Most Experienced</SelectItem>
                </SelectContent>
              </Select>

              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="w-full sm:w-[160px] lg:w-[180px] bg-white/80 backdrop-blur-sm border-amber-200 text-sm">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="0-5000">Under ₹5,000</SelectItem>
                  <SelectItem value="5000-15000">₹5,000 - ₹15,000</SelectItem>
                  <SelectItem value="15000-25000">₹15,000 - ₹25,000</SelectItem>
                  <SelectItem value="25000">Above ₹25,000</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div className="text-xs sm:text-sm text-muted-foreground">
              Showing <span className="font-semibold text-amber-700">{filteredArtists.length}</span> artist
              {filteredArtists.length !== 1 ? "s" : ""}
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Live availability</span>
            </div>
          </div>
        </div>
      </div>

      {/* Artists Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        {filteredArtists.length === 0 ? (
          <div className="text-center py-16">
            <div className="relative mb-6">
              <Filter className="h-16 w-16 text-amber-300 mx-auto" />
              <Sparkles className="h-6 w-6 text-amber-500 absolute -top-2 -right-2 animate-pulse" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">No artists found</h3>
            <p className="text-muted-foreground text-lg mb-6">Try adjusting your search or filter criteria.</p>
            <Button
              asChild
              variant="outline"
              className="border-amber-300 text-amber-700 hover:bg-amber-50 bg-transparent"
            >
              <Link href="/">Browse All Categories</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {filteredArtists.map((artist, index) => (
              <Card
                key={artist.id}
                className="group cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/10 hover:-translate-y-3 border-amber-200 bg-white/80 backdrop-blur-sm overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-0">
                  <div className="relative h-56 sm:h-64 lg:h-72 overflow-hidden">
                    <img
                      src={artist.image || "/placeholder.svg"}
                      alt={artist.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Rating Badge */}
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-white/90 text-gray-900 border-0 shadow-lg">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400 mr-1" />
                        {artist.rating}
                      </Badge>
                    </div>

                    {artist.rating >= 4.8 && (
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 shadow-lg">
                          <Award className="h-3 w-3 mr-1" />
                          Premium
                        </Badge>
                      </div>
                    )}

                    {/* Hover overlay with quick actions */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <Button
                        asChild
                        className="bg-white/90 text-gray-900 hover:bg-white transform scale-90 group-hover:scale-100 transition-transform duration-300"
                      >
                        <Link
                          href={`/booking?artist=${artist.id}&category=${artist.categoryId}&subcategory=${artist.subcategoryId}`}
                        >
                          Quick Book
                        </Link>
                      </Button>
                    </div>
                  </div>

                  <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 group-hover:text-amber-700 transition-colors">
                        {artist.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground text-pretty leading-relaxed">
                        {artist.bio}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4 text-amber-600" />
                        <span>{artist.experience} exp.</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4 text-amber-600" />
                        <span>Mumbai</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-amber-100">
                      <div>
                        <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                          {formatPrice(artist.price)}
                        </span>
                        <span className="text-xs sm:text-sm text-muted-foreground ml-1">per session</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-green-600">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span>Available</span>
                      </div>
                    </div>

                    <Button
                      asChild
                      className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
                    >
                      <Link
                        href={`/booking?artist=${artist.id}&category=${artist.categoryId}&subcategory=${artist.subcategoryId}`}
                        className="flex items-center justify-center gap-2"
                      >
                        <Sparkles className="h-4 w-4" />
                        Book Now
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
