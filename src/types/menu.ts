export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  dietaryType: 'Veg' | 'Non-veg'
  imageUrl: string
  imageAlt: string
}

export interface CartLine {
  item: MenuItem
  quantity: number
}

export type OrderStatus =
  | 'Received'
  | 'Preparing'
  | 'Ready'
  | 'Completed'
  | 'Cancelled'

export type FulfillmentMethod = 'Dine-in' | 'Pickup' | 'Delivery'

export interface DemoOrder {
  id: string
  createdAt: string
  customerName: string
  phone: string
  fulfillment: FulfillmentMethod
  deliveryAddress: string
  items: CartLine[]
  subtotal: number
  status: OrderStatus
  isDemo: true
}

export type ReservationStatus = 'Requested' | 'Confirmed' | 'Seated' | 'Cancelled'

export interface DemoReservation {
  id: string
  createdAt: string
  name: string
  phone: string
  email: string
  date: string
  time: string
  guests: number
  note: string
  status: ReservationStatus
  isDemo: true
}

export interface DemoStoreData {
  menuItems: MenuItem[]
  cartItems: CartLine[]
  orders: DemoOrder[]
  reservations: DemoReservation[]
}
