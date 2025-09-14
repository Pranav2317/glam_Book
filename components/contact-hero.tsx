import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function ContactHero() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-amber-200/30 to-orange-200/30 rounded-full animate-float blur-xl" />
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-r from-orange-200/30 to-amber-200/30 rounded-full animate-float-delayed blur-xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
            Get in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">Touch</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto">
            Have questions about our services? Want to join our network of artists? We're here to help you every step of
            the way.
          </p>
        </div>

        {/* Quick Contact Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {[
            {
              icon: Phone,
              title: "Call Us",
              info: "+91 98765 43210",
              subInfo: "Mon-Sat 9AM-8PM",
            },
            {
              icon: Mail,
              title: "Email Us",
              info: "hello@glambook.in",
              subInfo: "24/7 Support",
            },
            {
              icon: MapPin,
              title: "Visit Us",
              info: "Mumbai, Delhi, Bangalore",
              subInfo: "Multiple Locations",
            },
            {
              icon: Clock,
              title: "Business Hours",
              info: "9:00 AM - 8:00 PM",
              subInfo: "Monday to Saturday",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-border"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-amber-600 font-medium mb-1">{item.info}</p>
              <p className="text-sm text-muted-foreground">{item.subInfo}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
