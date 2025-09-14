"use client"

import type React from "react"

import { useState } from "react"
import { Send, User, Mail, MessageSquare, Briefcase, Sparkles, CheckCircle } from "lucide-react"

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    type: "general",
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: "", email: "", subject: "", message: "", type: "general" })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  if (isSubmitted) {
    return (
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-2xl mx-auto lg:mx-0 lg:max-w-none lg:pr-8">
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Message Sent Successfully!</h3>
            <p className="text-muted-foreground text-lg">
              Thank you for reaching out. We'll get back to you within 24 hours.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-amber-50/30 to-orange-50/30 relative overflow-hidden">
      <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-amber-200/20 to-orange-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-r from-orange-200/20 to-amber-200/20 rounded-full blur-2xl" />

      <div className="max-w-2xl mx-auto lg:mx-0 lg:max-w-none lg:pr-8 relative z-10">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="px-4 py-2 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-700 text-sm font-medium rounded-full border border-amber-200">
              Let's Connect
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
            Send Us a{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">Message</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Fill out the form below and we'll respond to your inquiry as soon as possible. We're here to help make your
            beauty dreams come true.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Contact Type */}
          <div className="group">
            <label className="block text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-amber-600" />
              I'm interested in:
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full px-4 py-4 rounded-2xl border-2 border-border bg-white focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 transition-all duration-300 text-foreground font-medium shadow-sm hover:shadow-md"
            >
              <option value="general">💬 General Inquiry</option>
              <option value="booking">💄 Booking Services</option>
              <option value="artist">🎨 Becoming an Artist</option>
              <option value="partnership">🤝 Business Partnership</option>
              <option value="support">🛠️ Technical Support</option>
            </select>
          </div>

          {/* Name and Email */}
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="relative group">
              <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-amber-600 transition-colors duration-200" />
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-border bg-white focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 transition-all duration-300 placeholder:text-muted-foreground shadow-sm hover:shadow-md"
              />
            </div>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-amber-600 transition-colors duration-200" />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-border bg-white focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 transition-all duration-300 placeholder:text-muted-foreground shadow-sm hover:shadow-md"
              />
            </div>
          </div>

          {/* Subject */}
          <div className="relative group">
            <Briefcase className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-amber-600 transition-colors duration-200" />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-border bg-white focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 transition-all duration-300 placeholder:text-muted-foreground shadow-sm hover:shadow-md"
            />
          </div>

          {/* Message */}
          <div className="relative group">
            <MessageSquare className="absolute left-4 top-5 w-5 h-5 text-muted-foreground group-focus-within:text-amber-600 transition-colors duration-200" />
            <textarea
              name="message"
              placeholder="Tell us about your requirements, preferred dates, or any questions you have..."
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-border bg-white focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 transition-all duration-300 resize-none placeholder:text-muted-foreground shadow-sm hover:shadow-md"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold py-5 px-8 rounded-2xl hover:from-amber-600 hover:to-orange-600 transition-all duration-300 flex items-center justify-center space-x-3 group shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
          >
            <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            <span className="text-lg">Send Message</span>
          </button>

          <div className="flex items-center justify-center gap-6 pt-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>24hr Response</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>Secure & Private</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>No Spam</span>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
