import { useContext } from 'react'
import { DemoStoreContext } from './storeContext'

export function useDemoStore() {
  const context = useContext(DemoStoreContext)

  if (!context) {
    throw new Error('useDemoStore must be used within a DemoStoreProvider.')
  }

  return context
}
