import { MapPin, Phone, Mail, Clock, Users, Award, Star, Heart } from "lucide-react"

export function ContactInfo() {
  const offices = [
    {
      city: "Mumbai",
      address: "Andheri West, Mumbai 400058",
      phone: "+91 98765 43210",
      email: "mumbai@glambook.in",
    },
    {
      city: "Delhi",
      address: "Connaught Place, New Delhi 110001",
      phone: "+91 98765 43211",
      email: "delhi@glambook.in",
    },
    {
      city: "Bangalore",
      address: "Koramangala, Bangalore 560034",
      phone: "+91 98765 43212",
      email: "bangalore@glambook.in",
    },
  ]

  const faqs = [
    {
      question: "How do I book an artist?",
      answer: "Simply browse our categories, select an artist, and fill out the booking form with your requirements.",
    },
    {
      question: "Can I cancel my booking?",
      answer: "Yes, you can cancel up to 24 hours before your appointment for a full refund.",
    },
    {
      question: "How do I become an artist?",
      answer: "Apply through our contact form or call us. We'll guide you through our verification process.",
    },
  ]

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="max-w-2xl mx-auto lg:mx-0 lg:max-w-none lg:pl-8">
        {/* Why Choose Us */}
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Why Choose GlamBook?</h2>
          <div className="space-y-4">
            {[
              { icon: Users, text: "500+ Verified Professional Artists" },
              { icon: Award, text: "Quality Guaranteed Services" },
              { icon: Star, text: "98% Customer Satisfaction Rate" },
              { icon: Heart, text: "Personalized Beauty Experience" },
            ].map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-4 h-4 text-white" />
                </div>
                <span className="text-foreground font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Office Locations */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center">
            <MapPin className="w-6 h-6 text-amber-500 mr-2" />
            Our Offices
          </h3>
          <div className="space-y-6">
            {offices.map((office, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-border">
                <h4 className="text-lg font-semibold text-foreground mb-3">{office.city}</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-amber-500" />
                    <span>{office.address}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-amber-500" />
                    <span>{office.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-amber-500" />
                    <span>{office.email}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Business Hours */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-foreground mb-4 flex items-center">
            <Clock className="w-6 h-6 text-amber-500 mr-2" />
            Business Hours
          </h3>
          <div className="bg-white rounded-xl p-6 shadow-lg border border-border">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Monday - Friday</span>
                <span className="text-foreground font-medium">9:00 AM - 8:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Saturday</span>
                <span className="text-foreground font-medium">9:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Sunday</span>
                <span className="text-amber-600 font-medium">Closed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick FAQs */}
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-6">Frequently Asked Questions</h3>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-border">
                <h4 className="font-semibold text-foreground mb-2">{faq.question}</h4>
                <p className="text-sm text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
