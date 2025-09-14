"use client"

import { Suspense } from "react"
import { BookingForm } from "@/components/booking-form"
import { Footer } from "@/components/footer"

export default function BookingPage() {
  return (
    <main className="min-h-screen bg-background">
      <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
        <BookingForm />
      </Suspense>
      <Footer />
    </main>
  )
}
