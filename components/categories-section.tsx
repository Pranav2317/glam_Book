"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { categories } from "@/lib/mock-data"
import Link from "next/link"
import { ChevronRight, Sparkles, Star, Users, Award } from "lucide-react"

export function CategoriesSection() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  return (
    <section
      id="categories"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-amber-50/30"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="flex items-center justify-center gap-2 mb-4 sm:mb-6">
            <div className="relative">
              <Sparkles className="h-6 w-6 sm:h-8 sm:w-8 text-amber-600" />
              <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full animate-pulse"></div>
            </div>
            <Badge
              variant="secondary"
              className="text-xs sm:text-sm font-medium bg-amber-100 text-amber-800 border-amber-200"
            >
              Our Premium Services
            </Badge>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-balance">
            <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-600 bg-clip-text text-transparent">
              Makeup Categories
            </span>
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed px-4 sm:px-0">
            Choose from our diverse range of makeup services, each crafted to enhance your natural beauty for any
            occasion or style preference.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 sm:gap-6 lg:gap-8 mt-6 sm:mt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-amber-600" />
              <span>200+ Certified Artists</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-amber-600 fill-current" />
              <span>4.9/5 Average Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-amber-600" />
              <span>Industry Recognized</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
          {categories.map((category, index) => (
            <Card
              key={category.id}
              className="group cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/10 hover:-translate-y-2 border-border bg-card overflow-hidden relative"
              onClick={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <CardContent className="p-0 relative">
                {/* Category Image */}
                <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-amber-300" />
                      <Badge className="bg-black/80 text-white border-black/60 text-xs backdrop-blur-sm">
                        {category.subcategories.length} Styles
                      </Badge>
                    </div>
                    {/* Added stronger dark background for white text */}
                    <div className="bg-black/70 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 text-balance">{category.name}</h3>
                      <p className="text-white text-xs sm:text-sm text-pretty leading-relaxed">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Category Content */}
                <div className="p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-amber-500 fill-current" />
                      <span className="text-sm font-medium text-muted-foreground">Premium Service</span>
                    </div>
                    <ChevronRight
                      className={`h-5 w-5 text-amber-600 transition-all duration-300 ${
                        selectedCategory === category.id ? "rotate-90 text-orange-600" : ""
                      }`}
                    />
                  </div>

                  {selectedCategory === category.id && (
                    <div className="space-y-4 animate-in slide-in-from-top-4 duration-300">
                      {category.subcategories.map((subcategory, subIndex) => (
                        <div
                          key={subcategory.id}
                          className="border-l-3 border-gradient-to-b from-amber-500 to-orange-500 pl-4 py-2 bg-gradient-to-r from-amber-50/50 to-transparent rounded-r-lg transition-all duration-200 hover:from-amber-100/50"
                          style={{ animationDelay: `${subIndex * 50}ms` }}
                        >
                          <Link
                            href={`/artists?category=${category.id}&subcategory=${subcategory.id}`}
                            className="block group/sub"
                          >
                            <div className="flex items-center gap-2 mb-1">
                              <div className="w-2 h-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"></div>
                              <h4 className="font-semibold text-foreground group-hover/sub:text-amber-600 transition-colors">
                                {subcategory.name}
                              </h4>
                            </div>
                            <p className="text-sm text-muted-foreground text-pretty leading-relaxed ml-4">
                              {subcategory.description}
                            </p>
                          </Link>
                        </div>
                      ))}
                      <Button
                        asChild
                        className="w-full mt-6 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                      >
                        <Link href={`/artists?category=${category.id}`}>
                          <Sparkles className="h-4 w-4 mr-2" />
                          View All {category.name} Artists
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6 sm:p-8 border border-amber-200">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
            Ready to Find Your Perfect Artist?
          </h3>
          <p className="text-gray-600 mb-4 sm:mb-6 max-w-2xl mx-auto text-sm sm:text-base">
            Browse through our extensive network of professional makeup artists and book your appointment today.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <Link href="/artists" className="flex items-center gap-2 text-sm sm:text-base">
              <Users className="h-4 w-4 sm:h-5 sm:w-5" />
              Browse All Artists
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
