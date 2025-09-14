import Link from "next/link"
import { Sparkles, Star, Heart } from "lucide-react"

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#1f2937" }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.5)), linear-gradient(rgba(251, 191, 36, 0.1), rgba(245, 101, 101, 0.1)), url('/elegant-bridal-makeup-with-flowers.jpg')`,
        }}
      />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 animate-float">
          <Sparkles className="h-8 w-8 text-amber-200/80" />
        </div>
        <div className="absolute top-40 right-20 animate-float-delayed">
          <Star className="h-6 w-6 text-pink-200/80" />
        </div>
        <div className="absolute bottom-40 left-20 animate-float-slow">
          <Heart className="h-7 w-7 text-rose-200/80" />
        </div>
        <div className="absolute top-60 right-10 animate-float">
          <Sparkles className="h-5 w-5 text-amber-100/80" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="mb-8 lg:mb-12">
          <div
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 mb-4 sm:mb-6 border border-white/30 text-xs sm:text-sm"
            style={{ backgroundColor: "rgba(0, 0, 0, 0.4)" }}
          >
            <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-amber-200" />
            <span className="text-white font-medium">Professional Makeup Artists</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 text-balance leading-tight">
            <span className="text-white drop-shadow-lg">Elevate Your Beauty</span>
            <br />
            <span className="text-amber-200 drop-shadow-lg">Experience</span>
          </h1>
        </div>

        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white mb-6 sm:mb-8 lg:mb-10 max-w-3xl mx-auto text-pretty leading-relaxed drop-shadow-md px-4 sm:px-0">
          Discover professional makeup artists for every occasion. From bridal elegance to everyday glamour, find your
          perfect look with our curated network of talented artists.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12 lg:mb-16">
          <Link
            href="#categories"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold text-white rounded-full shadow-2xl hover:opacity-90 transition-all duration-300 transform hover:scale-105 no-underline"
            style={{
              backgroundColor: "#d97706",
              backgroundImage: "linear-gradient(to right, #d97706, #f97316)",
            }}
          >
            <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
            Explore Categories
          </Link>
          <Link
            href="/artists"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold text-white border-2 border-white rounded-full transition-all duration-300 transform hover:scale-105 hover:bg-white hover:text-gray-900 no-underline"
            style={{ backgroundColor: "rgba(0, 0, 0, 0.3)" }}
          >
            Find Artists
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-3 sm:gap-4 px-4 sm:px-0">
          <div
            className="flex items-center gap-2 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 border border-white/20 text-xs sm:text-sm"
            style={{ backgroundColor: "rgba(0, 0, 0, 0.4)" }}
          >
            <Star className="h-3 w-3 sm:h-4 sm:w-4 text-amber-300 fill-current" />
            <span className="text-white font-medium">500+ Professional Artists</span>
          </div>
          <div
            className="flex items-center gap-2 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 border border-white/20 text-xs sm:text-sm"
            style={{ backgroundColor: "rgba(0, 0, 0, 0.4)" }}
          >
            <Heart className="h-3 w-3 sm:h-4 sm:w-4 text-pink-300 fill-current" />
            <span className="text-white font-medium">10,000+ Happy Clients</span>
          </div>
          <div
            className="flex items-center gap-2 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 border border-white/20 text-xs sm:text-sm"
            style={{ backgroundColor: "rgba(0, 0, 0, 0.4)" }}
          >
            <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-amber-300" />
            <span className="text-white font-medium">Premium Quality Service</span>
          </div>
        </div>
      </div>

      {/* Enhanced Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background via-background/50 to-transparent" />

      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,191,36,0.3),transparent_50%)] animate-pulse"></div>
      </div>
    </section>
  )
}
