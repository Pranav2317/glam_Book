export interface Category {
  id: string
  name: string
  description: string
  subcategories: Subcategory[]
  image: string
}

export interface Subcategory {
  id: string
  name: string
  description: string
}

export interface Artist {
  id: string
  name: string
  image: string
  rating: number
  price: number
  categoryId: string
  subcategoryId: string
  bio: string
  experience: string
}

export interface Booking {
  id: string
  artistId: string
  userName: string
  email: string
  phone: string
  date: string
  time: string
  categoryId: string
  subcategoryId: string
  status: "pending" | "confirmed" | "completed"
  createdAt: string
}

export const categories: Category[] = [
  {
    id: "bridal",
    name: "Bridal Makeup",
    description: "Perfect looks for your special day",
    image: "/elegant-bridal-makeup-with-flowers.jpg",
    subcategories: [
      {
        id: "traditional-bridal",
        name: "Traditional Bridal",
        description: "Classic bridal looks with traditional elements",
      },
      {
        id: "contemporary-bridal",
        name: "Contemporary Bridal",
        description: "Modern bridal makeup with current trends",
      },
      {
        id: "destination-wedding",
        name: "Destination Wedding Looks",
        description: "Perfect for outdoor and destination weddings",
      },
    ],
  },
  {
    id: "party-glam",
    name: "Party & Glam Makeup",
    description: "Glamorous looks for special occasions",
    image: "/glamorous-party-makeup-with-sparkles.jpg",
    subcategories: [
      { id: "cocktail-party", name: "Cocktail Party", description: "Sophisticated looks for cocktail events" },
      { id: "red-carpet-glam", name: "Red Carpet Glam", description: "High-glamour makeup for special events" },
      { id: "evening-party", name: "Evening Party Looks", description: "Perfect for evening celebrations" },
    ],
  },
  {
    id: "casual-everyday",
    name: "Casual / Everyday Makeup",
    description: "Natural and effortless daily looks",
    image: "/natural-everyday-makeup-look.jpg",
    subcategories: [
      { id: "office-look", name: "Office Look", description: "Professional makeup for workplace" },
      { id: "minimal-natural", name: "Minimal/Natural", description: "Subtle enhancement of natural beauty" },
      { id: "day-out-brunch", name: "Day Out/Brunch", description: "Fresh looks for casual outings" },
    ],
  },
  {
    id: "fashion-editorial",
    name: "Fashion & Editorial Makeup",
    description: "Creative and artistic makeup styles",
    image: "/artistic-fashion-editorial-makeup.jpg",
    subcategories: [
      { id: "runway", name: "Runway", description: "Bold makeup for fashion shows" },
      { id: "photoshoot", name: "Photoshoot Makeup", description: "Camera-ready makeup for photography" },
      { id: "creative-high-fashion", name: "Creative/High Fashion", description: "Avant-garde and artistic looks" },
    ],
  },
  {
    id: "festive-cultural",
    name: "Festive / Cultural Makeup",
    description: "Traditional and cultural celebration looks",
    image: "/festive-cultural-makeup-with-traditional-elements.jpg",
    subcategories: [
      {
        id: "diwali-eid-christmas",
        name: "Diwali/Eid/Christmas Looks",
        description: "Festive makeup for major celebrations",
      },
      { id: "navratri-garba", name: "Navratri/Garba", description: "Vibrant looks for traditional dance festivals" },
      { id: "regional-styles", name: "Regional Styles", description: "Traditional makeup from different regions" },
    ],
  },
  {
    id: "specialty",
    name: "Specialty Makeup",
    description: "Professional and specialized techniques",
    image: "/professional-hd-makeup-application.jpg",
    subcategories: [
      {
        id: "hd-camera-ready",
        name: "HD/Camera Ready",
        description: "High-definition makeup for photography and video",
      },
      { id: "airbrush", name: "Airbrush Makeup", description: "Flawless finish with airbrush technique" },
      { id: "theatrical-stage", name: "Theatrical/Stage", description: "Dramatic makeup for performances" },
    ],
  },
]

export const artists: Artist[] = [
  // Bridal Makeup Artists
  {
    id: "artist-1",
    name: "Ishita Malhotra",
    image: "/professional-makeup-artist-woman.jpg",
    rating: 4.9,
    price: 15000,
    categoryId: "bridal",
    subcategoryId: "traditional-bridal",
    bio: "Specializing in traditional bridal looks with 8+ years of experience",
    experience: "8 years",
  },
  {
    id: "artist-2",
    name: "Divya Nair",
    image: "/professional-makeup-artist-woman.jpg",
    rating: 4.8,
    price: 18000,
    categoryId: "bridal",
    subcategoryId: "contemporary-bridal",
    bio: "Contemporary bridal makeup expert with modern techniques",
    experience: "6 years",
  },
  {
    id: "artist-3",
    name: "Simran Kaur",
    image: "/professional-makeup-artist-woman.jpg",
    rating: 4.7,
    price: 20000,
    categoryId: "bridal",
    subcategoryId: "destination-wedding",
    bio: "Destination wedding specialist with waterproof techniques",
    experience: "10 years",
  },
  // Party & Glam Artists
  {
    id: "artist-4",
    name: "Natasha Oberoi",
    image: "/professional-makeup-artist-woman.jpg",
    rating: 4.6,
    price: 8000,
    categoryId: "party-glam",
    subcategoryId: "cocktail-party",
    bio: "Glamour makeup specialist for parties and events",
    experience: "5 years",
  },
  {
    id: "artist-5",
    name: "Rhea Chopra",
    image: "/professional-makeup-artist-woman.jpg",
    rating: 4.9,
    price: 12000,
    categoryId: "party-glam",
    subcategoryId: "red-carpet-glam",
    bio: "Red carpet and high-glamour makeup expert",
    experience: "7 years",
  },
  // Casual/Everyday Artists
  {
    id: "artist-6",
    name: "Aditi Bhatt",
    image: "/professional-makeup-artist-woman.jpg",
    rating: 4.5,
    price: 3000,
    categoryId: "casual-everyday",
    subcategoryId: "office-look",
    bio: "Natural and professional makeup for everyday wear",
    experience: "4 years",
  },
  {
    id: "artist-7",
    name: "Tanvi Iyer",
    image: "/professional-makeup-artist-woman.jpg",
    rating: 4.4,
    price: 2500,
    categoryId: "casual-everyday",
    subcategoryId: "minimal-natural",
    bio: "Minimal makeup specialist focusing on natural beauty",
    experience: "3 years",
  },
  // Fashion & Editorial Artists
  {
    id: "artist-8",
    name: "Karan Sethi",
    image: "/professional-makeup-artist-man.jpg",
    rating: 4.8,
    price: 25000,
    categoryId: "fashion-editorial",
    subcategoryId: "runway",
    bio: "Fashion week and runway makeup specialist",
    experience: "12 years",
  },
  {
    id: "artist-9",
    name: "Shreya Bansal",
    image: "/professional-makeup-artist-woman.jpg",
    rating: 4.7,
    price: 15000,
    categoryId: "fashion-editorial",
    subcategoryId: "photoshoot",
    bio: "Editorial and photoshoot makeup expert",
    experience: "9 years",
  },
  // Specialty Artists
  {
    id: "artist-10",
    name: "Vikram Sood",
    image: "/professional-makeup-artist-man.jpg",
    rating: 4.9,
    price: 22000,
    categoryId: "specialty",
    subcategoryId: "hd-camera-ready",
    bio: "HD and camera-ready makeup specialist for media",
    experience: "11 years",
  },
]

export const getArtistsByCategory = (categoryId: string, subcategoryId?: string): Artist[] => {
  return artists.filter((artist) => {
    if (subcategoryId) {
      return artist.categoryId === categoryId && artist.subcategoryId === subcategoryId
    }
    return artist.categoryId === categoryId
  })
}

export const getArtistById = (id: string): Artist | undefined => {
  return artists.find((artist) => artist.id === id)
}

export const getCategoryById = (id: string): Category | undefined => {
  return categories.find((category) => category.id === id)
}

export const getSubcategoryById = (categoryId: string, subcategoryId: string): Subcategory | undefined => {
  const category = getCategoryById(categoryId)
  return category?.subcategories.find((sub) => sub.id === subcategoryId)
}
