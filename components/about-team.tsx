import { Star, MapPin, Award } from "lucide-react"

export function AboutTeam() {
  const teamMembers = [
    {
      name: "Ishita Malhotra",
      role: "Founder & Lead Artist",
      location: "Mumbai",
      rating: 4.9,
      speciality: "Bridal & Traditional",
      image: "/professional-makeup-artist-woman.jpg",
    },
    {
      name: "Meghna Khanna",
      role: "Creative Director",
      location: "Delhi",
      rating: 4.8,
      speciality: "Fashion & Editorial",
      image: "/professional-makeup-artist-woman.jpg",
    },
    {
      name: "Priyanka Rao",
      role: "Training Head",
      location: "Bangalore",
      rating: 4.9,
      speciality: "HD & Party Makeup",
      image: "/professional-makeup-artist-woman.jpg",
    },
  ]

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">Meet Our Leadership Team</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Passionate professionals who are dedicated to elevating the beauty industry and empowering artists
            nationwide.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {teamMembers.map((member, index) => (
            <div key={index} className="group text-center">
              <div className="relative mb-6">
                <div className="w-48 h-48 mx-auto rounded-full overflow-hidden bg-gradient-to-br from-amber-100 to-orange-100 p-2">
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                  <div className="bg-white rounded-full px-4 py-2 shadow-lg border border-border flex items-center space-x-2">
                    <Star className="w-4 h-4 text-amber-500 fill-current" />
                    <span className="text-sm font-semibold text-foreground">{member.rating}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold text-foreground">{member.name}</h3>
                <p className="text-amber-600 font-medium">{member.role}</p>

                <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{member.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Award className="w-4 h-4" />
                    <span>{member.speciality}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
