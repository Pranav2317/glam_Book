import { Sparkles, Users, Award, Heart, Palette, Crown, Zap } from "lucide-react"

export function AboutContent() {
  const features = [
    {
      icon: Sparkles,
      title: "Premium Quality",
      description:
        "We partner only with certified and experienced makeup artists who maintain the highest standards of professionalism and artistry.",
    },
    {
      icon: Users,
      title: "Diverse Community",
      description:
        "Our platform celebrates diversity, featuring artists who specialize in all skin tones, types, and cultural beauty traditions.",
    },
    {
      icon: Award,
      title: "Trusted Excellence",
      description:
        "Every artist on our platform is vetted, reviewed, and committed to delivering exceptional results for your special moments.",
    },
    {
      icon: Heart,
      title: "Passion Driven",
      description:
        "We believe makeup is an art form that enhances natural beauty and boosts confidence, creating unforgettable experiences.",
    },
  ]

  const journey = [
    {
      year: "2020",
      title: "The Vision",
      description: "Founded with a mission to connect beauty enthusiasts with professional artists",
      icon: Palette,
    },
    {
      year: "2021",
      title: "Growing Network",
      description: "Expanded to 50+ verified artists across major Indian cities",
      icon: Users,
    },
    {
      year: "2022",
      title: "Innovation",
      description: "Launched advanced booking system and artist portfolio features",
      icon: Zap,
    },
    {
      year: "2024",
      title: "Excellence",
      description: "Now serving 10,000+ satisfied clients with 500+ expert artists",
      icon: Crown,
    },
  ]

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-amber-50/30">
      <div className="max-w-7xl mx-auto">
        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <div className="space-y-6">
            <div className="space-y-4">
              <span className="inline-block px-6 py-3 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-700 text-lg font-medium rounded-full border border-amber-200">
                Our Story
              </span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight">
                Transforming Beauty,{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
                  One Brush Stroke
                </span>{" "}
                at a Time
              </h2>
            </div>
            <div className="space-y-6 text-muted-foreground text-lg sm:text-xl leading-relaxed">
              <p>
                Founded with a vision to democratize access to professional makeup artistry, GlamBook bridges the gap
                between talented artists and clients seeking exceptional beauty services. We understand that every
                occasion deserves the perfect look, whether it's your wedding day, a corporate event, or a special
                celebration.
              </p>
              <p>
                Our platform empowers makeup artists to showcase their skills, build their clientele, and grow their
                businesses while providing clients with convenient access to verified professionals in their area. We're
                not just a booking platform – we're a community that celebrates the artistry and creativity of the
                beauty industry.
              </p>
              <p>
                From bridal elegance to avant-garde editorial looks, our diverse network of artists brings expertise
                across all makeup categories, ensuring that every client finds their perfect match for any occasion.
              </p>
            </div>

            <div className="pt-4">
              <button className="px-10 py-5 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold text-lg rounded-full hover:from-amber-600 hover:to-orange-600 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                Join Our Community
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-amber-100 to-orange-100 p-8">
                <div className="w-full h-full bg-white rounded-2xl shadow-xl flex items-center justify-center">
                  <div className="text-center space-y-3">
                    <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mx-auto flex items-center justify-center">
                      <Users className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">500+</h3>
                    <p className="text-muted-foreground text-base">Verified Artists</p>
                  </div>
                </div>
              </div>

              <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-orange-100 to-amber-100 p-8">
                <div className="w-full h-full bg-white rounded-2xl shadow-xl flex items-center justify-center">
                  <div className="text-center space-y-3">
                    <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full mx-auto flex items-center justify-center">
                      <Heart className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">10K+</h3>
                    <p className="text-muted-foreground text-base">Happy Clients</p>
                  </div>
                </div>
              </div>

              <div className="col-span-2 rounded-3xl overflow-hidden bg-gradient-to-r from-amber-100 via-orange-100 to-amber-100 p-8">
                <div className="w-full h-full bg-white rounded-2xl shadow-xl flex items-center justify-center py-10">
                  <div className="text-center space-y-3">
                    <div className="w-20 h-20 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mx-auto flex items-center justify-center">
                      <Award className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-foreground">4.9/5</h3>
                    <p className="text-muted-foreground text-lg">Average Rating</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full animate-float opacity-20" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full animate-float-delayed opacity-20" />
          </div>
        </div>

        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">Our Journey</h3>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto">
              From a simple idea to India's leading makeup artist booking platform
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {journey.map((item, index) => (
              <div key={index} className="relative group h-full">
                <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 border border-border h-full flex flex-col">
                  <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-amber-600 mb-3 flex-shrink-0">{item.year}</div>
                  <h4 className="text-xl font-semibold text-foreground mb-3 flex-shrink-0">{item.title}</h4>
                  <p className="text-muted-foreground text-base leading-relaxed flex-grow">{item.description}</p>
                </div>
                {index < journey.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-amber-300 to-orange-300 transform -translate-y-1/2" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Features Grid */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">Why Choose GlamBook?</h3>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto">
              We're committed to providing the best experience for both artists and clients
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-8 lg:p-10 bg-white rounded-3xl border border-border hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50/50 to-orange-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground text-base leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
