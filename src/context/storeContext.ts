import { createContext } from 'react'
import type {
  DemoStoreData,
  FulfillmentMethod,
  MenuItem,
  OrderStatus,
  ReservationStatus,
} from '../types/menu'

export interface CheckoutDetails {
  customerName: string
  phone: string
  fulfillment: FulfillmentMethod
  deliveryAddress: string
}

export interface ReservationDetails {
  name: string
  phone: string
  email: string
  date: string
  time: string
  guests: number
  note: string
}

export interface DemoStoreValue extends DemoStoreData {
  cartCount: number
  cartSubtotal: number
  storageError: string | null
  addToCart: (item: MenuItem) => boolean
  updateCartQuantity: (itemId: string, quantity: number) => void
  removeCartItem: (itemId: string) => void
  clearCart: () => void
  createDemoOrder: (details: CheckoutDetails) => string
  createDemoReservation: (details: ReservationDetails) => string
  saveMenuItem: (item: MenuItem) => boolean
  deleteMenuItem: (itemId: string) => void
  updateOrderStatus: (orderId: string, status: OrderStatus) => void
  updateReservationStatus: (reservationId: string, status: ReservationStatus) => void
}

export const DemoStoreContext = createContext<DemoStoreValue | null>(null)
