export interface BookingFormData {
  userName: string
  email: string
  phone: string
  date: string
  time: string
  artistId: string
  categoryId: string
  subcategoryId: string
}

export interface BookingConfirmation {
  bookingId: string
  artistName: string
  categoryName: string
  subcategoryName: string
  date: string
  time: string
  userName: string
  email: string
  phone: string
  price: number
}
