'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import type {
  Artwork,
  DeliveryOption,
  FramingOption,
} from '@/lib/gallery-data'

export type TrayItem = {
  slug: string
  title: string
  artist: string
  size: string
  image: string
  basePricePkr: number
  framing: FramingOption
  delivery: DeliveryOption
  totalPkr: number
}

type AcquisitionContextValue = {
  items: TrayItem[]
  subtotalPkr: number
  isOpen: boolean
  openTray: () => void
  closeTray: () => void
  addItem: (
    artwork: Artwork,
    framing: FramingOption,
    delivery: DeliveryOption,
  ) => void
  removeItem: (slug: string) => void
  clearTray: () => void
  hasItem: (slug: string) => boolean
}

const STORAGE_KEY = 'atart-acquisition-tray-v1'
const EMPTY_ITEMS: TrayItem[] = []

let cachedRaw: string | null = null
let cachedItems: TrayItem[] = EMPTY_ITEMS
const listeners = new Set<() => void>()

function emitChange() {
  for (const listener of listeners) {
    listener()
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) emitChange()
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

function getSnapshot(): TrayItem[] {
  if (typeof window === 'undefined') return EMPTY_ITEMS
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw === cachedRaw) return cachedItems
    cachedRaw = raw
    if (!raw) {
      cachedItems = EMPTY_ITEMS
      return cachedItems
    }
    const parsed = JSON.parse(raw) as unknown
    cachedItems = Array.isArray(parsed) ? (parsed as TrayItem[]) : EMPTY_ITEMS
    return cachedItems
  } catch {
    cachedItems = EMPTY_ITEMS
    return cachedItems
  }
}

function getServerSnapshot(): TrayItem[] {
  return EMPTY_ITEMS
}

function writeItems(next: TrayItem[]) {
  if (typeof window === 'undefined') return
  try {
    const raw = JSON.stringify(next)
    cachedRaw = raw
    cachedItems = next
    window.localStorage.setItem(STORAGE_KEY, raw)
    emitChange()
  } catch {
    // Ignore storage quota / privacy mode failures
  }
}

const AcquisitionContext = createContext<AcquisitionContextValue | null>(null)

export function AcquisitionProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const [isOpen, setIsOpen] = useState(false)

  const openTray = useCallback(() => setIsOpen(true), [])
  const closeTray = useCallback(() => setIsOpen(false), [])

  const addItem = useCallback(
    (artwork: Artwork, framing: FramingOption, delivery: DeliveryOption) => {
      const current = getSnapshot()
      const totalPkr = artwork.pricePkr + framing.addPkr + delivery.addPkr
      const entry: TrayItem = {
        slug: artwork.slug,
        title: artwork.title,
        artist: artwork.artist,
        size: artwork.size,
        image: artwork.image,
        basePricePkr: artwork.pricePkr,
        framing,
        delivery,
        totalPkr,
      }
      const next = [
        ...current.filter((item) => item.slug !== artwork.slug),
        entry,
      ]
      writeItems(next)
      setIsOpen(true)
    },
    [],
  )

  const removeItem = useCallback((slug: string) => {
    const current = getSnapshot()
    writeItems(current.filter((item) => item.slug !== slug))
  }, [])

  const clearTray = useCallback(() => {
    writeItems([])
  }, [])

  const hasItem = useCallback(
    (slug: string) => items.some((item) => item.slug === slug),
    [items],
  )

  const subtotalPkr = useMemo(
    () => items.reduce((sum, item) => sum + item.totalPkr, 0),
    [items],
  )

  const value = useMemo<AcquisitionContextValue>(
    () => ({
      items,
      subtotalPkr,
      isOpen,
      openTray,
      closeTray,
      addItem,
      removeItem,
      clearTray,
      hasItem,
    }),
    [
      items,
      subtotalPkr,
      isOpen,
      openTray,
      closeTray,
      addItem,
      removeItem,
      clearTray,
      hasItem,
    ],
  )

  return (
    <AcquisitionContext.Provider value={value}>
      {children}
    </AcquisitionContext.Provider>
  )
}

export function useAcquisition() {
  const ctx = useContext(AcquisitionContext)
  if (!ctx) {
    throw new Error('useAcquisition must be used within AcquisitionProvider')
  }
  return ctx
}
