import { useState, type ReactNode } from 'react'
import type {
  DemoOrder,
  DemoReservation,
  DemoStoreData,
  MenuItem,
  OrderStatus,
  ReservationStatus,
} from '../types/menu'
import {
  DemoStoreContext,
  type CheckoutDetails,
  type ReservationDetails,
} from './storeContext'
import { sampleMenuItems } from '../utils/sampleMenu'

const STORAGE_KEY = 'srikara-restaurant-demo-v1'

const defaultStoreData: DemoStoreData = {
  menuItems: sampleMenuItems,
  cartItems: [],
  orders: [],
  reservations: [],
}

interface LoadedStore {
  data: DemoStoreData
  error: string | null
}

function isDemoStoreData(value: unknown): value is DemoStoreData {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const data = value as Record<string, unknown>
  return (
    Array.isArray(data.menuItems) &&
    Array.isArray(data.cartItems) &&
    Array.isArray(data.orders) &&
    Array.isArray(data.reservations)
  )
}

function loadDemoStore(): LoadedStore {
  try {
    const savedData = window.localStorage.getItem(STORAGE_KEY)

    if (!savedData) {
      return { data: defaultStoreData, error: null }
    }

    const parsedData: unknown = JSON.parse(savedData)

    if (!isDemoStoreData(parsedData)) {
      throw new Error('Saved demo data has an unexpected format.')
    }

    return { data: parsedData, error: null }
  } catch (error) {
    console.error('Unable to load Srikara demo data from localStorage.', error)
    return {
      data: defaultStoreData,
      error:
        'Saved demo data could not be read. This session is using sample defaults and changes will not persist.',
    }
  }
}

function makeId(prefix: string) {
  return `${prefix}-${crypto.randomUUID()}`
}

interface DemoStoreProviderProps {
  children: ReactNode
}

export function DemoStoreProvider({ children }: DemoStoreProviderProps) {
  const [loadedStore] = useState(loadDemoStore)
  const [data, setData] = useState(loadedStore.data)
  const [storageError, setStorageError] = useState(loadedStore.error)

  const commitData = (update: (current: DemoStoreData) => DemoStoreData) => {
    const updatedData = update(data)

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData))
    } catch (error) {
      console.error('Unable to save Srikara demo data to localStorage.', error)
      setStorageError('Demo data could not be saved in this browser. Changes may not persist.')
      return false
    }

    setData(updatedData)
    setStorageError(null)
    return true
  }

  const addToCart = (item: MenuItem) => {
    return commitData((current) => {
      const currentItem = current.menuItems.find((menuItem) => menuItem.id === item.id)

      if (!currentItem) {
        return current
      }

      const existingLine = current.cartItems.find((line) => line.item.id === item.id)
      const cartItems = existingLine
        ? current.cartItems.map((line) =>
            line.item.id === item.id ? { ...line, quantity: line.quantity + 1 } : line,
          )
        : [...current.cartItems, { item: currentItem, quantity: 1 }]

      return { ...current, cartItems }
    })
  }

  const updateCartQuantity = (itemId: string, quantity: number) => {
    commitData((current) => ({
      ...current,
      cartItems:
        quantity <= 0
          ? current.cartItems.filter((line) => line.item.id !== itemId)
          : current.cartItems.map((line) =>
              line.item.id === itemId ? { ...line, quantity } : line,
            ),
    }))
  }

  const removeCartItem = (itemId: string) => {
    commitData((current) => ({
      ...current,
      cartItems: current.cartItems.filter((line) => line.item.id !== itemId),
    }))
  }

  const clearCart = () => {
    commitData((current) => ({ ...current, cartItems: [] }))
  }

  const createDemoOrder = (details: CheckoutDetails) => {
    if (data.cartItems.length === 0) {
      throw new Error('Add at least one sample item before placing a demo order.')
    }

    const order: DemoOrder = {
      ...details,
      id: makeId('DEMO'),
      createdAt: new Date().toISOString(),
      items: data.cartItems,
      subtotal: data.cartItems.reduce(
        (total, line) => total + line.item.price * line.quantity,
        0,
      ),
      status: 'Received',
      isDemo: true,
    }

    const saved = commitData((current) => ({
      ...current,
      orders: [order, ...current.orders],
      cartItems: [],
    }))

    if (!saved) {
      throw new Error('The demo order could not be saved in this browser.')
    }

    return order.id
  }

  const createDemoReservation = (details: ReservationDetails) => {
    const reservation: DemoReservation = {
      ...details,
      id: makeId('RES'),
      createdAt: new Date().toISOString(),
      status: 'Requested',
      isDemo: true,
    }

    const saved = commitData((current) => ({
      ...current,
      reservations: [reservation, ...current.reservations],
    }))

    if (!saved) {
      throw new Error('The demo reservation could not be saved in this browser.')
    }

    return reservation.id
  }

  const saveMenuItem = (item: MenuItem) => {
    return commitData((current) => {
      const exists = current.menuItems.some((menuItem) => menuItem.id === item.id)
      const menuItems = exists
        ? current.menuItems.map((menuItem) => (menuItem.id === item.id ? item : menuItem))
        : [item, ...current.menuItems]
      const cartItems = current.cartItems.map((line) =>
        line.item.id === item.id ? { ...line, item } : line,
      )

      return { ...current, menuItems, cartItems }
    })
  }

  const deleteMenuItem = (itemId: string) => {
    commitData((current) => ({
      ...current,
      menuItems: current.menuItems.filter((item) => item.id !== itemId),
      cartItems: current.cartItems.filter((line) => line.item.id !== itemId),
    }))
  }

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    commitData((current) => ({
      ...current,
      orders: current.orders.map((order) =>
        order.id === orderId ? { ...order, status } : order,
      ),
    }))
  }

  const updateReservationStatus = (
    reservationId: string,
    status: ReservationStatus,
  ) => {
    commitData((current) => ({
      ...current,
      reservations: current.reservations.map((reservation) =>
        reservation.id === reservationId ? { ...reservation, status } : reservation,
      ),
    }))
  }

  const cartCount = data.cartItems.reduce((total, line) => total + line.quantity, 0)
  const cartSubtotal = data.cartItems.reduce(
    (total, line) => total + line.item.price * line.quantity,
    0,
  )

  return (
    <DemoStoreContext.Provider
      value={{
        ...data,
        cartCount,
        cartSubtotal,
        storageError,
        addToCart,
        updateCartQuantity,
        removeCartItem,
        clearCart,
        createDemoOrder,
        createDemoReservation,
        saveMenuItem,
        deleteMenuItem,
        updateOrderStatus,
        updateReservationStatus,
      }}
    >
      {children}
    </DemoStoreContext.Provider>
  )
}
