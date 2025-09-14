export function ContactMap() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Find Us Across India</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're expanding rapidly to serve you better. Currently available in major cities with more locations coming
            soon.
          </p>
        </div>

        {/* Map Placeholder */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-amber-100 to-orange-100 h-96 flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mx-auto flex items-center justify-center">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-foreground">Interactive Map Coming Soon</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              We're working on an interactive map to help you find the nearest artists and our office locations.
            </p>
            <div className="flex flex-wrap justify-center gap-2 mt-6">
              {["Mumbai", "Delhi", "Bangalore", "Chennai", "Hyderabad", "Pune"].map((city) => (
                <span
                  key={city}
                  className="px-4 py-2 bg-white rounded-full text-sm font-medium text-foreground shadow-md"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
