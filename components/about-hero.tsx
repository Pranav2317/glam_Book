import Image from "next/image"
import { Sparkles, Heart, Star } from "lucide-react"

export function AboutHero() {
  return (
    <section className="relative min-h-[60vh] sm:min-h-[70vh] lg:min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/professional-makeup-artist-woman.jpg"
          alt="Professional makeup artist at work"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80" />
      </div>

      {/* Floating Makeup Icons */}
      <div className="absolute top-20 left-10 animate-float">
        <div className="w-16 h-16 bg-gradient-to-r from-amber-400/20 to-orange-500/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/10">
          <Sparkles className="w-8 h-8 text-amber-400" />
        </div>
      </div>
      <div className="absolute top-32 right-20 animate-float-delayed">
        <div className="w-12 h-12 bg-gradient-to-r from-pink-400/20 to-rose-500/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/10">
          <Heart className="w-6 h-6 text-pink-400" />
        </div>
      </div>
      <div className="absolute bottom-32 left-20 animate-float-slow">
        <div className="w-14 h-14 bg-gradient-to-r from-orange-400/20 to-amber-500/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/10">
          <Star className="w-7 h-7 text-orange-400" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="animate-float">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-full text-amber-300 text-sm font-medium backdrop-blur-sm border border-amber-400/20 mb-4">
              ✨ Transforming Beauty Since 2020
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-8 leading-tight">
            About{" "}
            <span className="relative">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-amber-400">
                GlamBook
              </span>
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-400/20 to-orange-500/20 blur-lg -z-10 rounded-lg" />
            </span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/90 mb-12 leading-relaxed max-w-4xl mx-auto font-light">
            Revolutionizing the beauty industry by connecting talented makeup artists with clients who deserve to look
            and feel their absolute best.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-full hover:from-amber-600 hover:to-orange-600 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
              Our Story
            </button>
            <button className="px-8 py-4 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/20">
              Meet Our Team
            </button>
          </div>
        </div>
      </div>

      <div className="absolute top-10 right-10 w-20 h-20 bg-gradient-to-r from-amber-400/10 to-orange-500/10 rounded-full animate-pulse blur-sm" />
      <div className="absolute bottom-20 right-32 w-16 h-16 bg-gradient-to-r from-orange-400/10 to-amber-500/10 rounded-full animate-bounce blur-sm" />
      <div className="absolute top-1/2 left-5 w-8 h-8 bg-gradient-to-r from-pink-400/20 to-rose-500/20 rounded-full animate-ping" />
    </section>
  )
}
