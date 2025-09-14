export function AboutStats() {
  const stats = [
    { number: "10,000+", label: "Happy Clients", description: "Satisfied customers across all events" },
    { number: "500+", label: "Expert Artists", description: "Verified professionals nationwide" },
    { number: "50+", label: "Cities Covered", description: "Growing presence across India" },
    { number: "98%", label: "Success Rate", description: "Client satisfaction guarantee" },
  ]

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-r from-amber-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">Our Impact in Numbers</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            These numbers represent the trust our community has placed in us and the success stories we've helped
            create.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 border border-border">
                <div className="text-5xl sm:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600 mb-4">
                  {stat.number}
                </div>
                <div className="text-2xl font-semibold text-foreground mb-3">{stat.label}</div>
                <div className="text-base text-muted-foreground">{stat.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
