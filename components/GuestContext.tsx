'use client'
import { createContext, useContext, useState, type ReactNode } from 'react'

interface GuestContextType {
  guestName: string
  setGuestName: (name: string) => void
}

const GuestContext = createContext<GuestContextType>({
  guestName: '',
  setGuestName: () => {},
})

export function GuestProvider({ children, initialName = '' }: { children: ReactNode; initialName?: string }) {
  const [guestName, setGuestName] = useState(initialName)
  return (
    <GuestContext.Provider value={{ guestName, setGuestName }}>
      {children}
    </GuestContext.Provider>
  )
}

export function useGuest() {
  return useContext(GuestContext)
}
