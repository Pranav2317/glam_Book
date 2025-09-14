"use client"

import { Suspense } from "react"
import { ArtistListing } from "@/components/artist-listing"
import { Footer } from "@/components/footer"

export default function ArtistsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
        <ArtistListing />
      </Suspense>
      <Footer />
    </main>
  )
}
