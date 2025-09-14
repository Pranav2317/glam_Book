"use client"

import { Suspense } from "react"
import { BookingConfirmation } from "@/components/booking-confirmation"
import { Footer } from "@/components/footer"

export default function ConfirmationPage() {
  return (
    <main className="min-h-screen bg-background">
      <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
        <BookingConfirmation />
      </Suspense>
      <Footer />
    </main>
  )
}
