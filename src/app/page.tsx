'use client'

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react'

// ─── THEME TYPE ─────────────────────────────────────────────────────────────
interface ThemeType {
  bg: string
  cardBg: string
  text: string
  textSecondary: string
  surface: string
  border: string
  inputBg: string
  chipBg: string
  chipText: string
  navBg: string
  navBorder: string
  heroOverlay: string
  shadow: string
}

// ─── PRODUCT DATA ───────────────────────────────────────────────────────────
const products = [
  { id: 1, name: "Oversized Blazer", price: 4990, originalPrice: 6990, rating: 4.5, reviews: 128, image: "product-1", colors: ["#111111", "#8B7355", "#F5F5F5"], sizes: ["XS","S","M","L","XL"], category: "women", badge: "NEW" },
  { id: 2, name: "Silk Midi Dress", price: 5990, originalPrice: null as number | null, rating: 4.8, reviews: 256, image: "product-2", colors: ["#FFFFFF", "#D9C6B0", "#111111"], sizes: ["XS","S","M","L"], category: "women", badge: "BESTSELLER" },
  { id: 3, name: "Wool Blend Coat", price: 8990, originalPrice: 11990, rating: 4.6, reviews: 89, image: "product-3", colors: ["#CBB89D", "#111111", "#8B4513"], sizes: ["S","M","L","XL"], category: "women", badge: "-25%" },
  { id: 4, name: "Cashmere Knit", price: 3490, originalPrice: null as number | null, rating: 4.3, reviews: 167, image: "product-4", colors: ["#F5F5F5", "#D9C6B0", "#808080"], sizes: ["XS","S","M","L","XL"], category: "women", badge: null },
  { id: 5, name: "Tailored Suit", price: 12990, originalPrice: null as number | null, rating: 4.9, reviews: 342, image: "product-5", colors: ["#808080", "#111111", "#2F4F4F"], sizes: ["S","M","L","XL"], category: "men", badge: "PREMIUM" },
  { id: 6, name: "Linen Shirt", price: 2990, originalPrice: 3990, rating: 4.4, reviews: 198, image: "product-6", colors: ["#D9C6B0", "#FFFFFF", "#87CEEB"], sizes: ["S","M","L","XL"], category: "men", badge: null },
  { id: 7, name: "Leather Jacket", price: 14990, originalPrice: null as number | null, rating: 4.7, reviews: 87, image: "product-7", colors: ["#111111", "#8B4513"], sizes: ["S","M","L","XL"], category: "women", badge: "NEW" },
  { id: 8, name: "Cargo Trousers", price: 3990, originalPrice: null as number | null, rating: 4.2, reviews: 156, image: "product-8", colors: ["#556B2F", "#111111", "#D9C6B0"], sizes: ["XS","S","M","L","XL"], category: "women", badge: null },
  { id: 9, name: "Pleated Midi Skirt", price: 4490, originalPrice: 5990, rating: 4.5, reviews: 94, image: "product-9", colors: ["#191970", "#111111", "#D9C6B0"], sizes: ["XS","S","M","L"], category: "women", badge: "-25%" },
  { id: 10, name: "Essential Cotton Tee", price: 1490, originalPrice: null as number | null, rating: 4.1, reviews: 432, image: "product-10", colors: ["#FFFFFF", "#111111", "#D9C6B0", "#808080"], sizes: ["XS","S","M","L","XL"], category: "women", badge: null }
]

type Product = typeof products[0]

interface CartItem {
  product: Product
  quantity: number
  color: string
  size: string
}

interface ToastData {
  message: string
  type: 'success' | 'error' | 'info'
}

interface WriteReviewData {
  rating: number
  text: string
}

interface NotificationItem {
  id: number
  icon: string
  title: string
  description: string
  time: string
  read: boolean
}

interface ReviewItem {
  id: number
  name: string
  initials: string
  date: string
  rating: number
  text: string
  helpful: number
}

const formatPrice = (p: number) => `₹${p.toLocaleString('en-IN')}`

const ASSET = (name: string) => `/prototype/assets/${name}.png`

const darkModeHelper = (theme: ThemeType, darkVal: string, lightVal: string) => theme.bg === '#111111' ? darkVal : lightVal

// Store locations data for Store Locator
const storeLocations = [
  { name: 'ZARA Jubilee Hills', address: 'Road No. 10, Jubilee Hills', city: 'Hyderabad', distance: '2.3 km', open: true, timing: '10:00 AM - 9:30 PM' },
  { name: 'ZARA Banjara Hills', address: 'Road No. 1, Banjara Hills', city: 'Hyderabad', distance: '4.1 km', open: true, timing: '10:00 AM - 9:30 PM' },
  { name: 'ZARA HITEC City', address: 'Cyber Pearl Mall, HITEC City', city: 'Hyderabad', distance: '6.8 km', open: false, timing: '10:00 AM - 9:30 PM' },
  { name: 'ZARA Gachibowli', address: 'Manjeera Mall, Gachibowli', city: 'Hyderabad', distance: '8.2 km', open: true, timing: '10:00 AM - 10:00 PM' },
]

// Social share platforms
const sharePlatforms = [
  { name: 'WhatsApp', icon: '\u{1F4AC}', color: '#25D366' },
  { name: 'Instagram', icon: '\u{1F4F7}', color: '#E4405F' },
  { name: 'Twitter', icon: '\u{1F426}', color: '#1DA1F2' },
  { name: 'Copy Link', icon: '\u{1F517}', color: '#8B7355' },
]

// Promo banner messages for Home screen
const promoBanners = [
  { text: 'Free Shipping on Orders Over ₹5,000', icon: '🚚', bg: 'linear-gradient(135deg, #1a1a2e, #2d2d44)' },
  { text: 'New Collection Just Dropped!', icon: '✨', bg: 'linear-gradient(135deg, #CBB89D, #D9C6B0)' },
  { text: '30-Day Easy Returns Available', icon: '↩️', bg: 'linear-gradient(135deg, #111111, #333333)' },
]

// Suggested coupon codes for Cart
const suggestedCoupons = [
  { code: 'ZARA10', desc: '10% off' },
  { code: 'FASHION20', desc: '20% off' },
  { code: 'FIRST50', desc: '₹50 off' },
]

// ─── SVG ICONS ──────────────────────────────────────────────────────────────
const Icons = {
  Search: ({ size = 20, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
  ),
  Home: ({ size = 20, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
  ),
  Bag: ({ size = 20, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
  ),
  User: ({ size = 20, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  ),
  Heart: ({ size = 20, color = "currentColor", filled = false }: { size?: number; color?: string; filled?: boolean }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : "none"} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
  ),
  ArrowLeft: ({ size = 20, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
  ),
  ArrowRight: ({ size = 20, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
  ),
  Star: ({ size = 14, color = "#FBBF24", filled = true }: { size?: number; color?: string; filled?: boolean }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : "none"} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
  ),
  Clock: ({ size = 16, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
  ),
  Filter: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
  ),
  Sort: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="m21 8-4-4-4 4"/><path d="M17 4v16"/></svg>
  ),
  X: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
  ),
  Plus: ({ size = 16, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
  ),
  Minus: ({ size = 16, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
  ),
  MapPin: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
  ),
  Truck: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
  ),
  CreditCard: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
  ),
  Wallet: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>
  ),
  Banknote: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>
  ),
  Shield: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>
  ),
  Camera: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
  ),
  ChevronRight: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
  ),
  Package: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
  ),
  Settings: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
  ),
  HelpCircle: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
  ),
  Check: ({ size = 20, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
  ),
  Edit: ({ size = 16, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
  ),
  Eye: ({ size = 16, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
  ),
  Share: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
  ),
  Bell: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
  ),
  Ruler: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>
  ),
  XCircle: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>
  ),
  CheckCircle: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
  ),
  MessageSquare: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
  ),
  RefreshCw: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
  ),
  ThumbUp: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z"/></svg>
  ),
  Mic: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>
  ),
  Gift: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>
  ),
  Sparkles: ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>
  ),
}

// ─── MOCK DATA ──────────────────────────────────────────────────────────────
const mockNotifications: NotificationItem[] = [
  { id: 1, icon: '🚚', title: 'Order Shipped!', description: 'Your order ZR-ABC123 has been shipped', time: '2h ago', read: false },
  { id: 2, icon: '✨', title: 'New Arrivals', description: 'Check out the new Women\'s collection', time: '5h ago', read: false },
  { id: 3, icon: '🔥', title: 'Flash Sale!', description: '30% off this weekend only', time: '1d ago', read: true },
  { id: 4, icon: '❤️', title: 'Back in Stock', description: 'Your wishlist item is available again', time: '2d ago', read: true },
]

const mockReviews: ReviewItem[] = [
  { id: 1, name: 'Ananya Patel', initials: 'AP', date: 'Dec 15, 2024', rating: 5, text: 'Absolutely love this! The fabric quality is incredible and the fit is perfect. Worth every penny.', helpful: 24 },
  { id: 2, name: 'Riya Mehta', initials: 'RM', date: 'Dec 10, 2024', rating: 4, text: 'Great product, runs slightly large. I sized down and it fits perfectly. Beautiful color!', helpful: 18 },
  { id: 3, name: 'Sneha Kapoor', initials: 'SK', date: 'Dec 5, 2024', rating: 5, text: 'Premium quality as expected from Zara. The stitching is impeccable. Highly recommend!', helpful: 31 },
  { id: 4, name: 'Meera Joshi', initials: 'MJ', date: 'Nov 28, 2024', rating: 3, text: 'Nice design but the material is thinner than expected. Still a good purchase for the price.', helpful: 12 },
  { id: 5, name: 'Priya Nair', initials: 'PN', date: 'Nov 20, 2024', rating: 4, text: 'Elegant and sophisticated. I wore it to a party and got so many compliments!', helpful: 27 },
]

const mockOrders = [
  { id: 'ZR-A7F3K2', date: 'Dec 12, 2024', status: 'Delivered' as const, statusColor: '#22C55E', total: 10980, items: [{ name: 'Oversized Blazer', size: 'M', price: 4990, image: 'product-1' }, { name: 'Silk Midi Dress', size: 'S', price: 5990, image: 'product-2' }] },
  { id: 'ZR-B8M4N5', date: 'Dec 18, 2024', status: 'In Transit' as const, statusColor: '#3B82F6', total: 8990, items: [{ name: 'Wool Blend Coat', size: 'L', price: 8990, image: 'product-3' }] },
  { id: 'ZR-C9Q7R8', date: 'Dec 22, 2024', status: 'Processing' as const, statusColor: '#FBBF24', total: 14990, items: [{ name: 'Leather Jacket', size: 'M', price: 14990, image: 'product-7' }] },
]

// ─── RATING STARS ───────────────────────────────────────────────────────────
function RatingStars({ rating, size = 12 }: { rating: number; size?: number }) {
  return (
    <div style={{ display: 'flex', gap: 1 }}>
      {[1,2,3,4,5].map(i => (
        <Icons.Star key={i} size={size} filled={i <= Math.round(rating)} color={i <= Math.round(rating) ? "#FBBF24" : "#E5E7EB"} />
      ))}
    </div>
  )
}

// ─── TOAST COMPONENT ────────────────────────────────────────────────────────
function ToastNotification({ toast, theme }: { toast: ToastData | null; theme: ThemeType }) {
  if (!toast) return null
  const bgColor = toast.type === 'success' ? '#22C55E' : toast.type === 'error' ? '#E53E3E' : theme.text
  return (
    <div className={toast ? 'toast-slide-in' : ''} style={{
      position: 'absolute', top: 52, left: 12, right: 12, zIndex: 300,
      backgroundColor: bgColor, borderRadius: 10, padding: '10px 16px',
      display: 'flex', alignItems: 'center', gap: 8,
      boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
    }}>
      {toast.type === 'success' ? <Icons.Check size={16} color="#FFF" /> : <Icons.Heart size={16} color="#FFF" filled={toast.type === 'error'} />}
      <span style={{
        fontFamily: 'var(--font-poppins), Poppins, sans-serif',
        fontSize: 12, fontWeight: 600, color: '#FFFFFF', letterSpacing: 0.3,
      }}>{toast.message}</span>
    </div>
  )
}

// ─── BOTTOM NAV ─────────────────────────────────────────────────────────────
function BottomNav({ active, onNavigate, cartCount, wishlistCount, theme }: { active: string; onNavigate: (s: string) => void; cartCount: number; wishlistCount: number; theme: ThemeType }) {
  const tabs = [
    { id: 'home', label: 'Home', Icon: Icons.Home },
    { id: 'search', label: 'Search', Icon: Icons.Search },
    { id: 'wishlist', label: 'Wishlist', Icon: Icons.Heart },
    { id: 'cart', label: 'Cart', Icon: Icons.Bag },
    { id: 'profile', label: 'Profile', Icon: Icons.User },
  ]
  return (
    <div className={darkModeHelper(theme, 'bottom-nav-glass-dark', 'bottom-nav-glass')} style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      height: 'calc(72px + env(safe-area-inset-bottom))',
      display: 'flex', alignItems: 'center', justifyContent: 'space-around',
      // Keep icons above the iOS home indicator area
      paddingBottom: 'calc(8px + env(safe-area-inset-bottom))', zIndex: 100,
      boxSizing: 'border-box',
    }}>
      {tabs.map(t => {
        const isActive = active === t.id
        return (
          <div key={t.id} onClick={() => onNavigate(t.id)} className={`nav-item ${isActive ? 'nav-active-underline' : ''}`} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            cursor: 'pointer', transition: 'all 0.2s', position: 'relative',
            padding: '6px 10px',
            borderRadius: 10,
            backgroundColor: isActive ? (theme.bg === '#111111' ? 'rgba(255,255,255,0.06)' : 'rgba(17,17,17,0.05)') : 'transparent',
            flex: '1 1 0',
            maxWidth: 76,
            minWidth: 0,
            textAlign: 'center',
          }}>
            <div style={{ position: 'relative' }}>
              <t.Icon size={21} color={isActive ? theme.text : theme.textSecondary} />
              {t.id === 'cart' && cartCount > 0 && (
                <div key={cartCount} className="cart-badge-pulse" style={{
                  position: 'absolute', top: -6, right: -10,
                  width: 18, height: 18, borderRadius: 9,
                  backgroundColor: '#E53E3E',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                  fontSize: 10, fontWeight: 700, color: '#FFF',
                  boxShadow: '0 2px 4px rgba(229,62,62,0.3)',
                }}>{cartCount}</div>
              )}
              {t.id === 'wishlist' && wishlistCount > 0 && (
                <div style={{
                  position: 'absolute', top: -6, right: -10,
                  width: 18, height: 18, borderRadius: 9,
                  backgroundColor: '#E53E3E',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                  fontSize: 10, fontWeight: 700, color: '#FFF',
                  boxShadow: '0 2px 4px rgba(229,62,62,0.3)',
                }}>{wishlistCount}</div>
              )}
            </div>
            <span style={{
              fontSize: 9, fontWeight: isActive ? 600 : 400,
              color: isActive ? theme.text : theme.textSecondary,
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              lineHeight: 1.1,
              textAlign: 'center',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              width: '100%',
              display: 'block',
            }}>{t.label}</span>
            {/* Active indicator dot */}
            {isActive && (
              <div style={{
                position: 'absolute', bottom: -2,
                width: 4, height: 4, borderRadius: 2,
                backgroundColor: theme.text,
              }} />
            )}
          </div>
        )
      })}
    </div>
  )
}

// ─── 1. SPLASH SCREEN ──────────────────────────────────────────────────────
function SplashScreen({ theme }: { theme: ThemeType }) {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => p >= 100 ? 0 : p + 2)
    }, 50)
    return () => clearInterval(interval)
  }, [])
  return (
    <div style={{
      width: '100%', height: '100%', backgroundColor: theme.bg,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Sparkle particles behind logo */}
      {[...Array(6)].map((_, i) => (
        <div key={i} className="splash-sparkle" style={{
          position: 'absolute',
          left: `${30 + (i * 13 % 40)}%`,
          top: `${35 + (i * 17 % 20)}%`,
          width: 4 + (i * 7) % 4,
          height: 4 + (i * 11) % 4,
          borderRadius: '50%',
          backgroundColor: '#CBB89D',
          opacity: 0.6,
          animationDelay: `${i * 0.3}s`,
        }} />
      ))}
      <div className="splash-logo-anim" style={{
        fontFamily: 'var(--font-poppins), Poppins, sans-serif',
        fontWeight: 700, fontSize: 48, letterSpacing: 12,
        color: theme.text, marginBottom: 12,
        textShadow: '0 1px 2px rgba(0,0,0,0.05)',
        zIndex: 1,
      }}>ZARA</div>
      <div className="splash-logo-anim" style={{
        fontFamily: 'var(--font-poppins), Poppins, sans-serif',
        fontSize: 12, letterSpacing: 4, color: theme.textSecondary, fontWeight: 300,
        marginBottom: 48, animationDelay: '0.2s', zIndex: 1,
      }}>FASHION REDEFINED</div>
      <div style={{
        width: 140, height: 4, backgroundColor: theme.border, borderRadius: 2, overflow: 'hidden',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
      }}>
        <div className="progress-glow" style={{
          width: `${progress}%`, height: '100%',
          background: `linear-gradient(90deg, #CBB89D, ${theme.text}, #CBB89D)`,
          borderRadius: 2,
          transition: 'width 0.05s linear',
        }} />
      </div>
    </div>
  )
}

// ─── FLASH SALE TIMER ─────────────────────────────────────────────────────
function FlashSaleTimer() {
  const [timeLeft, setTimeLeft] = useState({ hours: 5, minutes: 42, seconds: 18 })
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev
        seconds--
        if (seconds < 0) { seconds = 59; minutes-- }
        if (minutes < 0) { minutes = 59; hours-- }
        if (hours < 0) { hours = 23; minutes = 59; seconds = 59 }
        return { hours, minutes, seconds }
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])
  const pad = (n: number) => n.toString().padStart(2, '0')
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {[
        { val: pad(timeLeft.hours), label: 'H' },
        { val: pad(timeLeft.minutes), label: 'M' },
        { val: pad(timeLeft.seconds), label: 'S' },
      ].map((t, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 4, padding: '2px 5px',
            fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, fontWeight: 700, color: '#FFFFFF',
            minWidth: 20, textAlign: 'center',
          }}>{t.val}</div>
          <span style={{ fontSize: 8, color: 'rgba(255,255,255,0.5)', fontWeight: 500 }}>{t.label}</span>
          {i < 2 && <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10, margin: '0 1px' }}>:</span>}
        </div>
      ))}
    </div>
  )
}

// ─── 2. HOME SCREEN ────────────────────────────────────────────────────────
function HomeScreen({ onNavigate, onSelectProduct, wishlist, toggleWishlist, theme, recentlyViewed, showNotifications, setShowNotifications, showToast }: {
  onNavigate: (s: string) => void
  onSelectProduct: (p: Product) => void
  wishlist: number[]
  toggleWishlist: (id: number) => void
  theme: ThemeType
  recentlyViewed: number[]
  showNotifications: boolean
  setShowNotifications: (v: boolean) => void
  showToast: (message: string, type: 'success' | 'error' | 'info') => void
}) {
  const trending = [products[0], products[1], products[6]]
  const recommended = [products[3], products[4], products[7]]
  const [activeBanner, setActiveBanner] = useState(0)

  // Auto-rotate promo banners
  useEffect(() => {
    const timer = setInterval(() => setActiveBanner(p => (p + 1) % promoBanners.length), 3500)
    return () => clearInterval(timer)
  }, [])

  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: theme.bg, overflowY: 'auto', paddingBottom: 80 }}>
      {/* Pull-to-Refresh Indicator */}
      <PullRefreshIndicator />

      {/* Zara Club Loyalty Bar */}
      <div className="smooth-theme-transition" style={{ padding: '8px 16px', backgroundColor: darkModeHelper(theme, 'rgba(17,17,17,0.6)', 'rgba(245,242,237,0.9)'), display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: 14, background: 'linear-gradient(135deg, #CBB89D, #D9C6B0)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(203,184,157,0.3)' }}>
            <Icons.Gift size={14} color="#FFFFFF" />
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, fontWeight: 700, color: theme.text, letterSpacing: 0.3 }}>ZARA CLUB</div>
            <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 9, color: theme.textSecondary, letterSpacing: 0.2 }}>Gold Member • 2,450 pts</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 60, height: 4, borderRadius: 2, backgroundColor: theme.border, overflow: 'hidden' }}>
            <div style={{ width: '72%', height: '100%', background: 'linear-gradient(90deg, #CBB89D, #D9C6B0)', borderRadius: 2 }} />
          </div>
          <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 8, color: '#CBB89D', fontWeight: 600 }}>550 to Platinum</span>
        </div>
      </div>

      {/* Search Bar + Wishlist Icon + Bell */}
      <div className="glassmorphism smooth-theme-transition" style={{ padding: '12px 16px', position: 'sticky', top: 0, backgroundColor: darkModeHelper(theme, 'rgba(17,17,17,0.92)', 'rgba(255,255,255,0.92)'), zIndex: 50, display: 'flex', gap: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
        <div onClick={() => onNavigate('search')} style={{
          display: 'flex', alignItems: 'center', gap: 10,
          backgroundColor: theme.surface, borderRadius: 28, padding: '11px 18px',
          cursor: 'pointer', flex: 1, border: `1.5px solid ${theme.border}`,
          transition: 'border-color 0.2s, box-shadow 0.2s',
        }}>
          <Icons.Search size={18} color={theme.textSecondary} />
          <span style={{ fontSize: 13, color: theme.text, opacity: 0.7, fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontWeight: 400 }}>Search for products...</span>
        </div>
        <div onClick={() => setShowNotifications(!showNotifications)} style={{
          width: 46, height: 46, borderRadius: 23,
          backgroundColor: theme.surface, display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', position: 'relative', border: `1.5px solid ${theme.border}`,
          transition: 'transform 0.2s, box-shadow 0.2s', boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        }}>
          <Icons.Bell size={20} color={theme.textSecondary} />
          <div style={{
            position: 'absolute', top: 5, right: 5,
            width: 10, height: 10, borderRadius: 5,
            backgroundColor: '#E53E3E',
            border: `2px solid ${theme.surface}`,
            boxShadow: '0 0 4px rgba(229,62,62,0.4)',
          }} />
        </div>
        <div onClick={() => onNavigate('wishlist')} style={{
          width: 46, height: 46, borderRadius: 23,
          backgroundColor: theme.surface, display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', position: 'relative', border: `1.5px solid ${theme.border}`,
          transition: 'transform 0.2s, box-shadow 0.2s', boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        }}>
          <Icons.Heart size={20} color={wishlist.length > 0 ? '#E53E3E' : theme.textSecondary} filled={wishlist.length > 0} />
          {wishlist.length > 0 && (
            <div style={{
              position: 'absolute', top: 2, right: 2,
              width: 16, height: 16, borderRadius: 8,
              backgroundColor: '#E53E3E',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 9, fontWeight: 700, color: '#FFF',
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              boxShadow: '0 1px 3px rgba(229,62,62,0.3)',
            }}>{wishlist.length}</div>
          )}
        </div>
      </div>

      {/* Hero Banner */}
      <div style={{ padding: '0 16px', marginBottom: 28 }}>
        <div className="hero-shimmer" style={{
          position: 'relative', borderRadius: 20, overflow: 'hidden', height: 270,
          boxShadow: '0 12px 40px rgba(0,0,0,0.2)', border: '1px solid rgba(203,184,157,0.2)',
        }}>
          <img src={ASSET('hero-banner')} alt="Hero" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div className="hero-float" style={{
            position: 'absolute', inset: 0,
            background: `linear-gradient(145deg, ${theme.heroOverlay} 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.18) 100%)`,
            display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '24px',
          }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: 'rgba(203,184,157,0.25)', borderRadius: 16, padding: '5px 14px',
              marginBottom: 12, backdropFilter: 'blur(4px)', border: '1px solid rgba(203,184,157,0.3)',
              width: 'fit-content',
            }}>
              <Icons.Sparkles size={11} color="#D9C6B0" />
              <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, fontWeight: 700, color: '#D9C6B0', letterSpacing: 1.5, textTransform: 'uppercase' }}>NEW COLLECTION</span>
            </div>
            <div style={{
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 30, fontWeight: 700, color: '#FFFFFF', marginBottom: 8, lineHeight: 1.1,
              letterSpacing: 0.5, textShadow: '0 3px 12px rgba(0,0,0,0.4)',
            }}>Discover Modern<br/>Fashion</div>
            <div style={{
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 14, fontWeight: 400, color: 'rgba(255,255,255,0.9)', marginBottom: 20,
              letterSpacing: 0.5, textShadow: '0 1px 4px rgba(0,0,0,0.3)',
            }}>Curated styles for the season</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button onClick={() => onNavigate('listing')} className="btn-press btn-ripple hero-cta-glow" style={{
                fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                background: '#FFFFFF', color: '#111111', border: 'none',
                padding: '13px 36px', borderRadius: 28, fontSize: 13, fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
                letterSpacing: 1.5,
                transition: 'all 0.3s ease',
              }}>SHOP NOW</button>
              <button onClick={() => onNavigate('listing')} className="btn-press" style={{
                fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                background: 'transparent', color: '#FFFFFF', border: '1.5px solid rgba(255,255,255,0.5)',
                padding: '12px 24px', borderRadius: 28, fontSize: 12, fontWeight: 500,
                cursor: 'pointer',
                letterSpacing: 0.5,
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(4px)',
              }}>EXPLORE</button>
            </div>
          </div>
        </div>
      </div>

      {/* Flash Sale Countdown + Promotional Banner Carousel */}
      <div style={{ padding: '0 16px', marginBottom: 28, marginTop: 4 }}>
        <div className="banner-carousel" style={{
          background: promoBanners[activeBanner].bg, borderRadius: 14, padding: '16px 20px',
          display: 'flex', alignItems: 'center', gap: 12,
          boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
          transition: 'background 0.5s ease',
          border: '1px solid rgba(255,255,255,0.1)',
          minHeight: 64,
        }}>
          <span style={{ fontSize: 22 }}>{promoBanners[activeBanner].icon}</span>
          <div style={{ flex: 1 }}>
            <span key={activeBanner} className="banner-text" style={{
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 14, fontWeight: 700, color: '#FFFFFF',
              letterSpacing: 0.5, display: 'block',
            }}>{promoBanners[activeBanner].text}</span>
            {activeBanner === 2 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 9, color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>Ends in</span>
                <FlashSaleTimer />
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: 5 }}>
            {promoBanners.map((_, i) => (
              <div key={i} style={{
                width: i === activeBanner ? 16 : 6, height: 6, borderRadius: 3,
                backgroundColor: i === activeBanner ? '#FFFFFF' : 'rgba(255,255,255,0.35)',
                transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }} />
            ))}
          </div>
        </div>
      </div>

      {/* Style Inspiration */}
      <div style={{ padding: '0 16px', marginBottom: 28 }}>
        <div style={{
          position: 'relative', borderRadius: 18, overflow: 'hidden', height: 130,
          background: darkModeHelper(theme, 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 50%, #1a1a1a 100%)', 'linear-gradient(135deg, #111111 0%, #222222 50%, #111111 100%)'),
          border: '1px solid rgba(203,184,157,0.25)',
          boxShadow: '0 6px 24px rgba(0,0,0,0.15)',
        }}>
          <div style={{
            position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px',
          }}>
            <div>
              <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 18, fontWeight: 700, color: '#FFFFFF', marginBottom: 4, letterSpacing: 0.3 }}>Style Inspiration</div>
              <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.65)', marginBottom: 12, letterSpacing: 0.2 }}>Curated looks from our stylists</div>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '8px 18px', borderRadius: 24,
                backgroundColor: 'rgba(203,184,157,0.15)', border: '1px solid rgba(203,184,157,0.35)',
                cursor: 'pointer', transition: 'all 0.2s ease',
              }}>
                <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, fontWeight: 700, color: '#CBB89D', letterSpacing: 1 }}>EXPLORE</span>
                <Icons.ArrowRight size={14} color="#CBB89D" />
              </div>
            </div>
            <div style={{
              width: 60, height: 60, borderRadius: 30,
              background: 'rgba(203,184,157,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '1px solid rgba(203,184,157,0.15)',
            }}>
              <Icons.Sparkles size={28} color="rgba(203,184,157,0.4)" />
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div style={{ padding: '20px 16px', marginBottom: 28, backgroundColor: theme.surface, borderTop: '1px solid rgba(203,184,157,0.2)', borderBottom: '1px solid rgba(203,184,157,0.2)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 18, fontWeight: 700, color: theme.text, letterSpacing: 0.8,
          }}>Categories</div>
          <span style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 12, fontWeight: 700, color: '#6B5B3E', cursor: 'pointer',
            letterSpacing: 0.3, textDecoration: 'underline', textUnderlineOffset: 3,
            transition: 'text-decoration-color 0.2s',
          }} className="see-all-link">See All</span>
        </div>
        <div className="category-carousel" style={{ display: 'flex', justifyContent: 'flex-start', gap: 20, overflowX: 'auto' }}>
          {[
            { label: 'Women', img: 'cat-women', key: 'women' },
            { label: 'Men', img: 'cat-men', key: 'men' },
            { label: 'Kids', img: 'cat-women', key: 'kids' },
            { label: 'Sale', img: 'cat-men', key: 'sale' },
          ].map(cat => (
            <div key={cat.key} onClick={() => onNavigate('listing')} style={{
              flex: '0 0 auto', width: 80, cursor: 'pointer', textAlign: 'center',
            }}>
              <div className={`cat-circle ${cat.key === 'sale' ? 'sale-pulse' : ''}`} style={{
                width: 72, height: 72, borderRadius: 36, overflow: 'hidden',
                margin: '0 auto 8px',
                border: cat.key === 'sale' ? '2.5px solid #E53E3E' : `2px solid ${theme.border}`,
                boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
              }}>
                <img src={ASSET(cat.img)} alt={cat.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <span style={{
                fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                fontSize: 12, color: cat.key === 'sale' ? '#E53E3E' : theme.text, fontWeight: cat.key === 'sale' ? 700 : 600,
                letterSpacing: 0.3, display: 'block',
              }}>{cat.label}</span>
              {cat.key === 'sale' && (
                <span style={{
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                  fontSize: 8, color: '#E53E3E', fontWeight: 500,
                  letterSpacing: 0.2, display: 'block', marginTop: 1,
                }}>Up to 50% off</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Section Divider */}
      <div style={{ height: 6, background: 'linear-gradient(180deg, transparent, rgba(203,184,157,0.08), transparent)', margin: '0 0' }} />

      {/* Trending Now */}
      <div className="section-appear" style={{ marginBottom: 28, marginTop: 4 }}>
        <div style={{ padding: '0 16px', marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 18, fontWeight: 700, color: theme.text, letterSpacing: 0.8,
          }}>Trending Now</div>
          <span style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 12, fontWeight: 700, color: '#6B5B3E', cursor: 'pointer',
            letterSpacing: 0.3, textDecoration: 'underline', textUnderlineOffset: 3,
            transition: 'text-decoration-color 0.2s',
          }} className="see-all-link">See All</span>
        </div>
        <div className="product-carousel" style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingLeft: 16, paddingRight: 16 }}>
          {trending.map(p => (
            <ProductCard key={p.id} product={p} onSelect={onSelectProduct} wishlist={wishlist} toggleWishlist={toggleWishlist} theme={theme} />
          ))}
        </div>
      </div>

      {/* Section Divider */}
      <div style={{ height: 6, background: 'linear-gradient(180deg, transparent, rgba(203,184,157,0.08), transparent)', margin: '0 0' }} />

      {/* Recommended */}
      <div className="section-appear" style={{ marginBottom: 28 }}>
        <div style={{ padding: '0 16px', marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 18, fontWeight: 700, color: theme.text, letterSpacing: 0.8,
          }}>Recommended</div>
          <span style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 12, fontWeight: 700, color: '#6B5B3E', cursor: 'pointer',
            letterSpacing: 0.3, textDecoration: 'underline', textUnderlineOffset: 3,
            transition: 'text-decoration-color 0.2s',
          }} className="see-all-link">See All</span>
        </div>
        <div className="product-carousel" style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingLeft: 16, paddingRight: 16 }}>
          {recommended.map(p => (
            <ProductCard key={p.id} product={p} onSelect={onSelectProduct} wishlist={wishlist} toggleWishlist={toggleWishlist} theme={theme} />
          ))}
        </div>
      </div>

      {/* Section Divider */}
      <div style={{ height: 6, background: 'linear-gradient(180deg, transparent, rgba(203,184,157,0.08), transparent)', margin: '0 0' }} />

      {/* New Arrivals */}
      <div className="section-appear" style={{ marginBottom: 28 }}>
        <div style={{ padding: '0 16px', marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 24, height: 24, borderRadius: 12,
              background: 'linear-gradient(135deg, #111111, #333333)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icons.Sparkles size={12} color="#CBB89D" />
            </div>
            <div style={{
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 18, fontWeight: 700, color: theme.text, letterSpacing: 0.8,
            }}>New Arrivals</div>
          </div>
          <span style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 12, fontWeight: 700, color: '#6B5B3E', cursor: 'pointer',
            letterSpacing: 0.3, textDecoration: 'underline', textUnderlineOffset: 3,
          }} className="see-all-link">See All</span>
        </div>
        <div className="product-carousel" style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingLeft: 16, paddingRight: 16 }}>
          {products.filter(p => p.badge === 'NEW').map(p => (
            <ProductCard key={p.id} product={p} onSelect={onSelectProduct} wishlist={wishlist} toggleWishlist={toggleWishlist} theme={theme} />
          ))}
        </div>
      </div>

      {/* Section Divider */}
      <div style={{ height: 6, background: 'linear-gradient(180deg, transparent, rgba(203,184,157,0.08), transparent)', margin: '0 0' }} />

      {/* Bestsellers */}
      <div className="section-appear" style={{ marginBottom: 28 }}>
        <div style={{ padding: '0 16px', marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 18, fontWeight: 700, color: theme.text, letterSpacing: 0.8,
          }}>Bestsellers</div>
          <span style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 12, fontWeight: 700, color: '#6B5B3E', cursor: 'pointer',
            letterSpacing: 0.3, textDecoration: 'underline', textUnderlineOffset: 3,
          }} className="see-all-link">See All</span>
        </div>
        <div className="product-carousel" style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingLeft: 16, paddingRight: 16 }}>
          {products.filter(p => p.reviews >= 150).sort((a,b) => b.rating - a.rating).map(p => (
            <ProductCard key={p.id} product={p} onSelect={onSelectProduct} wishlist={wishlist} toggleWishlist={toggleWishlist} theme={theme} />
          ))}
        </div>
      </div>

      {/* Section Divider */}
      <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(203,184,157,0.4), transparent)', margin: '0 16px' }} />

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <div className="section-appear" style={{ marginBottom: 24 }}>
          <div style={{ padding: '0 16px', marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 18, fontWeight: 700, color: theme.text, letterSpacing: 0.8,
            }}>Recently Viewed</div>
          </div>
          <div className="product-carousel" style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingLeft: 16, paddingRight: 16 }}>
            {recentlyViewed.map(id => {
              const p = products.find(pr => pr.id === id)
              if (!p) return null
              return <ProductCard key={p.id} product={p} onSelect={onSelectProduct} wishlist={wishlist} toggleWishlist={toggleWishlist} theme={theme} />
            })}
          </div>
        </div>
      )}


      {/* For You - Personalized Picks */}
        <div className="section-appear for-you-section" style={{ margin: '4px 16px 28px', paddingLeft: 0, overflow: 'hidden' }}>
        <div style={{ padding: 0, marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 24, height: 24, borderRadius: 12,
              background: 'linear-gradient(135deg, #CBB89D, #D9C6B0)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icons.Sparkles size={12} color="#FFFFFF" />
            </div>
            <div style={{
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 18, fontWeight: 700, color: theme.text, letterSpacing: 0.8,
            }}>For You</div>
          </div>
          <span style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 12, fontWeight: 700, color: '#6B5B3E', cursor: 'pointer',
            letterSpacing: 0.3, textDecoration: 'underline', textUnderlineOffset: 3,
          }}>See All</span>
        </div>
        <div style={{ padding: 0 }}>
          <div className="for-you-grid" style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12,
          }}>
            {[products[2], products[4], products[8], products[9]].map(p => {
              const isWished = wishlist.includes(p.id)
              return (
                <div key={p.id} className="listing-card-item for-you-card" onClick={() => onSelectProduct(p)} style={{ cursor: 'pointer', borderRadius: 12, position: 'relative', minWidth: 0, overflow: 'hidden' }}>
                  <div style={{
                    width: '100%', aspectRatio: '3/4', borderRadius: 12, overflow: 'hidden',
                    position: 'relative', backgroundColor: theme.surface, marginBottom: 8,
                    boxShadow: '0 4px 20px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.5)',
                    border: '1px solid rgba(0,0,0,0.04)',
                  }}>
                    <img src={ASSET(p.image)} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{
                      position: 'absolute', bottom: 0, left: 0, right: 0, height: 50,
                      background: 'linear-gradient(transparent, rgba(0,0,0,0.12))',
                      pointerEvents: 'none',
                    }} />
                    {p.badge && (
                      <div style={{
                        position: 'absolute', top: 6, left: 6,
                        background: p.badge === 'NEW' ? 'linear-gradient(135deg, #111111, #333333)' : p.badge === 'BESTSELLER' ? 'linear-gradient(135deg, #CBB89D, #D9C6B0)' : p.badge === 'PREMIUM' ? 'linear-gradient(135deg, #1a1a2e, #2d2d44)' : 'linear-gradient(135deg, #E53E3E, #C53030)',
                        color: '#FFF', fontSize: 9, fontWeight: 700, padding: '3px 8px', borderRadius: 5,
                        fontFamily: 'var(--font-poppins), Poppins, sans-serif', letterSpacing: 0.5,
                        boxShadow: '0 2px 4px rgba(0,0,0,0.12)',
                      }}>{p.badge}</div>
                    )}
                    <div onClick={e => { e.stopPropagation(); toggleWishlist(p.id) }} style={{
                      position: 'absolute', top: 6, right: 6, width: 26, height: 26,
                      borderRadius: 13, backgroundColor: 'rgba(255,255,255,0.92)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.06)',
                    }}>
                      <Icons.Heart size={13} color={isWished ? '#E53E3E' : '#999'} filled={isWished} />
                    </div>
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                    fontSize: 11, fontWeight: 700, color: theme.text, marginBottom: 2,
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                    letterSpacing: 0.2,
                  }}>{p.name}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    {p.originalPrice ? (
                      <>
                        <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 700, color: '#E53E3E' }}>{formatPrice(p.price)}</span>
                        <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 8, color: theme.textSecondary, textDecoration: 'line-through' }}>{formatPrice(p.originalPrice)}</span>
                      </>
                    ) : (
                      <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 600, color: theme.text }}>{formatPrice(p.price)}</span>
                    )}
                  </div>
                  <RatingStars rating={p.rating} size={9} />
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Chat Support FAB */}
      <div onClick={() => showToast('Chat support coming soon!', 'info')} style={{
        position: 'absolute', bottom: 'calc(88px + env(safe-area-inset-bottom))', right: 18,
        width: 50, height: 50, borderRadius: 25,
        background: 'linear-gradient(135deg, #CBB89D, #D9C6B0)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 6px 20px rgba(203,184,157,0.4)',
        cursor: 'pointer', zIndex: 90,
      }}>
        <Icons.MessageSquare size={22} color="#FFFFFF" />
      </div>

      {/* Notification Panel */}
      {showNotifications && <NotificationPanel theme={theme} onClose={() => setShowNotifications(false)} />}
    </div>
  )
}

// ─── PULL-TO-REFRESH INDICATOR ──────────────────────────────────────────────
function PullRefreshIndicator() {
  return (
    <div style={{
      height: 3, background: 'linear-gradient(90deg, transparent, #CBB89D, #D9C6B0, #CBB89D, transparent)', borderRadius: 0,
      opacity: 0.8,
    }} />
  )
}

// ─── PRODUCT CARD (horizontal scroll) ───────────────────────────────────────
function ProductCard({ product, onSelect, wishlist, toggleWishlist, theme }: {
  product: Product; onSelect: (p: Product) => void; wishlist: number[]; toggleWishlist: (id: number) => void; theme: ThemeType
}) {
  const isWished = wishlist.includes(product.id)
  const [heartBounce, setHeartBounce] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const handleHeart = (e: React.MouseEvent) => {
    e.stopPropagation()
    toggleWishlist(product.id)
    setHeartBounce(true)
    setTimeout(() => setHeartBounce(false), 500)
  }

  return (
    <div className="product-card-item" onClick={() => onSelect(product)} style={{
      flex: '0 0 clamp(136px, 37.5vw, 150px)', cursor: 'pointer', position: 'relative', borderRadius: 12,
      minWidth: 0,
    }}>
      <div className="product-card-media" style={{
        width: '100%', aspectRatio: '150 / 190', borderRadius: 12, overflow: 'hidden',
        marginBottom: 8, position: 'relative', backgroundColor: theme.surface,
        boxShadow: '0 4px 20px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.5)',
        border: '1px solid rgba(0,0,0,0.04)',
      }}>
        {/* Shimmer placeholder while loading */}
        {!imageLoaded && <div className="skeleton-img" style={{ position: 'absolute', inset: 0, borderRadius: 12 }} />}
        <img
          src={ASSET(product.image)}
          alt={product.name}
          onLoad={() => setImageLoaded(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: imageLoaded ? 1 : 0, transition: 'opacity 0.3s' }}
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; (e.target as HTMLImageElement).parentElement!.classList.add('skeleton-img') }}
        />
        {/* Gradient overlay at bottom for text readability */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 40,
          background: 'linear-gradient(transparent, rgba(0,0,0,0.08))',
          pointerEvents: 'none',
        }} />
        {product.badge && (
          <div style={{
            position: 'absolute', top: 8, left: 8,
            background: product.badge === 'NEW' ? 'linear-gradient(135deg, #111111, #333333)' : product.badge === 'BESTSELLER' ? 'linear-gradient(135deg, #CBB89D, #D9C6B0)' : product.badge === 'PREMIUM' ? 'linear-gradient(135deg, #1a1a2e, #2d2d44)' : 'linear-gradient(135deg, #E53E3E, #C53030)',
            color: '#FFF', fontSize: 10, fontWeight: 700, padding: '4px 10px', borderRadius: 8,
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            letterSpacing: 0.5,
            boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
          }}>{product.badge}</div>
        )}
        <div onClick={handleHeart} className={`heart-btn ${heartBounce ? 'bounce' : ''}`} style={{
          position: 'absolute', top: 8, right: 8, width: 28, height: 28,
          borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.92)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
        }}>
          <Icons.Heart size={14} color={isWished ? '#E53E3E' : '#999'} filled={isWished} />
        </div>
        {/* Quick View overlay on hover */}
        <div className="quick-view-overlay" style={{
          position: 'absolute', bottom: 8, right: 8,
          width: 28, height: 28, borderRadius: 14,
          backgroundColor: 'rgba(255,255,255,0.92)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: 0, transition: 'opacity 0.2s',
          boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
          pointerEvents: 'none',
        }}>
          <Icons.Eye size={14} color="#111" />
        </div>
      </div>
      <div style={{
        fontFamily: 'var(--font-poppins), Poppins, sans-serif',
        fontSize: 13, fontWeight: 600, color: theme.text, marginBottom: 2,
        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        letterSpacing: 0.2,
      }}>{product.name}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {product.originalPrice ? (
          <span className="price-tag-discount">
            <span style={{
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 15, fontWeight: 700, color: '#E53E3E',
            }}>{formatPrice(product.price)}</span>
            <span style={{
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 9, color: theme.textSecondary, textDecoration: 'line-through',
            }}>{formatPrice(product.originalPrice)}</span>
          </span>
        ) : (
          <span style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 15, fontWeight: 700, color: theme.text,
          }}>{formatPrice(product.price)}</span>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
        <RatingStars rating={product.rating} size={10} />
        <span style={{
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          fontSize: 10, color: theme.textSecondary, fontWeight: 400,
        }}>({product.reviews})</span>
      </div>
    </div>
  )
}

// ─── 3. SEARCH SCREEN ──────────────────────────────────────────────────────
function SearchScreen({ onNavigate, onSelectProduct, wishlist, toggleWishlist, theme, showToast }: {
  onNavigate: (s: string) => void
  onSelectProduct: (p: Product) => void
  wishlist: number[]
  toggleWishlist: (id: number) => void
  theme: ThemeType
  showToast: (message: string, type: 'success' | 'error' | 'info') => void
}) {
  const [query, setQuery] = useState('')
  const [activeChips, setActiveChips] = useState<string[]>([])
  const [searchResults, setSearchResults] = useState<Product[]>([])
  const [hasSearched, setHasSearched] = useState(false)
  const trendingSearches = ['Dresses', 'Blazers', 'Coats', 'Denim', 'Knitwear', 'Shoes']
  const recentSearches = ['Oversized Blazer', 'Silk Dress', 'Wool Coat']
  const filterChips = ['Women', 'Men', 'Under ₹5000', 'New Arrivals', 'Sale']

  const toggleChip = (chip: string) => {
    setActiveChips(prev =>
      prev.includes(chip) ? prev.filter(c => c !== chip) : [...prev, chip]
    )
  }

  const handleSearch = () => {
    if (query.trim()) {
      const q = query.toLowerCase()
      const results = products.filter(p => p.name.toLowerCase().includes(q))
      setSearchResults(results)
      setHasSearched(true)
    } else {
      setSearchResults([])
      setHasSearched(false)
    }
  }

  const handleClear = () => {
    setQuery('')
    setSearchResults([])
    setHasSearched(false)
  }

  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: theme.bg, overflowY: 'auto', paddingBottom: 80 }}>
      {/* Pull-to-Refresh Indicator */}
      <PullRefreshIndicator />

      <div style={{ padding: '16px 16px 0' }}>
        {/* Search Input */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          border: `1.5px solid ${theme.border}`, borderRadius: 16, padding: '13px 18px',
          marginBottom: 24, transition: 'box-shadow 0.2s, border-color 0.2s',
          backgroundColor: theme.surface, boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        }}>
          <Icons.Search size={18} color={theme.textSecondary} />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleSearch() }}
            placeholder="Search for products, brands..."
            className="search-input-focus"
            style={{
              flex: 1, border: 'none', outline: 'none', fontSize: 14, height: 22,
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              backgroundColor: 'transparent', color: theme.text,
            }}
          />
          <div onClick={() => { showToast('Voice search coming soon!', 'info') }} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(203,184,157,0.12)', transition: 'background-color 0.2s' }}>
            <Icons.Mic size={16} color="#CBB89D" />
          </div>
          {query && <div onClick={handleClear} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: 11, color: '#8B7355', fontWeight: 600, fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}>Clear</span>
            <Icons.X size={16} color={theme.textSecondary} />
          </div>}
        </div>

        {/* Search Results */}
        {hasSearched ? (
          <div>
            <div style={{
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 12,
            }}>
              {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} for &ldquo;{query}&rdquo;
            </div>
            {searchResults.length === 0 ? (
              /* No results empty state */
              <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                padding: '48px 0', gap: 16,
              }}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke={theme.border} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M8 11h6"/>
                </svg>
                <div style={{
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                  fontSize: 14, color: theme.textSecondary,
                }}>No products found</div>
                <div style={{
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                  fontSize: 12, color: theme.textSecondary,
                }}>Try searching for something else</div>
                <button onClick={handleClear} style={{
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                  padding: '10px 24px', backgroundColor: theme.text, color: theme.bg,
                  border: 'none', borderRadius: 24, fontSize: 12, fontWeight: 600,
                  cursor: 'pointer', marginTop: 8,
                }}>Clear Search</button>
              </div>
            ) : (
              <div style={{
                display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12,
              }}>
                {searchResults.map(p => {
                  const isWished = wishlist.includes(p.id)
                  return (
                    <div key={p.id} className="listing-card-item" onClick={() => onSelectProduct(p)} style={{ cursor: 'pointer', borderRadius: 12 }}>
                      <div style={{
                        width: '100%', aspectRatio: '3/4', borderRadius: 12, overflow: 'hidden',
                        position: 'relative', backgroundColor: theme.surface, marginBottom: 8,
                        boxShadow: theme.shadow,
                      }}>
                        <img src={ASSET(p.image)} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        {p.badge && (
                          <div style={{
                            position: 'absolute', top: 6, left: 6,
                            background: p.badge === 'NEW' ? 'linear-gradient(135deg, #111111, #333333)' : p.badge === 'BESTSELLER' ? 'linear-gradient(135deg, #CBB89D, #D9C6B0)' : p.badge === 'PREMIUM' ? 'linear-gradient(135deg, #1a1a2e, #2d2d44)' : 'linear-gradient(135deg, #E53E3E, #C53030)',
                            color: '#FFF', fontSize: 10, fontWeight: 700, padding: '4px 10px', borderRadius: 6,
                            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                            letterSpacing: 0.5,
                            boxShadow: '0 2px 4px rgba(0,0,0,0.12)',
                          }}>{p.badge}</div>
                        )}
                        <div onClick={e => { e.stopPropagation(); toggleWishlist(p.id) }} style={{
                          position: 'absolute', top: 6, right: 6, width: 26, height: 26,
                          borderRadius: 13, backgroundColor: 'rgba(255,255,255,0.92)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          cursor: 'pointer',
                          boxShadow: '0 2px 4px rgba(0,0,0,0.06)',
                        }}>
                          <Icons.Heart size={13} color={isWished ? '#E53E3E' : '#999'} filled={isWished} />
                        </div>
                        {/* Gradient overlay */}
                        <div style={{
                          position: 'absolute', bottom: 0, left: 0, right: 0, height: 30,
                          background: 'linear-gradient(transparent, rgba(0,0,0,0.06))',
                          pointerEvents: 'none',
                        }} />
                      </div>
                      <div style={{
                        fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                        fontSize: 11, fontWeight: 700, color: theme.text, marginBottom: 2,
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                        letterSpacing: 0.3,
                      }}>{p.name}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        {p.originalPrice ? (
                          <span className="price-tag-discount" style={{ fontSize: 10, padding: '1px 6px' }}>
                            <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 700, color: '#E53E3E' }}>{formatPrice(p.price)}</span>
                            <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 8, color: theme.textSecondary, textDecoration: 'line-through' }}>{formatPrice(p.originalPrice)}</span>
                          </span>
                        ) : (
                          <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 600, color: theme.text }}>{formatPrice(p.price)}</span>
                        )}
                      </div>
                      <RatingStars rating={p.rating} size={9} />
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        ) : (
          <>
            {/* Trending Searches */}
            <div style={{ marginBottom: 24 }}>
              <div style={{
                fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 12,
              }}>Trending Searches</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {trendingSearches.map(t => (
                  <div key={t} onClick={() => { setQuery(t); handleSearch() }} style={{
                    fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                    padding: '8px 16px', borderRadius: 20, fontSize: 12, fontWeight: 500,
                    backgroundColor: theme.chipBg, color: theme.chipText, cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}>{t}</div>
                ))}
              </div>
            </div>

            {/* Recent Searches */}
            <div style={{ marginBottom: 24 }}>
              <div style={{
                fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 12,
              }}>Recent Searches</div>
              {recentSearches.map(s => (
                <div key={s} onClick={() => { setQuery(s); handleSearch() }} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '10px 0', borderBottom: `1px solid ${theme.border}`, cursor: 'pointer',
                }}>
                  <Icons.Clock size={16} color={theme.textSecondary} />
                  <span style={{
                    fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                    fontSize: 13, color: theme.textSecondary,
                  }}>{s}</span>
                </div>
              ))}
            </div>

            {/* Filter Chips */}
            <div>
              <div style={{
                fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 12,
              }}>Quick Filters</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {filterChips.map(chip => {
                  const active = activeChips.includes(chip)
                  return (
                    <div key={chip} onClick={() => toggleChip(chip)} style={{
                      fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                      padding: '8px 16px', borderRadius: 20, fontSize: 12, fontWeight: 500,
                      backgroundColor: active ? theme.text : theme.chipBg,
                      color: active ? theme.bg : theme.chipText,
                      cursor: 'pointer', transition: 'all 0.2s',
                    }}>{chip}</div>
                  )
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

// ─── 4. PRODUCT LISTING SCREEN ─────────────────────────────────────────────
function ListingScreen({ onSelectProduct, onBack, wishlist, toggleWishlist, theme, showFilterModal, setShowFilterModal, onQuickAdd }: {
  onSelectProduct: (p: Product) => void; onBack: () => void
  wishlist: number[]; toggleWishlist: (id: number) => void; theme: ThemeType
  showFilterModal: 'filter' | 'sort' | null; setShowFilterModal: (v: 'filter' | 'sort' | null) => void
  onQuickAdd: (product: Product, size: string) => void
}) {
  const [sortBy, setSortBy] = useState<string>('popularity')
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['women'])
  const [selectedPriceRange, setSelectedPriceRange] = useState('all')
  const [quickAddProduct, setQuickAddProduct] = useState<Product | null>(null)
  const [quickAddSize, setQuickAddSize] = useState<string>('')

  let filteredProducts = products.filter(p => {
    if (!selectedCategories.includes(p.category)) return false
    if (selectedPriceRange === 'under3k' && p.price >= 3000) return false
    if (selectedPriceRange === '3k-5k' && (p.price < 3000 || p.price > 5000)) return false
    if (selectedPriceRange === '5k-10k' && (p.price < 5000 || p.price > 10000)) return false
    if (selectedPriceRange === 'above10k' && p.price < 10000) return false
    return true
  })

  // Apply sorting
  if (sortBy === 'price-low') filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price)
  else if (sortBy === 'price-high') filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price)
  else if (sortBy === 'rating') filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating)
  else if (sortBy === 'newest') filteredProducts = [...filteredProducts].sort((a, b) => (b.badge === 'NEW' ? 1 : 0) - (a.badge === 'NEW' ? 1 : 0))
  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: theme.bg, overflowY: 'auto', paddingBottom: 80 }}>
      {/* Pull-to-Refresh Indicator */}
      <PullRefreshIndicator />

      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
        borderBottom: `1px solid ${theme.border}`, position: 'sticky', top: 0,
        backgroundColor: theme.bg, zIndex: 50,
      }}>
        <div onClick={onBack} style={{ cursor: 'pointer' }}><Icons.ArrowLeft size={20} color={theme.text} /></div>
        <div style={{
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          fontSize: 16, fontWeight: 600, color: theme.text,
        }}>{selectedCategories.length === 1 ? (selectedCategories[0] === 'women' ? "Women's Collection" : selectedCategories[0] === 'men' ? "Men's Collection" : "Kids' Collection") : selectedCategories.length === 3 ? 'All Collections' : selectedCategories.map(c => c === 'women' ? 'Women' : c === 'men' ? 'Men' : 'Kids').join(' & ') + ' Collection'}</div>
      </div>

      {/* Breadcrumb */}
      <div style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 6 }}>
        <span className="breadcrumb-link" style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, color: theme.textSecondary, fontWeight: 400 }}>Home</span>
        <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, color: theme.border }}>&gt;</span>
        <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, color: theme.text, fontWeight: 600 }}>{selectedCategories.length === 1 ? (selectedCategories[0] === 'women' ? "Women's Collection" : selectedCategories[0] === 'men' ? "Men's Collection" : "Kids' Collection") : 'All Collections'}</span>
      </div>

      {/* Filter/Sort Bar */}
      <div style={{
        display: 'flex', gap: 10, padding: '12px 16px',
        borderBottom: `1px solid ${theme.border}`, position: 'sticky', top: 52,
        backgroundColor: theme.bg, zIndex: 40,
      }}>
        <div onClick={() => setShowFilterModal('filter')} style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '6px 14px', borderRadius: 20, border: `1px solid ${theme.border}`,
          cursor: 'pointer', fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          fontSize: 12, fontWeight: 500, color: theme.text,
        }}>
          <Icons.Filter size={14} color={theme.text} /> Filter
        </div>
        <div onClick={() => setShowFilterModal('sort')} style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '6px 14px', borderRadius: 20, border: `1px solid ${theme.border}`,
          cursor: 'pointer', fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          fontSize: 12, fontWeight: 500, color: theme.text,
        }}>
          <Icons.Sort size={14} color={theme.text} /> Sort
        </div>
        <div style={{
          marginLeft: 'auto', fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          fontSize: 11, color: theme.textSecondary, alignSelf: 'center',
        }}>{filteredProducts.length} items{sortBy !== 'popularity' ? ` · ${sortBy === 'price-low' ? 'Price ↑' : sortBy === 'price-high' ? 'Price ↓' : sortBy === 'rating' ? 'Top Rated' : sortBy === 'newest' ? 'Newest' : ''}` : ''}{selectedPriceRange !== 'all' ? ' · Filtered' : ''}</div>
      </div>

      {/* Product Grid */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12,
        padding: 16,
      }}>
        {filteredProducts.map(p => {
          const isWished = wishlist.includes(p.id)
          return (
            <div key={p.id} className="listing-card-item" onClick={() => onSelectProduct(p)} style={{ cursor: 'pointer', borderRadius: 12 }}>
              <div style={{
                width: '100%', aspectRatio: '3/4', borderRadius: 12, overflow: 'hidden',
                position: 'relative', backgroundColor: theme.surface, marginBottom: 8,
                boxShadow: theme.shadow,
              }}>
                <img src={ASSET(p.image)} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                {/* Gradient overlay */}
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0, height: 30,
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.06))',
                  pointerEvents: 'none',
                }} />
                {p.badge && (
                  <div style={{
                    position: 'absolute', top: 6, left: 6,
                    background: p.badge === 'NEW' ? 'linear-gradient(135deg, #111111, #333333)' : p.badge === 'BESTSELLER' ? 'linear-gradient(135deg, #CBB89D, #D9C6B0)' : p.badge === 'PREMIUM' ? 'linear-gradient(135deg, #1a1a2e, #2d2d44)' : 'linear-gradient(135deg, #E53E3E, #C53030)',
                    color: '#FFF', fontSize: 10, fontWeight: 700, padding: '4px 10px', borderRadius: 6,
                    fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                    letterSpacing: 0.5,
                    boxShadow: '0 2px 4px rgba(0,0,0,0.12)',
                  }}>{p.badge}</div>
                )}
                <div onClick={e => { e.stopPropagation(); toggleWishlist(p.id) }} style={{
                  position: 'absolute', top: 6, right: 6, width: 26, height: 26,
                  borderRadius: 13, backgroundColor: 'rgba(255,255,255,0.92)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.06)',
                }}>
                  <Icons.Heart size={13} color={isWished ? '#E53E3E' : '#999'} filled={isWished} />
                </div>
                {/* Quick Add button */}
                <div onClick={e => { e.stopPropagation(); setQuickAddProduct(p); setQuickAddSize('') }} className="quick-add-float" style={{
                  position: 'absolute', bottom: 8, right: 8, width: 28, height: 28,
                  borderRadius: 14, backgroundColor: theme.text,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', opacity: 0, transform: 'translateY(4px)',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                }}>
                  <Icons.Plus size={14} color={theme.bg} />
                </div>
              </div>
              <div style={{
                fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                fontSize: 11, fontWeight: 700, color: theme.text, marginBottom: 2,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                letterSpacing: 0.3,
              }}>{p.name}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                {p.originalPrice ? (
                  <span className="price-tag-discount" style={{ fontSize: 10, padding: '1px 6px' }}>
                    <span style={{
                      fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                      fontSize: 12, fontWeight: 700, color: '#E53E3E',
                    }}>{formatPrice(p.price)}</span>
                    <span style={{
                      fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                      fontSize: 8, color: theme.textSecondary, textDecoration: 'line-through',
                    }}>{formatPrice(p.originalPrice)}</span>
                  </span>
                ) : (
                  <span style={{
                    fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                    fontSize: 12, fontWeight: 600, color: theme.text,
                  }}>{formatPrice(p.price)}</span>
                )}
              </div>
              <RatingStars rating={p.rating} size={9} />
            </div>
          )
        })}
      </div>

      {/* Filter/Sort Modal */}
      {showFilterModal && <FilterSortModal type={showFilterModal} theme={theme} onClose={() => setShowFilterModal(null)} onApply={(sort) => { if(sort) setSortBy(sort); setShowFilterModal(null) }} selectedCategories={selectedCategories} setSelectedCategories={setSelectedCategories} selectedPriceRange={selectedPriceRange} setSelectedPriceRange={setSelectedPriceRange} selectedSort={sortBy} setSelectedSort={setSortBy} />}

      {/* Quick Add Size Selector Popup */}
      {quickAddProduct && (
        <div onClick={() => setQuickAddProduct(null)} style={{
          position: 'absolute', inset: 0, zIndex: 250,
          backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'flex-end',
        }}>
          <div onClick={e => e.stopPropagation()} className="mini-popup-appear" style={{
            width: '100%', backgroundColor: theme.bg, borderRadius: '20px 20px 0 0',
            padding: '20px 16px 32px',
          }}>
            <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 16, fontWeight: 700, color: theme.text, marginBottom: 4 }}>Quick Add</div>
            <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 13, fontWeight: 600, color: theme.text, marginBottom: 16 }}>{quickAddProduct.name} — {formatPrice(quickAddProduct.price)}</div>
            <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 600, color: theme.textSecondary, marginBottom: 8 }}>Select Size</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              {quickAddProduct.sizes.map(s => (
                <div key={s} onClick={() => { setQuickAddSize(s); onQuickAdd(quickAddProduct, s); setQuickAddProduct(null) }} style={{
                  padding: '10px 20px', borderRadius: 10, cursor: 'pointer',
                  backgroundColor: quickAddSize === s ? theme.text : theme.surface,
                  color: quickAddSize === s ? theme.bg : theme.text,
                  border: `1px solid ${theme.border}`,
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                  fontSize: 13, fontWeight: 500, transition: 'all 0.2s',
                }}>{s}</div>
              ))}
            </div>
            <div onClick={() => setQuickAddProduct(null)} style={{
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 12, color: theme.textSecondary, cursor: 'pointer', textAlign: 'center',
            }}>Cancel</div>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── 5. PRODUCT DETAIL SCREEN ──────────────────────────────────────────────
function ProductDetailScreen({ product, onBack, onAddToCart, onGoToCart, wishlist, toggleWishlist, theme, onShowReviews, onShowSizeGuide, onShare, onShowImageZoom, onSelectProduct }: {
  product: Product; onBack: () => void; onAddToCart: (p: Product, color: string, size: string) => void
  onGoToCart: () => void
  wishlist: number[]; toggleWishlist: (id: number) => void; theme: ThemeType
  onShowReviews: () => void; onShowSizeGuide: () => void; onShare: () => void; onShowImageZoom: () => void; onSelectProduct: (p: Product) => void
}) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0])
  const [addedAnim, setAddedAnim] = useState(false)
  const [activeSlide, setActiveSlide] = useState(0)
  const [qty, setQty] = useState(1)
  const [showFabricCare, setShowFabricCare] = useState(false)
  const [showFitInfo, setShowFitInfo] = useState(false)
  const isWished = wishlist.includes(product.id)
  const galleryRef = useRef<HTMLDivElement>(null)

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      onAddToCart(product, selectedColor, selectedSize)
    }
    setAddedAnim(true)
    setQty(1)
    onGoToCart()
  }

  const similar = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 3)

  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: theme.bg, overflowY: 'auto', paddingBottom: 80 }}>
      {/* Header */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 50, backgroundColor: theme.bg,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '14px 16px',
      }}>
        <div onClick={onBack} style={{ cursor: 'pointer', width: 36, height: 36, borderRadius: 18, backgroundColor: theme.surface, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icons.ArrowLeft size={18} color={theme.text} />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div onClick={onShare} style={{
            cursor: 'pointer', width: 36, height: 36, borderRadius: 18,
            backgroundColor: theme.surface, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icons.Share size={18} color={theme.text} />
          </div>
          <div onClick={() => toggleWishlist(product.id)} style={{
            cursor: 'pointer', width: 36, height: 36, borderRadius: 18,
            backgroundColor: theme.surface, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icons.Heart size={18} color={isWished ? '#E53E3E' : theme.text} filled={isWished} />
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div style={{ padding: '4px 16px 8px', display: 'flex', alignItems: 'center', gap: 6 }}>
        <span className="breadcrumb-link" style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, color: theme.textSecondary, fontWeight: 400 }}>Home</span>
        <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, color: theme.border }}>&gt;</span>
        <span className="breadcrumb-link" style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, color: theme.textSecondary, fontWeight: 400 }}>Women&apos;s Collection</span>
        <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, color: theme.border }}>&gt;</span>
        <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, color: theme.text, fontWeight: 600 }}>{product.name}</span>
      </div>

      {/* Image Gallery */}
      <div ref={galleryRef} onScroll={() => {
        if (galleryRef.current) {
          const scrollLeft = galleryRef.current.scrollLeft
          const width = galleryRef.current.offsetWidth
          const newSlide = Math.round(scrollLeft / width)
          if (newSlide !== activeSlide) setActiveSlide(newSlide)
        }
      }} className="gallery-scroll" style={{
        display: 'flex', overflowX: 'auto', scrollSnapType: 'x mandatory',
        gap: 0, marginBottom: 16, position: 'relative',
      }}>
          {/* Left Arrow */}
          <div onClick={() => { if (galleryRef.current) galleryRef.current.scrollBy({ left: -galleryRef.current.offsetWidth, behavior: 'smooth' }) }} style={{
            position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', zIndex: 10,
            width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.85)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)', backdropFilter: 'blur(4px)',
          }}>
            <Icons.ArrowLeft size={16} color="#111" />
          </div>
          {/* Right Arrow */}
          <div onClick={() => { if (galleryRef.current) galleryRef.current.scrollBy({ left: galleryRef.current.offsetWidth, behavior: 'smooth' }) }} style={{
            position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', zIndex: 10,
            width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.85)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)', backdropFilter: 'blur(4px)',
          }}>
            <Icons.ArrowRight size={16} color="#111" />
          </div>
        {[0, 1, 2].map(i => (
          <div key={i} onClick={onShowImageZoom} style={{
            flex: '0 0 100%', scrollSnapAlign: 'start',
            height: 400, backgroundColor: theme.surface, position: 'relative', cursor: 'zoom-in',
          }}>
            <img src={ASSET(product.image)} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            {/* Slide number indicator */}
            <div style={{
              position: 'absolute', top: 12, right: 12,
              backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: 10, padding: '2px 8px',
              fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, fontWeight: 500, color: '#FFF',
              backdropFilter: 'blur(4px)',
            }}>{i + 1}/3</div>
            {/* Floating product info on first slide */}
            {i === 0 && (
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                padding: '12px 16px',
                background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
              }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 16, fontWeight: 700, color: '#FFFFFF', textShadow: '0 1px 4px rgba(0,0,0,0.3)' }}>{product.name}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                    <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>{formatPrice(product.price)}</span>
                    {product.originalPrice && (
                      <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.7)', textDecoration: 'line-through' }}>{formatPrice(product.originalPrice)}</span>
                    )}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                  <Icons.Star size={12} filled color="#FBBF24" />
                  <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, fontWeight: 600, color: '#FFFFFF' }}>{product.rating}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Dots - interactive */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 12 }}>
        {[0, 1, 2].map(i => (
          <div key={i} onClick={() => {
            if (galleryRef.current) {
              galleryRef.current.scrollTo({ left: i * galleryRef.current.offsetWidth, behavior: 'smooth' })
              setActiveSlide(i)
            }
          }} style={{
            width: i === activeSlide ? 24 : 8, height: i === activeSlide ? 8 : 8,
            borderRadius: i === activeSlide ? 4 : 4,
            backgroundColor: i === activeSlide ? theme.text : theme.border,
            transition: 'all 0.3s ease',
            cursor: 'pointer',
          }} />
        ))}
      </div>

      {/* Separator between gallery and info */}
      <div style={{ height: 1, backgroundColor: theme.border, margin: '0 16px', opacity: 0.5 }} />

      <div style={{ padding: '0 16px' }}>
        {/* Title & Price */}
        <div style={{
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          fontSize: 22, fontWeight: 600, color: theme.text, marginBottom: 8,
          letterSpacing: 0.3,
        }}>{product.name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <span style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 18, fontWeight: 700, color: theme.text,
          }}>{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span style={{
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 14, color: theme.textSecondary, textDecoration: 'line-through',
            }}>{formatPrice(product.originalPrice)}</span>
          )}
          {product.originalPrice && (
            <span style={{
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 12, fontWeight: 600, color: '#E53E3E',
            }}>{Math.round((1 - product.price / product.originalPrice) * 100)}% OFF</span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 20 }}>
          <RatingStars rating={product.rating} size={14} />
          <span onClick={onShowReviews} style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 12, color: '#8B7355', cursor: 'pointer', fontWeight: 500,
            textDecoration: 'underline', textUnderlineOffset: 2,
          }}>{product.rating} ({product.reviews} reviews)</span>
        </div>

        {/* Select Color */}
        <div style={{ marginBottom: 20 }}>
          <div style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 13, fontWeight: 600, color: theme.text, marginBottom: 10,
          }}>Select Color</div>
          <div style={{ display: 'flex', gap: 10 }}>
            {product.colors.map(c => (
              <div key={c} onClick={() => setSelectedColor(c)} style={{
                width: 36, height: 36, borderRadius: 18,
                backgroundColor: c, cursor: 'pointer',
                border: selectedColor === c ? `3px solid ${theme.text}` : `2.5px solid ${theme.border}`,
                transition: 'all 0.2s',
                boxShadow: c === '#FFFFFF' ? 'inset 0 0 0 1px #E0E0E0' : 'none',
                transform: selectedColor === c ? 'scale(1.1)' : 'scale(1)',
              }} />
            ))}
          </div>
        </div>

        {/* Select Size */}
        <div style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 13, fontWeight: 600, color: theme.text,
            }}>Select Size</div>
            <div onClick={onShowSizeGuide} style={{
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 11, fontWeight: 600, color: '#8B7355', cursor: 'pointer',
              textDecoration: 'underline', textUnderlineOffset: 2,
              display: 'flex', alignItems: 'center', gap: 4,
            }}>
              <Icons.Ruler size={12} color="#8B7355" />
              Size Guide
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {product.sizes.map(s => (
              <div key={s} onClick={() => setSelectedSize(s)} style={{
                width: 48, height: 48, borderRadius: 10,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                fontSize: 12, fontWeight: 500, cursor: 'pointer',
                backgroundColor: selectedSize === s ? theme.text : theme.surface,
                color: selectedSize === s ? theme.bg : theme.text,
                border: selectedSize === s ? 'none' : `1px solid ${theme.border}`,
                transition: 'all 0.2s',
              }}>{s}</div>
            ))}
          </div>
          {/* Stock indicator */}
          <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#22C55E' }} />
            <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, color: '#22C55E', fontWeight: 500 }}>In Stock</span>
            <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, color: theme.textSecondary }}>• Only 3 left at this price</span>
          </div>
        </div>

        {/* Delivery Estimate */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20,
          padding: '10px 14px', backgroundColor: theme.surface, borderRadius: 10,
          border: `1px solid ${theme.border}`,
        }}>
          <Icons.Truck size={16} color="#22C55E" />
          <div>
            <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, fontWeight: 600, color: '#22C55E' }}>Estimated Delivery</div>
            <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, color: theme.textSecondary }}>Dec 28 - Jan 1 • FREE over ₹5,000</div>
          </div>
        </div>

        {/* Description */}
        <div style={{ marginBottom: 24 }}>
          <div style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 13, fontWeight: 600, color: theme.text, marginBottom: 8,
          }}>Description</div>
          <div style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 13, color: theme.textSecondary, lineHeight: 1.8,
          }}>
            Crafted with premium materials for a luxurious feel. This {product.name.toLowerCase()} features a contemporary design that blends seamlessly with your wardrobe. Perfect for both casual and formal occasions.
          </div>
        </div>

        {/* Fabric & Care - Collapsible */}
        <div style={{ marginBottom: 24 }}>
          <div onClick={() => setShowFabricCare(!showFabricCare)} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            cursor: 'pointer', padding: '10px 0', borderBottom: `1px solid ${theme.border}`,
          }}>
            <div style={{
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 14, fontWeight: 600, color: theme.text,
            }}>Fabric & Care</div>
            <div style={{ transition: 'transform 0.3s', transform: showFabricCare ? 'rotate(180deg)' : 'rotate(0deg)' }}>
              <Icons.ChevronRight size={16} color={theme.text} />
            </div>
          </div>
          {showFabricCare && (
            <div style={{ paddingTop: 8 }}>
              {[
                { label: 'Material', value: '100% Premium Wool' },
                { label: 'Lining', value: 'Silk Satin' },
                { label: 'Care', value: 'Dry Clean Only' },
                { label: 'Origin', value: 'Imported' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, padding: '4px 0' }}>
                  <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 13, color: theme.textSecondary, minWidth: 60 }}>{item.label}</span>
                  <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 13, color: theme.text, fontWeight: 500 }}>{item.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Fit & Model Info - Collapsible */}
        <div style={{ marginBottom: 24 }}>
          <div onClick={() => setShowFitInfo(!showFitInfo)} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            cursor: 'pointer', padding: '10px 0', borderBottom: `1px solid ${theme.border}`,
          }}>
            <div style={{
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 14, fontWeight: 600, color: theme.text,
            }}>Fit & Model Info</div>
            <div style={{ transition: 'transform 0.3s', transform: showFitInfo ? 'rotate(180deg)' : 'rotate(0deg)' }}>
              <Icons.ChevronRight size={16} color={theme.text} />
            </div>
          </div>
          {showFitInfo && (
            <div style={{ paddingTop: 8 }}>
              {[
                { label: 'Fit', value: 'Regular Fit' },
                { label: 'Model Size', value: 'Model wears size S' },
                { label: 'Model Height', value: '5\'9" / 175cm' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, padding: '4px 0' }}>
                  <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 13, color: theme.textSecondary, minWidth: 80 }}>{item.label}</span>
                  <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 13, color: theme.text, fontWeight: 500 }}>{item.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Divider above Similar Products */}
        <div style={{ height: 1, backgroundColor: theme.border, margin: '0 0 20px', opacity: 0.5 }} />

        {/* Similar Products */}
        <div style={{ marginBottom: 24 }}>
          <div style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 12,
          }}>Similar Products</div>
          <div className="product-carousel mini-product-carousel" style={{ display: 'flex', gap: 12, overflowX: 'auto' }}>
            {similar.map(p => (
              <div key={p.id} style={{ flex: '0 0 120px' }}>
                <div style={{
                  width: '100%', aspectRatio: '120 / 150', borderRadius: 10, overflow: 'hidden',
                  marginBottom: 6, backgroundColor: theme.surface,
                }}>
                  <img src={ASSET(p.image)} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                  fontSize: 10, fontWeight: 500, color: theme.text,
                }}>{p.name}</div>
                <div style={{
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                  fontSize: 11, fontWeight: 600, color: theme.text,
                }}>{formatPrice(p.price)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Complete the Look */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <div style={{
              width: 24, height: 24, borderRadius: 12,
              background: 'linear-gradient(135deg, #CBB89D, #D9C6B0)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icons.Sparkles size={12} color="#FFFFFF" />
            </div>
            <div style={{
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 14, fontWeight: 600, color: theme.text,
            }}>Complete the Look</div>
          </div>
          <div className="product-carousel mini-product-carousel" style={{ display: 'flex', gap: 10, overflowX: 'auto' }}>
            {products.filter(p => p.id !== product.id).slice(0, 3).map(p => (
              <div key={p.id} onClick={() => { onSelectProduct(p) }} style={{ flex: '0 0 100px', cursor: 'pointer' }}>
                <div style={{
                  width: '100%', aspectRatio: '100 / 125', borderRadius: 10, overflow: 'hidden',
                  marginBottom: 6, backgroundColor: theme.surface,
                  border: `1px solid ${theme.border}`,
                }}>
                  <img src={ASSET(p.image)} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                  fontSize: 10, fontWeight: 600, color: theme.text, marginBottom: 2,
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 100,
                }}>{p.name}</div>
                <div style={{
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                  fontSize: 10, fontWeight: 600, color: '#CBB89D',
                }}>{formatPrice(p.price)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fixed Bottom Bar */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '12px 16px', backgroundColor: theme.bg,
        borderTop: `1px solid ${theme.border}`, zIndex: 100,
        display: 'flex', gap: 12, alignItems: 'center',
      }}>
        {/* Quantity Selector */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          backgroundColor: theme.surface, borderRadius: 10, padding: '4px 8px',
          border: `1px solid ${theme.border}`,
        }}>
          <div onClick={() => setQty(q => Math.max(1, q - 1))} style={{ cursor: 'pointer', padding: 4 }}>
            <Icons.Minus size={14} color={theme.text} />
          </div>
          <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 14, fontWeight: 600, color: theme.text, minWidth: 20, textAlign: 'center' }}>{qty}</span>
          <div onClick={() => setQty(q => q + 1)} style={{ cursor: 'pointer', padding: 4 }}>
            <Icons.Plus size={14} color={theme.text} />
          </div>
        </div>
        <button onClick={handleAdd} className={`${addedAnim ? 'btn-pulse' : 'btn-shimmer btn-ripple'} btn-press`} style={{
          flex: 1, padding: '15px 0', border: 'none', borderRadius: 12,
          background: addedAnim ? 'linear-gradient(135deg, #22C55E, #16A34A)' : `linear-gradient(135deg, ${theme.text}, ${darkModeHelper(theme, '#444444', '#333333')})`,
          color: theme.bg, fontSize: 14, fontWeight: 700,
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          cursor: 'pointer', transition: 'all 0.3s',
          transform: addedAnim ? 'scale(1.02)' : 'scale(1)',
          boxShadow: addedAnim ? '0 6px 20px rgba(34,197,94,0.3)' : '0 6px 20px rgba(0,0,0,0.2)',
          letterSpacing: 1.5,
        }}>
          {addedAnim ? '✓ Added to Cart' : 'ADD TO CART'}
        </button>
      </div>
    </div>
  )
}

// ─── 6. CART SCREEN ────────────────────────────────────────────────────────
function CartScreen({ cart, onUpdateQty, onRemove, onNavigate, onApplyCoupon, theme, couponApplied, couponDiscount }: {
  cart: CartItem[]; onUpdateQty: (idx: number, qty: number) => void
  onRemove: (idx: number) => void; onNavigate: (s: string) => void
  onApplyCoupon: (code: string) => void; theme: ThemeType
  couponApplied: string; couponDiscount: number
}) {
  const [coupon, setCoupon] = useState('')
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const discount = cart.reduce((sum, item) => {
    if (item.product.originalPrice) {
      return sum + (item.product.originalPrice - item.product.price) * item.quantity
    }
    return sum
  }, 0)
  const couponAmount = couponApplied === 'FIRST50' ? Math.min(couponDiscount, subtotal - discount) : Math.round((subtotal - discount) * couponDiscount / 100)
  const delivery = subtotal > 5000 ? 0 : 199
  const total = subtotal - discount - couponAmount + delivery

  return (
    <div className="cart-screen" style={{
      width: '100%', height: '100%', backgroundColor: theme.bg,
      overflowY: 'auto', overflowX: 'hidden',
      paddingBottom: 'calc(180px + env(safe-area-inset-bottom))',
    }}>
      {/* Pull-to-Refresh Indicator */}
      <PullRefreshIndicator />

      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 16px', borderBottom: `1px solid ${theme.border}`,
      }}>
        <div style={{
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          fontSize: 18, fontWeight: 600, color: theme.text,
        }}>Shopping Cart</div>
        <div style={{
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          fontSize: 12, color: theme.textSecondary,
        }}>{cart.length} item{cart.length !== 1 ? 's' : ''}</div>
      </div>

      {cart.length === 0 ? (
        /* Improved empty state with shopping bag SVG */
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          height: '60%', gap: 16,
        }}>
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke={theme.border} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          <div style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 16, fontWeight: 600, color: theme.textSecondary,
          }}>Your cart is empty</div>
          <div style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 12, color: theme.textSecondary,
          }}>Looks like you haven&apos;t added anything yet</div>
          <button onClick={() => onNavigate('home')} style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            padding: '10px 24px', backgroundColor: theme.text, color: theme.bg,
            border: 'none', borderRadius: 24, fontSize: 12, fontWeight: 600,
            cursor: 'pointer', marginTop: 8,
          }}>Start Shopping</button>
        </div>
      ) : (
        <>
          {/* Cart Items */}
          <div style={{ padding: 16 }}>
            {/* Swipe hint */}
            <div className="cart-swipe-hint" style={{
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 10, color: theme.textSecondary, textAlign: 'center',
              marginBottom: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
            }}>
              <span>←</span> Swipe or tap ✕ to remove items
            </div>
            {cart.map((item, idx) => (
              <div key={idx} style={{
                display: 'flex', gap: 12, marginBottom: 16,
                paddingBottom: 16, borderBottom: `1.5px solid ${theme.border}`,
                backgroundColor: theme.cardBg, borderRadius: 12, padding: 12,
                boxShadow: '0 4px 20px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.5)',
                border: '1px solid rgba(0,0,0,0.04)',
              }}>
                <div style={{
                  width: 80, height: 100, borderRadius: 10, overflow: 'hidden',
                  backgroundColor: theme.surface, flexShrink: 0,
                }}>
                  <img src={ASSET(item.product.image)} alt={item.product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{
                      fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                      fontSize: 13, fontWeight: 600, color: theme.text, marginBottom: 2,
                    }}>{item.product.name}</div>
                    <div style={{
                      fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                      fontSize: 11, color: theme.textSecondary,
                    }}>Size: {item.size} • Color: <span style={{
                      display: 'inline-block', width: 10, height: 10, borderRadius: 5,
                      backgroundColor: item.color, verticalAlign: 'middle', border: `1px solid ${theme.border}`,
                    }} /></div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{
                      fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                      fontSize: 14, fontWeight: 600, color: theme.text,
                    }}>{formatPrice(item.product.price * item.quantity)}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div onClick={() => onUpdateQty(idx, item.quantity - 1)} style={{
                        width: 28, height: 28, borderRadius: 6,
                        border: `1px solid ${theme.border}`, display: 'flex',
                        alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', backgroundColor: theme.surface,
                      }}><Icons.Minus size={12} color={theme.text} /></div>
                      <span style={{
                        fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                        fontSize: 13, fontWeight: 600, color: theme.text, minWidth: 16, textAlign: 'center',
                      }}>{item.quantity}</span>
                      <div onClick={() => onUpdateQty(idx, item.quantity + 1)} style={{
                        width: 28, height: 28, borderRadius: 6,
                        border: `1px solid ${theme.border}`, display: 'flex',
                        alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', backgroundColor: theme.surface,
                      }}><Icons.Plus size={12} color={theme.text} /></div>
                    </div>
                  </div>
                </div>
                <div onClick={() => onRemove(idx)} style={{ cursor: 'pointer', alignSelf: 'flex-start', padding: 4, width: 28, height: 28, borderRadius: 14, backgroundColor: '#FEE2E2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icons.X size={14} color="#E53E3E" />
                </div>
              </div>
            ))}
          </div>

          {/* Gift Wrapping */}
          <div style={{ padding: '0 16px 12px' }}>
            <div className="smooth-theme-transition" style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '12px 14px', backgroundColor: theme.surface, borderRadius: 12,
              border: `1px solid ${theme.border}`,
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 10, background: 'linear-gradient(135deg, #CBB89D, #D9C6B0)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icons.Gift size={16} color="#FFFFFF" />
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 600, color: theme.text }}>Gift Wrapping</div>
                  <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, color: theme.textSecondary }}>Add premium gift wrap — ₹149</div>
                </div>
              </div>
              <div style={{
                width: 42, height: 24, borderRadius: 12, backgroundColor: theme.border,
                position: 'relative', cursor: 'pointer', transition: 'background-color 0.3s',
              }}>
                <div style={{
                  width: 20, height: 20, borderRadius: 10, backgroundColor: '#FFFFFF',
                  position: 'absolute', top: 2, left: 2,
                  boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
                  transition: 'transform 0.3s ease',
                }} />
              </div>
            </div>
          </div>

          {/* Estimated Delivery */}
          <div style={{ padding: '0 16px 12px' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '10px 14px', backgroundColor: 'rgba(34,197,94,0.06)', borderRadius: 10,
              border: '1px solid rgba(34,197,94,0.15)',
            }}>
              <Icons.Truck size={16} color="#22C55E" />
              <div>
                <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, fontWeight: 600, color: '#22C55E' }}>Estimated Delivery: Jan 2-4</span>
                <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, color: theme.textSecondary, marginLeft: 6 }}>Free over ₹5,000</span>
              </div>
            </div>
          </div>

          {/* Coupon */}
          <div style={{ padding: '0 16px 16px' }}>
            {couponApplied ? (
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '10px 14px', backgroundColor: 'rgba(34,197,94,0.08)', borderRadius: 10,
                border: '1px solid rgba(34,197,94,0.2)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Icons.CheckCircle size={16} color="#22C55E" />
                  <div>
                    <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 600, color: '#22C55E' }}>{couponApplied} applied</div>
                    <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, color: theme.textSecondary }}>You saved {formatPrice(couponAmount)}</div>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  value={coupon}
                  onChange={e => setCoupon(e.target.value)}
                  placeholder="Try ZARA10 or FIRST50"
                  style={{
                    flex: 1, padding: '10px 14px', border: `1px solid ${theme.border}`,
                    borderRadius: 10, fontSize: 12,
                    fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                    outline: 'none', backgroundColor: theme.inputBg, color: theme.text,
                  }}
                />
                <button onClick={() => onApplyCoupon(coupon)} className="btn-press" style={{
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                  padding: '10px 20px', backgroundColor: theme.text, color: theme.bg,
                  border: 'none', borderRadius: 10, fontSize: 12, fontWeight: 600,
                  cursor: 'pointer',
                }}>Apply</button>
              </div>
            )}
          </div>

          {/* Promo Code Suggestions */}
          {!couponApplied && (
            <div style={{ padding: '0 16px 12px' }}>
              <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, fontWeight: 600, color: theme.textSecondary, marginBottom: 8 }}>Suggested Coupons</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {[
                  { code: 'ZARA10', desc: '10% off' },
                  { code: 'FASHION20', desc: '20% off' },
                  { code: 'FIRST50', desc: '₹50 off' },
                ].map(c => (
                  <div key={c.code} onClick={() => { setCoupon(c.code); onApplyCoupon(c.code) }} style={{
                    padding: '6px 12px', borderRadius: 16, fontSize: 10, fontWeight: 600,
                    fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                    backgroundColor: theme.surface, color: theme.text, cursor: 'pointer',
                    border: `1px solid ${theme.border}`, transition: 'all 0.2s',
                    display: 'flex', alignItems: 'center', gap: 4,
                  }}>
                    <span>{c.code}</span>
                    <span style={{ color: '#22C55E', fontWeight: 500 }}>- {c.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Price Breakdown */}
          <div style={{ padding: '0 16px 16px' }}>
            <div style={{
              backgroundColor: theme.surface, borderRadius: 12, padding: 16,
              boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
            }}>
              {[
                { label: 'Subtotal', value: formatPrice(subtotal) },
                { label: 'Discount', value: `- ${formatPrice(discount)}`, color: '#22C55E' },
                ...(couponApplied ? [{ label: `Coupon (${couponApplied})`, value: `- ${formatPrice(couponAmount)}`, color: '#22C55E' }] : []),
                { label: 'Delivery', value: delivery === 0 ? 'FREE' : formatPrice(delivery), color: delivery === 0 ? '#22C55E' : undefined },
              ].map((row, i) => (
                <div key={i} style={{
                  display: 'flex', justifyContent: 'space-between', marginBottom: 8,
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                  fontSize: 12,
                }}>
                  <span style={{ color: theme.textSecondary, fontWeight: 500 }}>{row.label}</span>
                  <span style={{ fontWeight: 500, color: row.color || theme.text }}>{row.value}</span>
                </div>
              ))}
              <div style={{
                borderTop: `1px solid ${theme.border}`, paddingTop: 10, marginTop: 4,
                display: 'flex', justifyContent: 'space-between',
                fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: theme.text }}>Total</span>
                <span style={{ fontSize: 16, fontWeight: 700, color: theme.text }}>{formatPrice(total)}</span>
              </div>
            </div>

            {/* Loyalty Points */}
            <div style={{
              marginTop: 12, padding: '10px 14px', borderRadius: 10,
              backgroundColor: 'rgba(203,184,157,0.08)', border: '1px solid rgba(203,184,157,0.2)',
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <span style={{ fontSize: 18 }}>⭐</span>
              <div>
                <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, fontWeight: 600, color: '#CBB89D' }}>You'll earn {Math.round(total / 10)} points</div>
                <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 9, color: theme.textSecondary }}>Redeem points on your next purchase</div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Fixed Bottom */}
      {cart.length > 0 && (
        <div className="cart-checkout-bar" style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '12px 16px', backgroundColor: theme.bg,
          borderTop: `1px solid ${theme.border}`, zIndex: 100,
        }}>
          <button onClick={() => onNavigate('checkout')} className="btn-press btn-ripple" style={{
            width: '100%', padding: '15px 0', border: 'none', borderRadius: 12,
            background: `linear-gradient(135deg, ${theme.text}, ${darkModeHelper(theme, '#444444', '#333333')})`,
            color: theme.bg, fontSize: 14, fontWeight: 700,
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            cursor: 'pointer',
            boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
            letterSpacing: 1,
          }}>CHECKOUT • {formatPrice(total)}</button>
        </div>
      )}
    </div>
  )
}

// ─── 7. CHECKOUT SCREEN ────────────────────────────────────────────────────
function CheckoutScreen({ onNavigate, onBack, cart, theme, onEditAddress }: {
  onNavigate: (s: string) => void; onBack: () => void; cart: CartItem[]; theme: ThemeType; onEditAddress: () => void
}) {
  const [deliveryMethod, setDeliveryMethod] = useState('standard')
  const [giftWrap, setGiftWrap] = useState(false)
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const delivery = deliveryMethod === 'express' ? 199 : 0
  const total = subtotal + delivery + (giftWrap ? 99 : 0)

  const steps = ['Address', 'Delivery', 'Payment']

  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: theme.bg, overflowY: 'auto', paddingBottom: 100 }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
        borderBottom: `1px solid ${theme.border}`,
      }}>
        <div onClick={onBack} style={{ cursor: 'pointer' }}><Icons.ArrowLeft size={20} color={theme.text} /></div>
        <div style={{
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          fontSize: 16, fontWeight: 600, color: theme.text,
        }}>Checkout</div>
      </div>

      {/* Progress Stepper */}
      <div style={{ padding: '20px 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0 }}>
        {steps.map((s, i) => (
          <React.Fragment key={s}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <div style={{
                width: 28, height: 28, borderRadius: 14,
                backgroundColor: i <= 0 ? theme.text : theme.border,
                color: i <= 0 ? theme.bg : theme.textSecondary,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 600,
                fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              }}>{i < 0 ? '✓' : i + 1}</div>
              <span style={{
                fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                fontSize: 10, color: i <= 0 ? theme.text : theme.textSecondary, fontWeight: i <= 0 ? 600 : 400,
              }}>{s}</span>
            </div>
            {i < steps.length - 1 && (
              <div style={{
                width: 40, height: 2, backgroundColor: i < 0 ? theme.text : theme.border,
                margin: '0 8px', marginBottom: 18,
              }} />
            )}
          </React.Fragment>
        ))}
      </div>

      <div style={{ padding: '0 16px' }}>
        {/* Address Card */}
        <div style={{
          backgroundColor: theme.surface, borderRadius: 12, padding: 16, marginBottom: 20,
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Icons.MapPin size={16} color={theme.text} />
              <span style={{
                fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                fontSize: 13, fontWeight: 600, color: theme.text,
              }}>Delivery Address</span>
            </div>
            <div onClick={onEditAddress} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icons.Edit size={14} color="#CBB89D" />
            </div>
          </div>
          <div style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 12, color: theme.textSecondary, lineHeight: 1.6,
          }}>
            <strong style={{ color: theme.text }}>Priya Sharma</strong><br />
            42, Jubilee Hills, Road No. 10<br />
            Hyderabad, Telangana 500033<br />
            +91 98765 43210
          </div>
        </div>

        {/* Delivery Method */}
        <div style={{ marginBottom: 20 }}>
          <div style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 13, fontWeight: 600, color: theme.text, marginBottom: 10,
          }}>Delivery Method</div>
          {[
            { id: 'standard', label: 'Standard Delivery', sub: '5-7 business days', price: 'FREE' },
            { id: 'express', label: 'Express Delivery', sub: '2-3 business days', price: '₹199' },
          ].map(m => (
            <div key={m.id} onClick={() => setDeliveryMethod(m.id)} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '14px 16px', borderRadius: 10, marginBottom: 8,
              border: deliveryMethod === m.id ? `1.5px solid ${theme.text}` : `1px solid ${theme.border}`,
              cursor: 'pointer', transition: 'all 0.2s',
              backgroundColor: deliveryMethod === m.id ? theme.surface : theme.bg,
            }}>
              <div style={{
                width: 18, height: 18, borderRadius: 9,
                border: deliveryMethod === m.id ? `5px solid ${theme.text}` : '2px solid #CCC',
                transition: 'all 0.2s',
              }} />
              <div style={{ flex: 1 }}>
                <div style={{
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                  fontSize: 12, fontWeight: 500, color: theme.text,
                }}>{m.label}</div>
                <div style={{
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                  fontSize: 10, color: theme.textSecondary,
                }}>{m.sub}</div>
              </div>
              <span style={{
                fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                fontSize: 12, fontWeight: 600, color: m.price === 'FREE' ? '#22C55E' : theme.text,
              }}>{m.price}</span>
            </div>
          ))}
        </div>

        {/* Gift Wrapping */}
        <div style={{
          marginBottom: 20, padding: '14px 16px', backgroundColor: theme.surface, borderRadius: 12,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          border: `1px solid ${theme.border}`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 20 }}>🎁</span>
            <div>
              <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 600, color: theme.text }}>Gift Wrapping</div>
              <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, color: theme.textSecondary }}>Add premium gift wrap for ₹99</div>
            </div>
          </div>
          <div onClick={() => setGiftWrap(!giftWrap)} style={{
            width: 44, height: 24, borderRadius: 12,
            backgroundColor: giftWrap ? theme.text : '#E0E0E0',
            position: 'relative', transition: 'all 0.3s', cursor: 'pointer',
          }}>
            <div style={{
              width: 20, height: 20, borderRadius: 10,
              backgroundColor: '#FFF', position: 'absolute',
              top: 2, left: giftWrap ? 22 : 2,
              transition: 'all 0.3s',
              boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
            }} />
          </div>
        </div>

        {/* Order Summary */}
        <div style={{
          backgroundColor: theme.surface, borderRadius: 12, padding: 16, marginBottom: 20,
        }}>
          <div style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 13, fontWeight: 600, color: theme.text, marginBottom: 12,
          }}>Order Summary</div>
          {cart.map((item, i) => (
            <div key={i} style={{
              display: 'flex', justifyContent: 'space-between', marginBottom: 6,
              fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11,
            }}>
              <span style={{ color: theme.textSecondary }}>{item.product.name} × {item.quantity}</span>
              <span style={{ fontWeight: 500, color: theme.text }}>{formatPrice(item.product.price * item.quantity)}</span>
            </div>
          ))}
          <div style={{
            borderTop: `1px solid ${theme.border}`, marginTop: 8, paddingTop: 8,
            display: 'flex', justifyContent: 'space-between',
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: theme.text }}>Total</span>
            <span style={{ fontSize: 15, fontWeight: 700, color: theme.text }}>{formatPrice(total)}</span>
          </div>
        </div>
      </div>

      {/* Fixed Bottom */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '12px 16px', backgroundColor: theme.bg,
        borderTop: `1px solid ${theme.border}`, zIndex: 100,
      }}>
        <button onClick={() => onNavigate('payment')} className="btn-press btn-ripple" style={{
          width: '100%', padding: '15px 0', border: 'none', borderRadius: 12,
          background: `linear-gradient(135deg, ${theme.text}, ${darkModeHelper(theme, '#444444', '#333333')})`,
          color: theme.bg, fontSize: 14, fontWeight: 700,
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          cursor: 'pointer',
          boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
          letterSpacing: 1,
        }}>CONTINUE TO PAYMENT</button>
      </div>
    </div>
  )
}

// ─── 8. PAYMENT SCREEN ─────────────────────────────────────────────────────
function PaymentScreen({ onNavigate, onBack, total, theme }: {
  onNavigate: (s: string) => void; onBack: () => void; total: number; theme: ThemeType
}) {
  const [selected, setSelected] = useState('upi')
  const options = [
    { id: 'upi', label: 'UPI', desc: 'GPay • PhonePe • Paytm', icon: '📱' },
    { id: 'card', label: 'Credit/Debit Card', desc: 'Visa, Mastercard, Rupay', icon: '💳' },
    { id: 'wallet', label: 'Wallet', desc: 'Paytm Wallet • Amazon Pay', icon: '👛' },
    { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive', icon: '💵' },
  ]

  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: theme.bg, overflowY: 'auto', paddingBottom: 100 }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
        borderBottom: `1px solid ${theme.border}`,
      }}>
        <div onClick={onBack} style={{ cursor: 'pointer' }}><Icons.ArrowLeft size={20} color={theme.text} /></div>
        <div style={{
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          fontSize: 16, fontWeight: 600, color: theme.text,
        }}>Payment</div>
      </div>

      <div style={{ padding: 16 }}>
        {/* Payment Options */}
        <div style={{
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          fontSize: 13, fontWeight: 600, color: theme.text, marginBottom: 12,
        }}>Select Payment Method</div>
        {options.map(opt => (
          <div key={opt.id} onClick={() => setSelected(opt.id)} style={{
            display: 'flex', alignItems: 'center', gap: 14,
            padding: '14px 16px', borderRadius: 12, marginBottom: 10,
            backgroundColor: selected === opt.id ? theme.text : theme.surface,
            cursor: 'pointer', transition: 'all 0.2s',
            boxShadow: selected === opt.id ? 'none' : '0 2px 8px rgba(0,0,0,0.04)',
          }}>
            <span style={{ fontSize: 20 }}>{opt.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{
                fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                fontSize: 13, fontWeight: 600,
                color: selected === opt.id ? theme.bg : theme.text,
              }}>{opt.label}</div>
              <div style={{
                fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                fontSize: 10,
                color: selected === opt.id ? 'rgba(255,255,255,0.7)' : theme.textSecondary,
              }}>{opt.desc}</div>
            </div>
            <div style={{
              width: 18, height: 18, borderRadius: 9,
              border: selected === opt.id ? `2.5px solid ${theme.bg}` : '2px solid #CCC',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {selected === opt.id && <div style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: theme.bg }} />}
            </div>
          </div>
        ))}

        {/* Security Badge */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          marginTop: 20, padding: '12px 0',
        }}>
          <Icons.Shield size={16} color="#22C55E" />
          <span style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 11, color: '#22C55E', fontWeight: 500,
          }}>100% Secure Payment</span>
        </div>
      </div>

      {/* Fixed Bottom */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '12px 16px', backgroundColor: theme.bg,
        borderTop: `1px solid ${theme.border}`, zIndex: 100,
      }}>
        <button onClick={() => onNavigate('success')} className="btn-press btn-ripple" style={{
          width: '100%', padding: '15px 0', border: 'none', borderRadius: 12,
          background: `linear-gradient(135deg, ${theme.text}, ${darkModeHelper(theme, '#444444', '#333333')})`,
          color: theme.bg, fontSize: 14, fontWeight: 700,
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          cursor: 'pointer',
          boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
          letterSpacing: 1,
        }}>PAY {formatPrice(total)}</button>
      </div>
    </div>
  )
}

// ─── 9. ORDER SUCCESS SCREEN ───────────────────────────────────────────────
function OrderSuccessScreen({ onNavigate, theme }: { onNavigate: (s: string) => void; theme: ThemeType }) {
  const [showCheck, setShowCheck] = useState(false)
  useEffect(() => {
    setTimeout(() => setShowCheck(true), 300)
  }, [])

  // Fix: Generate order ID once with useMemo
  const orderId = useMemo(() => 'ZR-' + 'A7F3K2', [])

  // NOTE: Keep SplashScreen render deterministic to avoid hydration mismatches.
  // The splash sparkle positions MUST NOT use Math.random() during SSR/initial render.

  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: theme.bg, overflowY: 'auto', paddingBottom: 32 }}>
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: '32px 16px',
      }}>
        {/* Green Check + Confetti */}
        <div style={{ position: 'relative', marginBottom: 20 }}>
          {showCheck && <div className="confetti-container">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="confetti-particle" style={{
                left: `${10 + i * 7}%`,
                animationDelay: `${i * 0.08}s`,
                backgroundColor: ['#CBB89D', '#D9C6B0', '#22C55E', '#E53E3E', '#FBBF24', '#8B7355'][i % 6],
              }} />
            ))}
          </div>}
          <div style={{
            width: 80, height: 80, borderRadius: 40,
            backgroundColor: '#22C55E',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(34,197,94,0.3)',
            animation: showCheck ? 'successBounce 0.6s ease forwards' : 'none',
            transform: showCheck ? 'scale(1)' : 'scale(0)',
            opacity: showCheck ? 1 : 0,
          }}>
            <Icons.Check size={40} color="#FFFFFF" />
          </div>
        </div>

        <div style={{
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          fontSize: 20, fontWeight: 700, color: theme.text, marginBottom: 6, textAlign: 'center',
        }}>Order Placed Successfully!</div>
        <div style={{
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          fontSize: 12, color: theme.textSecondary, marginBottom: 24,
        }}>Order ID: {orderId}</div>

        {/* Tracking Timeline */}
        <div style={{
          width: '100%', backgroundColor: theme.surface, borderRadius: 12,
          padding: 20, marginBottom: 20,
        }}>
          <div style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 13, fontWeight: 600, color: theme.text, marginBottom: 16,
          }}>Order Tracking</div>
          {[
            { label: 'Order Confirmed', active: true, time: '9:42 AM' },
            { label: 'Processing', active: true, time: '9:45 AM' },
            { label: 'Shipped', active: false, time: 'Est. Tomorrow' },
            { label: 'Delivered', active: false, time: 'Est. Jan 2' },
          ].map((step, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: i < 3 ? 16 : 0 }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{
                  width: 12, height: 12, borderRadius: 6,
                  backgroundColor: step.active ? '#22C55E' : theme.border,
                  border: step.active ? 'none' : '2px solid #CCC',
                }} />
                {i < 3 && <div style={{
                  width: 2, height: 20, backgroundColor: step.active ? '#22C55E' : theme.border,
                }} />}
              </div>
              <div style={{ flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                  fontSize: 12, color: step.active ? theme.text : theme.textSecondary,
                  fontWeight: step.active ? 500 : 400,
                }}>{step.label}</span>
                <span style={{
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                  fontSize: 10, color: theme.textSecondary,
                }}>{step.time}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Delivery Animation */}
        <div style={{
          width: '100%', padding: '16px 20px', backgroundColor: theme.surface, borderRadius: 12,
          marginBottom: 20, overflow: 'hidden', position: 'relative',
        }}>
          <div className="delivery-truck" style={{
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <svg width="40" height="28" viewBox="0 0 40 28" fill="none">
              <rect x="0" y="8" width="24" height="16" rx="2" fill={theme.text} opacity="0.9"/>
              <path d="M24 14h8l6 8v2H24V14z" fill={theme.text} opacity="0.7"/>
              <circle cx="8" cy="25" r="3" fill="#CBB89D"/>
              <circle cx="32" cy="25" r="3" fill="#CBB89D"/>
            </svg>
            <div>
              <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 600, color: theme.text }}>On the way!</div>
              <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, color: theme.textSecondary }}>Estimated: Dec 28 - Jan 1</div>
            </div>
          </div>
          {/* Road line */}
          <div style={{
            position: 'absolute', bottom: 8, left: 0, right: 0, height: 2,
            background: `repeating-linear-gradient(90deg, ${theme.border} 0px, ${theme.border} 8px, transparent 8px, transparent 14px)`,
          }} />
        </div>

        {/* Delivery Truck Animation */}
        <div style={{ width: '100%', height: 36, position: 'relative', overflow: 'hidden', marginBottom: 16 }}>
          <div className="delivery-truck-anim" style={{ position: 'absolute', top: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
            <Icons.Truck size={22} color="#22C55E" />
            <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, fontWeight: 600, color: '#22C55E', whiteSpace: 'nowrap' }}>On the way!</div>
          </div>
        </div>

        {/* Estimated Delivery */}
        <div style={{
          padding: '10px 14px', backgroundColor: theme.surface, borderRadius: 10,
          border: `1px solid ${theme.border}`, marginBottom: 20, textAlign: 'center',
        }}>
          <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, color: theme.textSecondary, marginBottom: 2 }}>Estimated Delivery</div>
          <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 14, fontWeight: 700, color: theme.text }}>Dec 28 - Jan 1, 2025</div>
        </div>

        {/* Success Illustration */}
        <div style={{
          width: '100%', height: 140, borderRadius: 12, overflow: 'hidden',
          marginBottom: 24,
        }}>
          <img src={ASSET('success')} alt="Success" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

        {/* Buttons */}
        <button style={{
          width: '100%', padding: '14px 0', border: `2px solid ${theme.text}`, borderRadius: 12,
          backgroundColor: 'transparent', color: theme.text, fontSize: 13, fontWeight: 600,
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          cursor: 'pointer', marginBottom: 10,
        }}>Track Order</button>
        <button onClick={() => onNavigate('home')} className="btn-press btn-ripple" style={{
          width: '100%', padding: '14px 0', border: 'none', borderRadius: 12,
          background: `linear-gradient(135deg, ${theme.text}, #333333)`,
          color: theme.bg, fontSize: 13, fontWeight: 600,
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          cursor: 'pointer', letterSpacing: 0.5,
        }}>Continue Shopping</button>
      </div>
    </div>
  )
}

// ─── 10. PROFILE SCREEN ────────────────────────────────────────────────────
function ProfileScreen({ onNavigate, theme, darkMode, setDarkMode, wishlistCount }: { onNavigate: (s: string) => void; theme: ThemeType; darkMode: boolean; setDarkMode: (v: boolean) => void; wishlistCount: number }) {
  const menuItems = [
    { label: 'My Orders', icon: Icons.Package, screen: 'orders' },
    { label: 'Wishlist', icon: Icons.Heart, screen: 'wishlist' },
    { label: 'Store Locator', icon: Icons.MapPin, screen: 'stores' },
    { label: 'Settings', icon: Icons.Settings, screen: 'home' },
    { label: 'Help & Support', icon: Icons.HelpCircle, screen: 'home' },
    { label: 'Refer & Earn', icon: Icons.Gift, screen: 'home' },
  ]

  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: theme.bg, overflowY: 'auto', paddingBottom: 80 }}>
      {/* Profile Header */}
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: '32px 16px 24', backgroundColor: theme.surface,
      }}>
        <div style={{ position: 'relative', marginBottom: 14 }}>
          <div style={{
            width: 88, height: 88, borderRadius: 44,
            background: 'linear-gradient(135deg, #CBB89D, #D9C6B0)',
            padding: 3,
          }}>
            <div style={{
              width: '100%', height: '100%', borderRadius: '50%',
              backgroundColor: '#E0D5C8',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 28, fontWeight: 600, color: '#FFF',
            }}>SR</div>
          </div>
          <div style={{
            position: 'absolute', bottom: 0, right: 0,
            width: 26, height: 26, borderRadius: 13,
            backgroundColor: theme.text, display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            border: `2px solid ${theme.bg}`,
          }}>
            <Icons.Camera size={12} color="#FFF" />
          </div>
        </div>
        <div style={{
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          fontSize: 18, fontWeight: 600, color: theme.text, marginBottom: 2,
        }}>SADIK RAZA</div>
        <div style={{
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          fontSize: 12, color: theme.textSecondary,
        }}>sadik.raza@email.com</div>
        {/* Gold Member Badge */}
        <div style={{
          marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '4px 12px', borderRadius: 20,
          background: 'linear-gradient(135deg, #CBB89D, #D9C6B0)',
          boxShadow: '0 2px 8px rgba(203,184,157,0.3)',
        }}>
          <Icons.Gift size={12} color="#FFFFFF" />
          <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 9, fontWeight: 700, color: '#FFFFFF', letterSpacing: 1, textTransform: 'uppercase' }}>Gold Member</span>
        </div>

        {/* Profile Stats */}
        <div style={{
          display: 'flex', justifyContent: 'space-around', width: '100%', marginTop: 20,
          padding: '14px 0', backgroundColor: darkModeHelper(theme, 'rgba(255,255,255,0.04)', 'rgba(203,184,157,0.08)'),
          borderRadius: 14, border: `1px solid ${darkModeHelper(theme, 'rgba(255,255,255,0.06)', 'rgba(203,184,157,0.15)')}`,
        }}>
          {[
            { label: 'Orders', value: '12', icon: Icons.Package },
            { label: 'Wishlist', value: String(wishlistCount), icon: Icons.Heart },
            { label: 'Points', value: '1,240', icon: Icons.Sparkles },
          ].map((stat, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, flex: 1, position: 'relative' }}>
              {i > 0 && <div style={{ position: 'absolute', left: 0, top: 4, bottom: 4, width: 1, backgroundColor: theme.border }} />}
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                backgroundColor: darkModeHelper(theme, 'rgba(255,255,255,0.06)', 'rgba(203,184,157,0.12)'),
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 2,
              }}>
                <stat.icon size={16} color="#CBB89D" />
              </div>
              <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 16, fontWeight: 700, color: theme.text }}>{stat.value}</span>
              <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 9, color: theme.textSecondary, fontWeight: 500 }}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Zara Club Loyalty Card */}
      <div style={{ padding: '0 16px 8px', marginTop: 4 }}>
        <div style={{
          background: 'linear-gradient(135deg, #111111 0%, #222222 40%, #1a1a1a 70%, #111111 100%)',
          borderRadius: 16, padding: '18px 20px', position: 'relative', overflow: 'hidden',
          border: '1px solid rgba(203,184,157,0.25)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
        }}>
          <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: 50, background: 'rgba(203,184,157,0.08)' }} />
          <div style={{ position: 'absolute', bottom: -30, left: -30, width: 80, height: 80, borderRadius: 40, background: 'rgba(203,184,157,0.05)' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
            <div>
              <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, fontWeight: 700, color: '#CBB89D', letterSpacing: 2, marginBottom: 4 }}>ZARA CLUB</div>
              <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 16, fontWeight: 600, color: '#FFFFFF' }}>Sadik Raza</div>
            </div>
            <div style={{
              padding: '4px 10px', borderRadius: 12,
              background: 'linear-gradient(135deg, #CBB89D, #D9C6B0)',
              fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 9, fontWeight: 700, color: '#111111', letterSpacing: 0.5,
            }}>GOLD</div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 9, color: 'rgba(255,255,255,0.5)', letterSpacing: 0.3, marginBottom: 2 }}>REWARD POINTS</div>
              <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 22, fontWeight: 700, color: '#CBB89D' }}>2,450</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 9, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>550 pts to Platinum</div>
              <div style={{ width: 100, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.1)' }}>
                <div style={{ width: '72%', height: '100%', background: 'linear-gradient(90deg, #CBB89D, #D9C6B0)', borderRadius: 2 }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div style={{ padding: '8px 16px' }}>
        {menuItems.map((item, i) => (
          <div key={i} onClick={() => onNavigate(item.screen)} style={{
            display: 'flex', alignItems: 'center', gap: 14,
            padding: '14px 0', borderBottom: `1px solid ${theme.border}`,
            cursor: 'pointer',
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              backgroundColor: theme.surface,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            }}>
              <item.icon size={18} color={theme.text} />
            </div>
            <span style={{
              flex: 1,
              fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              fontSize: 13, fontWeight: 500, color: theme.text,
            }}>{item.label}</span>
            <Icons.ChevronRight size={16} color={theme.textSecondary} />
          </div>
        ))}

        {/* Dark Mode Toggle */}
        <div onClick={() => setDarkMode(!darkMode)} style={{
          display: 'flex', alignItems: 'center', gap: 14,
          padding: '14px 0', borderBottom: `1px solid ${theme.border}`,
          cursor: 'pointer',
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            backgroundColor: theme.surface,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {darkMode ? (
              <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#FFD700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            ) : (
              <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={theme.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            )}
          </div>
          <span style={{
            flex: 1,
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 13, fontWeight: 500, color: theme.text,
          }}>Dark Mode</span>
          <div style={{
            width: 44, height: 24, borderRadius: 12,
            backgroundColor: darkMode ? theme.text : '#E0E0E0',
            position: 'relative', transition: 'all 0.3s',
          }}>
            <div style={{
              width: 20, height: 20, borderRadius: 10,
              backgroundColor: '#FFF', position: 'absolute',
              top: 2, left: darkMode ? 22 : 2,
              transition: 'all 0.3s',
              boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
            }} />
          </div>
        </div>
      </div>

      {/* Refer & Earn Banner */}
      <div style={{ padding: '0 16px 8px' }}>
        <div style={{
          background: 'linear-gradient(135deg, #111111, #222222)', borderRadius: 14, padding: '16px 18px',
          display: 'flex', alignItems: 'center', gap: 14, position: 'relative', overflow: 'hidden',
          border: '1px solid rgba(203,184,157,0.2)',
          boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
        }}>
          <div style={{ position: 'absolute', right: -10, top: -10, width: 60, height: 60, borderRadius: 30, background: 'rgba(203,184,157,0.06)' }} />
          <div style={{
            width: 42, height: 42, borderRadius: 12,
            background: 'linear-gradient(135deg, #CBB89D, #D9C6B0)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <Icons.Gift size={20} color="#FFFFFF" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 13, fontWeight: 600, color: '#FFFFFF', marginBottom: 2 }}>Refer & Earn ₹500</div>
            <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, color: 'rgba(255,255,255,0.6)' }}>Share with friends, earn rewards</div>
          </div>
          <Icons.ChevronRight size={18} color="#CBB89D" />
        </div>
      </div>

      {/* Logout */}
      <div style={{ padding: '24px 16px' }}>
        <button style={{
          width: '100%', padding: '12px 0', border: '1.5px solid #E53E3E',
          borderRadius: 12, backgroundColor: 'transparent', color: '#E53E3E',
          fontSize: 13, fontWeight: 600,
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          cursor: 'pointer',
          boxShadow: '0 0 12px rgba(229,62,62,0.15)',
        }}>Logout</button>
      </div>
    </div>
  )
}

// ─── 11. WISHLIST SCREEN ───────────────────────────────────────────────────
function WishlistScreen({ onBack, onSelectProduct, wishlist, toggleWishlist, theme, onMoveToCart }: {
  onBack: () => void
  onSelectProduct: (p: Product) => void
  wishlist: number[]
  toggleWishlist: (id: number) => void
  theme: ThemeType
  onMoveToCart: (p: Product) => void
}) {
  const wishlisted = products.filter(p => wishlist.includes(p.id))

  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: theme.bg, overflowY: 'auto', paddingBottom: 80 }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
        borderBottom: `1px solid ${theme.border}`, position: 'sticky', top: 0,
        backgroundColor: theme.bg, zIndex: 50,
      }}>
        <div onClick={onBack} style={{ cursor: 'pointer' }}><Icons.ArrowLeft size={20} color={theme.text} /></div>
        <div style={{
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          fontSize: 16, fontWeight: 600, color: theme.text,
        }}>My Wishlist</div>
        <div style={{
          marginLeft: 'auto', fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          fontSize: 12, color: theme.textSecondary,
        }}>{wishlisted.length} item{wishlisted.length !== 1 ? 's' : ''}</div>
        {/* Share Wishlist Button */}
        {wishlisted.length > 0 && (
          <div onClick={() => { if (typeof window !== 'undefined') { navigator.clipboard?.writeText('Check out my Zara wishlist!'); } }} style={{
            cursor: 'pointer', width: 32, height: 32, borderRadius: 16,
            backgroundColor: theme.surface, display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: `1px solid ${theme.border}`,
          }}>
            <Icons.Share size={16} color={theme.textSecondary} />
          </div>
        )}
      </div>

      {wishlisted.length === 0 ? (
        /* Empty state with heart illustration */
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          height: '60%', gap: 16,
        }}>
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke={theme.border} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
          </svg>
          <div style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 16, fontWeight: 600, color: theme.textSecondary,
          }}>Your wishlist is empty</div>
          <div style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: 12, color: theme.textSecondary,
          }}>Save items you love for later</div>
          <button onClick={onBack} style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            padding: '10px 24px', backgroundColor: theme.text, color: theme.bg,
            border: 'none', borderRadius: 24, fontSize: 12, fontWeight: 600,
            cursor: 'pointer', marginTop: 8,
          }}>Start Shopping</button>
        </div>
      ) : (
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12,
          padding: 16,
        }}>
          {wishlisted.map(p => (
            <div key={p.id} className="listing-card-item" onClick={() => onSelectProduct(p)} style={{ cursor: 'pointer', borderRadius: 12 }}>
              <div style={{
                width: '100%', aspectRatio: '3/4', borderRadius: 12, overflow: 'hidden',
                position: 'relative', backgroundColor: theme.surface, marginBottom: 8,
                boxShadow: theme.shadow,
              }}>
                <img src={ASSET(p.image)} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                {/* Gradient overlay */}
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0, height: 30,
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.06))',
                  pointerEvents: 'none',
                }} />
                {p.badge && (
                  <div style={{
                    position: 'absolute', top: 6, left: 6,
                    background: p.badge === 'NEW' ? 'linear-gradient(135deg, #111111, #333333)' : p.badge === 'BESTSELLER' ? 'linear-gradient(135deg, #CBB89D, #D9C6B0)' : p.badge === 'PREMIUM' ? 'linear-gradient(135deg, #1a1a2e, #2d2d44)' : 'linear-gradient(135deg, #E53E3E, #C53030)',
                    color: '#FFF', fontSize: 10, fontWeight: 700, padding: '4px 10px', borderRadius: 6,
                    fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                    letterSpacing: 0.5,
                    boxShadow: '0 2px 4px rgba(0,0,0,0.12)',
                  }}>{p.badge}</div>
                )}
                {/* Heart to remove from wishlist */}
                <div onClick={e => { e.stopPropagation(); toggleWishlist(p.id) }} style={{
                  position: 'absolute', top: 6, right: 6, width: 26, height: 26,
                  borderRadius: 13, backgroundColor: 'rgba(255,255,255,0.92)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.06)',
                }}>
                  <Icons.Heart size={13} color="#E53E3E" filled />
                </div>
              </div>
              <div style={{
                fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                fontSize: 11, fontWeight: 700, color: theme.text, marginBottom: 2,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                letterSpacing: 0.3,
              }}>{p.name}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                {p.originalPrice ? (
                  <span className="price-tag-discount" style={{ fontSize: 10, padding: '1px 6px' }}>
                    <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 700, color: '#E53E3E' }}>{formatPrice(p.price)}</span>
                    <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 8, color: theme.textSecondary, textDecoration: 'line-through' }}>{formatPrice(p.originalPrice)}</span>
                  </span>
                ) : (
                  <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 600, color: theme.text }}>{formatPrice(p.price)}</span>
                )}
              </div>
              <RatingStars rating={p.rating} size={9} />
              <button onClick={e => { e.stopPropagation(); onMoveToCart(p) }} style={{
                width: '100%', padding: '6px 0', border: `1px solid ${theme.text}`, borderRadius: 8,
                backgroundColor: 'transparent', color: theme.text, fontSize: 10, fontWeight: 600,
                fontFamily: 'var(--font-poppins), Poppins, sans-serif', cursor: 'pointer', marginTop: 6,
                transition: 'all 0.2s',
              }}>Add to Cart</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── REVIEWS MODAL ──────────────────────────────────────────────────────────
function ReviewsModal({ product, theme, onClose, showToast }: { product: Product; theme: ThemeType; onClose: () => void; showToast: (message: string, type: 'success' | 'error' | 'info') => void }) {
  const [showWriteReview, setShowWriteReview] = useState(false)
  const [reviewRating, setReviewRating] = useState(0)
  const [reviewText, setReviewText] = useState('')
  const starBreakdown = [5, 4, 3, 2, 1]
  const avgRating = product.rating

  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, zIndex: 250,
      backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'flex-end',
    }}>
      <div onClick={e => e.stopPropagation()} className="modal-slide-up" style={{
        width: '100%', maxHeight: '85%', backgroundColor: theme.bg,
        borderRadius: '20px 20px 0 0', overflow: 'hidden', display: 'flex', flexDirection: 'column',
      }}>
        {/* Header */}
        <div style={{ padding: '20px 16px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${theme.border}` }}>
          <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 16, fontWeight: 600, color: theme.text }}>Reviews & Ratings</div>
          <div onClick={onClose} style={{ cursor: 'pointer' }}><Icons.X size={20} color={theme.text} /></div>
        </div>

        <div style={{ overflowY: 'auto', flex: 1, padding: '16px' }}>
          {/* Rating Summary */}
          <div style={{ display: 'flex', gap: 20, marginBottom: 20, alignItems: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 40, fontWeight: 700, color: theme.text, lineHeight: 1 }}>{avgRating}</div>
              <RatingStars rating={avgRating} size={14} />
              <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, color: theme.textSecondary, marginTop: 4 }}>{product.reviews} reviews</div>
            </div>
            <div style={{ flex: 1 }}>
              {starBreakdown.map(star => {
                const pct = star === 5 ? 55 : star === 4 ? 28 : star === 3 ? 10 : star === 2 ? 4 : 3
                return (
                  <div key={star} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                    <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, color: theme.textSecondary, width: 14 }}>{star}★</span>
                    <div style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: theme.surface, overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', borderRadius: 3, backgroundColor: '#FBBF24' }} />
                    </div>
                    <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 9, color: theme.textSecondary, width: 24 }}>{pct}%</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Reviews List */}
          {mockReviews.map(review => (
            <div key={review.id} style={{ padding: '14px 0', borderTop: `1px solid ${theme.border}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <div style={{
                  width: 34, height: 34, borderRadius: 17, backgroundColor: theme.surface,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, fontWeight: 600, color: theme.text,
                }}>{review.initials}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 600, color: theme.text }}>{review.name}</div>
                  <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, color: theme.textSecondary }}>{review.date}</div>
                </div>
                <RatingStars rating={review.rating} size={10} />
              </div>
              <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, color: theme.textSecondary, lineHeight: 1.6, marginBottom: 8 }}>{review.text}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
                <Icons.ThumbUp size={12} color={theme.textSecondary} />
                <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, color: theme.textSecondary }}>Helpful ({review.helpful})</span>
              </div>
            </div>
          ))}

          {/* Write Review Button / Form */}
          {showWriteReview ? (
            <div style={{ marginTop: 12, padding: 16, backgroundColor: theme.surface, borderRadius: 12, border: `1px solid ${theme.border}` }}>
              <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 12 }}>Write Your Review</div>
              {/* Star Rating Selector */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                {[1, 2, 3, 4, 5].map(s => (
                  <div key={s} onClick={() => setReviewRating(s)} style={{ cursor: 'pointer', transition: 'transform 0.2s', transform: reviewRating >= s ? 'scale(1.15)' : 'scale(1)' }}>
                    <Icons.Star size={24} color={reviewRating >= s ? '#FBBF24' : theme.border} filled={reviewRating >= s} />
                  </div>
                ))}
              </div>
              {/* Review Text */}
              <textarea
                value={reviewText}
                onChange={e => setReviewText(e.target.value)}
                placeholder="Share your experience with this product..."
                style={{
                  width: '100%', height: 80, padding: '10px 12px',
                  border: `1px solid ${theme.border}`, borderRadius: 10,
                  fontSize: 12, fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                  backgroundColor: theme.inputBg, color: theme.text,
                  resize: 'none', outline: 'none', boxSizing: 'border-box',
                }}
              />
              {/* Submit Button */}
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button onClick={() => { setShowWriteReview(false); setReviewRating(0); setReviewText('') }} style={{
                  flex: 1, padding: '10px 0', border: `1px solid ${theme.border}`, borderRadius: 10,
                  backgroundColor: 'transparent', color: theme.text, fontSize: 12, fontWeight: 500,
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif', cursor: 'pointer',
                }}>Cancel</button>
                <button onClick={() => {
                  if (reviewRating > 0) {
                    showToast('Review submitted successfully!', 'success')
                    setShowWriteReview(false)
                    setReviewRating(0)
                    setReviewText('')
                  }
                }} className="btn-press" style={{
                  flex: 2, padding: '10px 0', border: 'none', borderRadius: 10,
                  backgroundColor: theme.text, color: theme.bg, fontSize: 12, fontWeight: 600,
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif', cursor: 'pointer',
                  opacity: reviewRating > 0 ? 1 : 0.5,
                }}>Submit Review</button>
              </div>
            </div>
          ) : (
            <button onClick={() => setShowWriteReview(true)} className="btn-press" style={{
              width: '100%', padding: '12px 0', border: `2px solid ${theme.text}`, borderRadius: 12,
              backgroundColor: 'transparent', color: theme.text, fontSize: 13, fontWeight: 600,
              fontFamily: 'var(--font-poppins), Poppins, sans-serif', cursor: 'pointer', marginTop: 12,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              <Icons.MessageSquare size={16} color={theme.text} />
              Write a Review
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── SIZE GUIDE OVERLAY ─────────────────────────────────────────────────────
function SizeGuideOverlay({ theme, onClose }: { theme: ThemeType; onClose: () => void }) {
  const sizeData = [
    { size: 'XS', chest: '32-34', waist: '24-26', hip: '34-36' },
    { size: 'S', chest: '34-36', waist: '26-28', hip: '36-38' },
    { size: 'M', chest: '36-38', waist: '28-30', hip: '38-40' },
    { size: 'L', chest: '38-40', waist: '30-32', hip: '40-42' },
    { size: 'XL', chest: '40-42', waist: '32-34', hip: '42-44' },
  ]
  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, zIndex: 250,
      backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
    }}>
      <div onClick={e => e.stopPropagation()} className="modal-fade-in" style={{
        width: '100%', backgroundColor: theme.bg, borderRadius: 16, overflow: 'hidden',
        boxShadow: '0 16px 48px rgba(0,0,0,0.2)',
      }}>
        <div style={{ padding: '16px 16px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${theme.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icons.Ruler size={18} color={theme.text} />
            <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 15, fontWeight: 600, color: theme.text }}>Size Guide</span>
          </div>
          <div onClick={onClose} style={{ cursor: 'pointer' }}><Icons.X size={20} color={theme.text} /></div>
        </div>
        <div style={{ padding: 16 }}>
          {/* Size Table */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}>
              <thead>
                <tr style={{ borderBottom: `2px solid ${theme.border}` }}>
                  {['Size', 'Chest (in)', 'Waist (in)', 'Hip (in)'].map(h => (
                    <th key={h} style={{ padding: '8px 10px', fontSize: 11, fontWeight: 600, color: theme.text, textAlign: 'left' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sizeData.map((row, i) => (
                  <tr key={row.size} style={{ borderBottom: `1px solid ${theme.border}`, backgroundColor: i % 2 === 0 ? theme.surface : 'transparent' }}>
                    <td style={{ padding: '8px 10px', fontSize: 12, fontWeight: 600, color: theme.text }}>{row.size}</td>
                    <td style={{ padding: '8px 10px', fontSize: 12, color: theme.textSecondary }}>{row.chest}</td>
                    <td style={{ padding: '8px 10px', fontSize: 12, color: theme.textSecondary }}>{row.waist}</td>
                    <td style={{ padding: '8px 10px', fontSize: 12, color: theme.textSecondary }}>{row.hip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* How to Measure */}
          <div style={{ marginTop: 16, padding: 14, backgroundColor: theme.surface, borderRadius: 10 }}>
            <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 600, color: theme.text, marginBottom: 8 }}>How to Measure</div>
            <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, color: theme.textSecondary, lineHeight: 1.7 }}>
              <strong>Chest:</strong> Measure around the fullest part of your chest.<br />
              <strong>Waist:</strong> Measure around your natural waistline.<br />
              <strong>Hip:</strong> Measure around the fullest part of your hips.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── NOTIFICATION PANEL ─────────────────────────────────────────────────────
function NotificationPanel({ theme, onClose }: { theme: ThemeType; onClose: () => void }) {
  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, zIndex: 250,
      backgroundColor: 'rgba(0,0,0,0.3)',
    }}>
      <div onClick={e => e.stopPropagation()} className="notification-slide-down" style={{
        position: 'absolute', top: 48, left: 0, right: 0,
        backgroundColor: theme.bg, borderRadius: '0 0 16px 16px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.15)', maxHeight: '70%', overflowY: 'auto',
      }}>
        <div style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${theme.border}` }}>
          <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 14, fontWeight: 600, color: theme.text }}>Notifications</span>
          <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, color: '#8B7355', fontWeight: 600, cursor: 'pointer' }}>Mark all as read</span>
        </div>
        {mockNotifications.map(n => (
          <div key={n.id} style={{
            padding: '12px 16px', borderBottom: `1px solid ${theme.border}`,
            backgroundColor: n.read ? 'transparent' : (theme.bg === '#111111' ? 'rgba(255,255,255,0.03)' : 'rgba(203,184,157,0.06)'),
            display: 'flex', gap: 12, alignItems: 'flex-start',
          }}>
            <div style={{ fontSize: 22, lineHeight: 1 }}>{n.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 600, color: theme.text }}>{n.title}</span>
                {!n.read && <div style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#E53E3E' }} />}
              </div>
              <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, color: theme.textSecondary, marginBottom: 4 }}>{n.description}</div>
              <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 9, color: theme.textSecondary }}>{n.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── FILTER/SORT MODAL ─────────────────────────────────────────────────────
function FilterSortModal({ type, theme, onClose, onApply, selectedCategories, setSelectedCategories, selectedPriceRange, setSelectedPriceRange, selectedSort, setSelectedSort }: {
  type: 'filter' | 'sort'; theme: ThemeType; onClose: () => void; onApply: (sort?: string) => void
  selectedCategories: string[]; setSelectedCategories: (v: string[]) => void
  selectedPriceRange: string; setSelectedPriceRange: (v: string) => void
  selectedSort: string; setSelectedSort: (v: string) => void
}) {
  const toggleCategory = (cat: string) => {
    setSelectedCategories(selectedCategories.includes(cat) ? selectedCategories.filter(c => c !== cat) : [...selectedCategories, cat])
  }

  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, zIndex: 250,
      backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'flex-end',
    }}>
      <div onClick={e => e.stopPropagation()} className="modal-slide-up" style={{
        width: '100%', maxHeight: '75%', backgroundColor: theme.bg,
        borderRadius: '20px 20px 0 0', overflow: 'hidden', display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ padding: '20px 16px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${theme.border}` }}>
          <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 16, fontWeight: 600, color: theme.text }}>{type === 'filter' ? 'Filters' : 'Sort By'}</div>
          <div onClick={onClose} style={{ cursor: 'pointer' }}><Icons.X size={20} color={theme.text} /></div>
        </div>

        <div style={{ overflowY: 'auto', flex: 1, padding: 16 }}>
          {type === 'filter' ? (
            <>
              {/* Category Filter */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 13, fontWeight: 600, color: theme.text, marginBottom: 10 }}>Category</div>
                {[{id: 'women', label: 'Women'}, {id: 'men', label: 'Men'}, {id: 'kids', label: 'Kids'}].map(cat => (
                  <div key={cat.id} onClick={() => toggleCategory(cat.id)} style={{
                    display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', cursor: 'pointer',
                  }}>
                    <div style={{
                      width: 20, height: 20, borderRadius: 4, border: selectedCategories.includes(cat.id) ? 'none' : `1.5px solid ${theme.border}`,
                      backgroundColor: selectedCategories.includes(cat.id) ? theme.text : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s',
                    }}>
                      {selectedCategories.includes(cat.id) && <Icons.Check size={12} color={theme.bg} />}
                    </div>
                    <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 13, color: theme.text }}>{cat.label}</span>
                  </div>
                ))}
              </div>

              {/* Price Range */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 13, fontWeight: 600, color: theme.text, marginBottom: 10 }}>Price Range</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {[
                    { id: 'all', label: 'All' }, { id: 'under3k', label: 'Under ₹3,000' },
                    { id: '3k-5k', label: '₹3,000 - ₹5,000' }, { id: '5k-10k', label: '₹5,000 - ₹10,000' },
                    { id: 'above10k', label: 'Above ₹10,000' },
                  ].map(pr => (
                    <div key={pr.id} onClick={() => setSelectedPriceRange(pr.id)} style={{
                      padding: '8px 14px', borderRadius: 20, fontSize: 11, fontWeight: 500,
                      fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                      backgroundColor: selectedPriceRange === pr.id ? theme.text : theme.surface,
                      color: selectedPriceRange === pr.id ? theme.bg : theme.text,
                      border: `1px solid ${selectedPriceRange === pr.id ? theme.text : theme.border}`,
                      cursor: 'pointer', transition: 'all 0.2s',
                    }}>{pr.label}</div>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div>
                <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 13, fontWeight: 600, color: theme.text, marginBottom: 10 }}>Color</div>
                <div style={{ display: 'flex', gap: 10 }}>
                  {[{ name: 'Black', hex: '#111111' }, { name: 'White', hex: '#FFFFFF' }, { name: 'Beige', hex: '#D9C6B0' }, { name: 'Brown', hex: '#8B4513' }, { name: 'Gray', hex: '#808080' }].map(c => (
                    <div key={c.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: 16, backgroundColor: c.hex,
                        border: `2px solid ${theme.border}`, cursor: 'pointer',
                        boxShadow: c.hex === '#FFFFFF' ? 'inset 0 0 0 1px #E0E0E0' : 'none',
                      }} />
                      <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 9, color: theme.textSecondary }}>{c.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            /* Sort Options */
            <div>
              {[
                { id: 'popularity', label: 'Popularity' },
                { id: 'price-low', label: 'Price: Low to High' },
                { id: 'price-high', label: 'Price: High to Low' },
                { id: 'newest', label: 'Newest First' },
                { id: 'rating', label: 'Rating' },
              ].map(opt => (
                <div key={opt.id} onClick={() => setSelectedSort(opt.id)} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0',
                  borderBottom: `1px solid ${theme.border}`, cursor: 'pointer',
                }}>
                  <div style={{
                    width: 18, height: 18, borderRadius: 9,
                    border: selectedSort === opt.id ? `5px solid ${theme.text}` : `2px solid ${theme.border}`,
                    transition: 'all 0.2s',
                  }} />
                  <span style={{
                    fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 13,
                    color: selectedSort === opt.id ? theme.text : theme.textSecondary,
                    fontWeight: selectedSort === opt.id ? 600 : 400,
                  }}>{opt.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Buttons */}
        <div style={{ padding: '12px 16px', borderTop: `1px solid ${theme.border}`, display: 'flex', gap: 10 }}>
          {type === 'filter' && (
            <button onClick={() => { setSelectedCategories(['women']); setSelectedPriceRange('all'); onClose() }} className="btn-press" style={{
              flex: 1, padding: '12px 0', border: `1px solid ${theme.border}`, borderRadius: 12,
              backgroundColor: 'transparent', color: theme.text, fontSize: 13, fontWeight: 500,
              fontFamily: 'var(--font-poppins), Poppins, sans-serif', cursor: 'pointer',
            }}>Clear All</button>
          )}
          <button onClick={() => onApply(type === 'sort' ? selectedSort : undefined)} className="btn-press" style={{
            flex: type === 'filter' ? 2 : 1, padding: '12px 0', border: 'none', borderRadius: 12,
            backgroundColor: theme.text, color: theme.bg, fontSize: 13, fontWeight: 600,
            fontFamily: 'var(--font-poppins), Poppins, sans-serif', cursor: 'pointer',
            boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
          }}>Apply</button>
        </div>
      </div>
    </div>
  )
}

// ─── ORDER HISTORY SCREEN (12th) ────────────────────────────────────────────
function OrderHistoryScreen({ onBack, theme }: { onBack: () => void; theme: ThemeType }) {
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null)

  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: theme.bg, overflowY: 'auto', paddingBottom: 80 }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
        borderBottom: `1px solid ${theme.border}`, position: 'sticky', top: 0, backgroundColor: theme.bg, zIndex: 50,
      }}>
        <div onClick={onBack} style={{ cursor: 'pointer' }}><Icons.ArrowLeft size={20} color={theme.text} /></div>
        <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 16, fontWeight: 600, color: theme.text }}>My Orders</div>
      </div>

      <div style={{ padding: 16 }}>
        {mockOrders.map(order => (
          <div key={order.id} style={{
            backgroundColor: theme.surface, borderRadius: 12, marginBottom: 12,
            overflow: 'hidden', border: `1px solid ${theme.border}`,
            boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
          }}>
            {/* Order Header */}
            <div onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)} style={{
              padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer',
            }}>
              <div>
                <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 13, fontWeight: 600, color: theme.text, marginBottom: 2 }}>{order.id}</div>
                <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, color: theme.textSecondary }}>{order.date}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{
                  fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, fontWeight: 600,
                  padding: '3px 8px', borderRadius: 4, backgroundColor: `${order.statusColor}18`, color: order.statusColor,
                }}>{order.status}</span>
                <div style={{ transform: expandedOrder === order.id ? 'rotate(90deg)' : 'rotate(0)', transition: 'transform 0.2s', display: 'flex' }}>
                  <Icons.ChevronRight size={16} color={theme.textSecondary} />
                </div>
              </div>
            </div>

            {/* Expanded Items */}
            {expandedOrder === order.id && (
              <div style={{ padding: '0 14px 14px', borderTop: `1px solid ${theme.border}` }}>
                {order.items.map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, padding: '10px 0', borderBottom: i < order.items.length - 1 ? `1px solid ${theme.border}` : 'none' }}>
                    <div style={{ width: 48, height: 60, borderRadius: 8, overflow: 'hidden', backgroundColor: theme.surface, flexShrink: 0 }}>
                      <img src={ASSET(item.image)} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 500, color: theme.text }}>{item.name}</div>
                      <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, color: theme.textSecondary }}>Size: {item.size}</div>
                    </div>
                    <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 600, color: theme.text }}>{formatPrice(item.price)}</div>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
                  <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 13, fontWeight: 600, color: theme.text }}>Total: {formatPrice(order.total)}</span>
                  <button className="btn-press" style={{
                    padding: '8px 16px', border: `1px solid ${theme.text}`, borderRadius: 8,
                    backgroundColor: 'transparent', color: theme.text, fontSize: 11, fontWeight: 600,
                    fontFamily: 'var(--font-poppins), Poppins, sans-serif', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: 4,
                  }}><Icons.RefreshCw size={12} color={theme.text} /> Reorder</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── IMAGE ZOOM MODAL ───────────────────────────────────────────────────────
function ImageZoomModal({ imageSrc, productName, theme, onClose }: { imageSrc: string; productName: string; theme: ThemeType; onClose: () => void }) {
  const [scale, setScale] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  return (
    <div onClick={onClose} className="modal-appear" style={{
      position: 'absolute', inset: 0, zIndex: 260,
      backgroundColor: 'rgba(0,0,0,0.92)', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
    }}>
      <div onClick={e => e.stopPropagation()} style={{ position: 'relative', width: '100%', height: '100%' }}>
        {/* Close button */}
        <div onClick={onClose} style={{
          position: 'absolute', top: 16, right: 16, zIndex: 10,
          width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          backdropFilter: 'blur(4px)',
        }}>
          <Icons.X size={20} color="#FFFFFF" />
        </div>
        {/* Image counter */}
        <div style={{
          position: 'absolute', top: 16, left: 16, zIndex: 10,
          padding: '4px 12px', borderRadius: 12, backgroundColor: 'rgba(0,0,0,0.5)',
          fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 500, color: '#FFFFFF',
          backdropFilter: 'blur(4px)',
        }}>{activeImage + 1}/3</div>
        {/* Zoom Controls */}
        <div style={{
          position: 'absolute', bottom: 80, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', gap: 12, zIndex: 10,
        }}>
          <div onClick={() => setScale(s => Math.max(1, s - 0.5))} style={{
            width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
            backdropFilter: 'blur(4px)',
          }}><Icons.Minus size={18} color="#FFF" /></div>
          <div style={{
            padding: '8px 16px', borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.15)',
            fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 500, color: '#FFF',
            display: 'flex', alignItems: 'center',
          }}>{Math.round(scale * 100)}%</div>
          <div onClick={() => setScale(s => Math.min(3, s + 0.5))} style={{
            width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
            backdropFilter: 'blur(4px)',
          }}><Icons.Plus size={18} color="#FFF" /></div>
        </div>
        {/* Swipe navigation arrows */}
        <div onClick={() => setActiveImage(i => Math.max(0, i - 1))} style={{
          position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', zIndex: 10,
          width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          backdropFilter: 'blur(4px)', opacity: activeImage > 0 ? 1 : 0.3,
        }}>
          <Icons.ArrowLeft size={18} color="#FFF" />
        </div>
        <div onClick={() => setActiveImage(i => Math.min(2, i + 1))} style={{
          position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', zIndex: 10,
          width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          backdropFilter: 'blur(4px)', opacity: activeImage < 2 ? 1 : 0.3,
        }}>
          <Icons.ArrowRight size={18} color="#FFF" />
        </div>
        {/* Zoomable Image */}
        <div style={{
          width: '100%', height: '100%', overflow: 'auto', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <img
            src={imageSrc}
            alt={productName}
            onClick={e => e.stopPropagation()}
            style={{
              maxWidth: scale > 1 ? 'none' : '100%', maxHeight: scale > 1 ? 'none' : '80%',
              width: scale > 1 ? `${scale * 100}%` : 'auto',
              height: scale > 1 ? 'auto' : 'auto',
              objectFit: 'contain', transition: 'transform 0.2s ease',
              transform: `scale(${scale})`, transformOrigin: 'center center',
            }}
          />
        </div>
        {/* Bottom dots */}
        <div style={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 8, zIndex: 10 }}>
          {[0, 1, 2].map(i => (
            <div key={i} onClick={() => setActiveImage(i)} style={{
              width: i === activeImage ? 20 : 8, height: 8, borderRadius: 4,
              backgroundColor: i === activeImage ? '#FFFFFF' : 'rgba(255,255,255,0.35)',
              transition: 'all 0.3s ease', cursor: 'pointer',
            }} />
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── WRITE REVIEW MODAL ─────────────────────────────────────────────────────
function WriteReviewModal({ product, theme, onClose, onSubmit }: { product: Product; theme: ThemeType; onClose: () => void; onSubmit: (data: WriteReviewData) => void }) {
  const [rating, setRating] = useState(5)
  const [text, setText] = useState('')
  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, zIndex: 260,
      backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'flex-end',
    }}>
      <div onClick={e => e.stopPropagation()} className="modal-slide-up" style={{
        width: '100%', backgroundColor: theme.bg,
        borderRadius: '20px 20px 0 0', overflow: 'hidden', display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ padding: '20px 16px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${theme.border}` }}>
          <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 16, fontWeight: 600, color: theme.text }}>Write a Review</div>
          <div onClick={onClose} style={{ cursor: 'pointer' }}><Icons.X size={20} color={theme.text} /></div>
        </div>
        <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Product Name */}
          <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 13, fontWeight: 600, color: theme.text }}>{product.name}</div>
          {/* Star Rating Selector */}
          <div>
            <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 500, color: theme.textSecondary, marginBottom: 8 }}>Your Rating</div>
            <div style={{ display: 'flex', gap: 6 }}>
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} onClick={() => setRating(i)} style={{ cursor: 'pointer', transition: 'transform 0.2s', transform: i <= rating ? 'scale(1.15)' : 'scale(1)' }}>
                  <Icons.Star size={28} filled={i <= rating} color={i <= rating ? '#FBBF24' : theme.border} />
                </div>
              ))}
            </div>
          </div>
          {/* Review Text */}
          <div>
            <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, fontWeight: 500, color: theme.textSecondary, marginBottom: 8 }}>Your Review</div>
            <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Share your experience with this product..." style={{
              width: '100%', minHeight: 100, padding: '12px 14px', border: `1px solid ${theme.border}`,
              borderRadius: 10, fontSize: 13, fontFamily: 'var(--font-poppins), Poppins, sans-serif',
              outline: 'none', backgroundColor: theme.inputBg, color: theme.text, resize: 'none', boxSizing: 'border-box',
            }} />
          </div>
          {/* Submit */}
          <button onClick={() => { onSubmit({ rating, text }); onClose() }} className="btn-press btn-ripple" style={{
            width: '100%', padding: '14px 0', border: 'none', borderRadius: 12,
            backgroundColor: theme.text, color: theme.bg, fontSize: 14, fontWeight: 600,
            fontFamily: 'var(--font-poppins), Poppins, sans-serif', cursor: 'pointer',
            boxShadow: '0 4px 16px rgba(0,0,0,0.15)', letterSpacing: 0.5,
          }}>Submit Review</button>
        </div>
      </div>
    </div>
  )
}

// ─── ADDRESS EDIT MODAL ─────────────────────────────────────────────────────
function AddressEditModal({ theme, onClose }: { theme: ThemeType; onClose: () => void }) {
  const [name, setName] = useState('Priya Sharma')
  const [phone, setPhone] = useState('9876543210')
  const [address, setAddress] = useState('42, Jubilee Hills, Road No. 10')
  const [city, setCity] = useState('Hyderabad')
  const [pincode, setPincode] = useState('500033')
  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, zIndex: 250,
      backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'flex-end',
    }}>
      <div onClick={e => e.stopPropagation()} className="modal-slide-up" style={{
        width: '100%', maxHeight: '85%', backgroundColor: theme.bg,
        borderRadius: '20px 20px 0 0', overflow: 'hidden', display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ padding: '20px 16px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${theme.border}` }}>
          <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 16, fontWeight: 600, color: theme.text }}>Edit Address</div>
          <div onClick={onClose} style={{ cursor: 'pointer' }}><Icons.X size={20} color={theme.text} /></div>
        </div>
        <div style={{ overflowY: 'auto', flex: 1, padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            { label: 'Full Name', value: name, set: setName },
            { label: 'Phone Number', value: phone, set: setPhone },
            { label: 'Address Line', value: address, set: setAddress },
            { label: 'City', value: city, set: setCity },
            { label: 'Pincode', value: pincode, set: setPincode },
          ].map(field => (
            <div key={field.label}>
              <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, fontWeight: 600, color: theme.textSecondary, marginBottom: 4 }}>{field.label}</div>
              <input value={field.value} onChange={e => field.set(e.target.value)} style={{
                width: '100%', padding: '10px 14px', border: `1px solid ${theme.border}`,
                borderRadius: 10, fontSize: 13, fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                outline: 'none', backgroundColor: theme.inputBg, color: theme.text, boxSizing: 'border-box',
              }} />
            </div>
          ))}
          <button onClick={onClose} className="btn-press btn-ripple" style={{
            width: '100%', padding: '12px 0', border: 'none', borderRadius: 12,
            backgroundColor: theme.text, color: theme.bg, fontSize: 13, fontWeight: 600,
            fontFamily: 'var(--font-poppins), Poppins, sans-serif', cursor: 'pointer', marginTop: 4,
          }}>Save Address</button>
        </div>
      </div>
    </div>
  )
}

// ─── 13. STORE LOCATOR SCREEN ──────────────────────────────────────────────
function StoreLocatorScreen({ onBack, theme }: { onBack: () => void; theme: ThemeType }) {
  const [selectedStore, setSelectedStore] = useState<string | null>(null)
  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: theme.bg, overflowY: 'auto', paddingBottom: 80 }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
        borderBottom: `1px solid ${theme.border}`, position: 'sticky', top: 0,
        backgroundColor: theme.bg, zIndex: 50,
      }}>
        <div onClick={onBack} style={{ cursor: 'pointer' }}><Icons.ArrowLeft size={20} color={theme.text} /></div>
        <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 16, fontWeight: 600, color: theme.text }}>Store Locator</div>
      </div>

      {/* Map Placeholder */}
      <div style={{
        margin: 16, height: 160, borderRadius: 14, overflow: 'hidden',
        backgroundColor: darkModeHelper(theme, '#1A1A1A', '#E8E3DC'),
        position: 'relative', border: `1px solid ${theme.border}`,
      }}>
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 6,
        }}>
          <Icons.MapPin size={28} color="#CBB89D" />
          <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 12, color: theme.textSecondary }}>4 stores near you</span>
          <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, color: theme.textSecondary }}>Hyderabad, Telangana</span>
        </div>
        {/* Fake map grid lines */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.1 }}>
          {[...Array(8)].map((_, i) => (
            <div key={`h${i}`} style={{ position: 'absolute', top: `${i * 12.5}%`, left: 0, right: 0, height: 1, backgroundColor: theme.text }} />
          ))}
          {[...Array(6)].map((_, i) => (
            <div key={`v${i}`} style={{ position: 'absolute', left: `${i * 16.6}%`, top: 0, bottom: 0, width: 1, backgroundColor: theme.text }} />
          ))}
        </div>
        {/* Store pins */}
        {storeLocations.map((store, i) => (
          <div key={i} style={{
            position: 'absolute', top: `${20 + i * 18}%`, left: `${15 + i * 20}%`,
            width: 12, height: 12, borderRadius: 6, backgroundColor: store.open ? '#22C55E' : '#E53E3E',
            border: '2px solid #FFFFFF', boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
          }} />
        ))}
      </div>

      {/* Store List */}
      <div style={{ padding: '0 16px' }}>
        <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 14, fontWeight: 600, color: theme.text, marginBottom: 12 }}>Nearby Stores</div>
        {storeLocations.map((store) => (
          <div key={store.name} onClick={() => setSelectedStore(selectedStore === store.name ? null : store.name)} style={{
            backgroundColor: theme.surface, borderRadius: 12, marginBottom: 10,
            padding: 14, border: `1px solid ${selectedStore === store.name ? '#CBB89D' : theme.border}`,
            transition: 'all 0.2s', cursor: 'pointer',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: selectedStore === store.name ? 10 : 0 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 13, fontWeight: 600, color: theme.text, marginBottom: 2 }}>{store.name}</div>
                <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 11, color: theme.textSecondary }}>{store.address}, {store.city}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 4, backgroundColor: store.open ? 'rgba(34,197,94,0.1)' : 'rgba(229,62,62,0.1)', color: store.open ? '#22C55E' : '#E53E3E' }}>{store.open ? 'Open' : 'Closed'}</span>
                <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, color: theme.textSecondary }}>{store.distance}</span>
              </div>
            </div>
            {selectedStore === store.name && (
              <div style={{ borderTop: `1px solid ${theme.border}`, paddingTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, color: theme.textSecondary }}>
                  <span style={{ color: theme.text, fontWeight: 600 }}>Hours:</span> {store.timing}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <div style={{ padding: '5px 12px', borderRadius: 8, backgroundColor: theme.text, color: theme.bg, fontSize: 10, fontWeight: 600, fontFamily: 'var(--font-poppins), Poppins, sans-serif', cursor: 'pointer' }}>Directions</div>
                  <div style={{ padding: '5px 12px', borderRadius: 8, border: `1px solid ${theme.border}`, fontSize: 10, fontWeight: 600, fontFamily: 'var(--font-poppins), Poppins, sans-serif', color: theme.text, cursor: 'pointer' }}>Call</div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── SOCIAL SHARE SHEET ─────────────────────────────────────────────────────
function SocialShareSheet({ theme, onClose, showToast }: { theme: ThemeType; onClose: () => void; showToast: (message: string, type: 'success' | 'error' | 'info') => void }) {
  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, zIndex: 250,
      backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'flex-end',
    }}>
      <div onClick={e => e.stopPropagation()} className="modal-slide-up" style={{
        width: '100%', backgroundColor: theme.bg,
        borderRadius: '20px 20px 0 0', padding: '20px 16px 32px',
      }}>
        <div style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 16, fontWeight: 600, color: theme.text, marginBottom: 16, textAlign: 'center' }}>Share via</div>
        <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: 20 }}>
          {sharePlatforms.map(p => (
            <div key={p.name} onClick={() => { showToast(`Shared via ${p.name}!`, 'success'); onClose() }} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer',
            }}>
              <div style={{
                width: 52, height: 52, borderRadius: 14, backgroundColor: p.color + '18',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 24, border: `1px solid ${p.color}30`,
              }}>{p.icon}</div>
              <span style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontSize: 10, color: theme.textSecondary }}>{p.name}</span>
            </div>
          ))}
        </div>
        <button onClick={onClose} style={{
          width: '100%', padding: '12px 0', border: `1px solid ${theme.border}`, borderRadius: 12,
          backgroundColor: 'transparent', color: theme.text, fontSize: 13, fontWeight: 500,
          fontFamily: 'var(--font-poppins), Poppins, sans-serif', cursor: 'pointer',
        }}>Cancel</button>
      </div>
    </div>
  )
}

// ─── ONBOARDING WELCOME OVERLAY ────────────────────────────────────────────
function OnboardingOverlay({ theme, onComplete }: { theme: ThemeType; onComplete: () => void }) {
  const [step, setStep] = useState(0)
  const steps = [
    { icon: <Icons.Sparkles size={40} color="#CBB89D" />, title: 'Discover Fashion', desc: 'Explore curated collections and trending styles from the world\'s top designers.' },
    { icon: <Icons.Heart size={40} color="#E53E3E" filled />, title: 'Save Your Favorites', desc: 'Add items to your wishlist and never lose track of the pieces you love.' },
    { icon: <Icons.Shield size={40} color="#22C55E" />, title: 'Fast & Secure Checkout', desc: 'Shop with confidence using our secure payment and easy returns.' },
  ]
  const currentStep = steps[step]
  return (
    <div className="onboarding-appear" style={{
      position: 'absolute', inset: 0, zIndex: 280,
      backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center',
      backdropFilter: 'blur(8px)',
    }}>
      <div className="onboarding-content" style={{
        width: '85%', maxWidth: 320, backgroundColor: theme.bg, borderRadius: 24,
        padding: '32px 24px', textAlign: 'center',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
      }}>
        <div style={{
          width: 80, height: 80, borderRadius: 40,
          backgroundColor: theme.surface, display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 20px', border: `1px solid ${theme.border}`,
        }}>
          {currentStep.icon}
        </div>
        <div style={{
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          fontSize: 20, fontWeight: 700, color: theme.text, marginBottom: 8,
          letterSpacing: 0.5,
        }}>{currentStep.title}</div>
        <div style={{
          fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          fontSize: 13, color: theme.textSecondary, lineHeight: 1.6, marginBottom: 24,
        }}>{currentStep.desc}</div>
        {/* Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 24 }}>
          {steps.map((_, i) => (
            <div key={i} style={{
              width: i === step ? 24 : 8, height: 8, borderRadius: 4,
              backgroundColor: i === step ? '#CBB89D' : theme.border,
              transition: 'all 0.3s ease',
            }} />
          ))}
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={onComplete} style={{
            flex: 1, padding: '12px 0', borderRadius: 12,
            backgroundColor: 'transparent', color: theme.textSecondary,
            border: `1px solid ${theme.border}`, fontSize: 13, fontWeight: 500,
            fontFamily: 'var(--font-poppins), Poppins, sans-serif', cursor: 'pointer',
          }}>Skip</button>
          <button onClick={() => { if (step < 2) setStep(step + 1); else onComplete() }} className="btn-press" style={{
            flex: 1, padding: '12px 0', borderRadius: 12,
            backgroundColor: theme.text, color: theme.bg,
            border: 'none', fontSize: 13, fontWeight: 700,
            fontFamily: 'var(--font-poppins), Poppins, sans-serif', cursor: 'pointer',
            letterSpacing: 0.5,
          }}>{step < 2 ? 'Next' : 'Get Started'}</button>
        </div>
      </div>
    </div>
  )
}

// ─── CSS KEYFRAME ANIMATIONS ────────────────────────────────────────────────
const premiumStyles = `
  :root {
    --zara-safe-left: env(safe-area-inset-left, 0px);
    --zara-safe-right: env(safe-area-inset-right, 0px);
    --zara-safe-top: env(safe-area-inset-top, 0px);
    --zara-safe-bottom: env(safe-area-inset-bottom, 0px);
  }
  html,
  body {
    width: 100%;
    height: 100%;
    margin: 0 !important;
    overflow: hidden !important;
    scrollbar-width: none !important;
    -ms-overflow-style: none !important;
  }
  body::-webkit-scrollbar,
  *::-webkit-scrollbar {
    width: 0 !important;
    height: 0 !important;
    display: none !important;
  }
  .zara-stage {
    width: 100dvw !important;
    height: 100dvh !important;
    min-height: 100dvh !important;
    max-width: 100dvw !important;
    max-height: 100dvh !important;
    padding: 0 !important;
    overflow: hidden !important;
    box-sizing: border-box !important;
    isolation: isolate;
  }
  @supports (height: 100svh) {
    .zara-stage {
      height: 100svh !important;
      min-height: 100svh !important;
      max-height: 100svh !important;
    }
  }
  @media (min-width: 520px) and (min-height: 990px) {
    .zara-stage {
      padding: 20px !important;
    }
  }
  .zara-phone-frame {
    width: min(430px, 100dvw, calc(100dvh * 430 / 932)) !important;
    height: min(932px, 100dvh, calc(100dvw * 932 / 430)) !important;
    max-width: 100% !important;
    max-height: 100% !important;
    aspect-ratio: 430 / 932 !important;
    box-sizing: border-box !important;
    flex: 0 1 auto !important;
    overflow: hidden !important;
  }
  @supports (height: 100svh) {
    .zara-phone-frame {
      width: min(430px, 100dvw, calc(100svh * 430 / 932)) !important;
      height: min(932px, 100svh, calc(100dvw * 932 / 430)) !important;
    }
  }
  .zara-screen {
    max-width: 100% !important;
    max-height: 100% !important;
    overflow: hidden !important;
    contain: layout paint;
  }
  .zara-screen-content {
    overflow: hidden !important;
    max-width: 100% !important;
    min-width: 0 !important;
  }
  .zara-screen-content,
  .zara-screen-content * {
    box-sizing: border-box;
    min-width: 0;
    scrollbar-width: none !important;
    -ms-overflow-style: none !important;
  }
  .zara-screen-content > div {
    overflow-x: hidden !important;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    scroll-behavior: smooth;
    padding-left: max(0px, var(--zara-safe-left));
    padding-right: max(0px, var(--zara-safe-right));
  }
  .cart-screen {
    overflow-x: hidden !important;
    scroll-padding-bottom: calc(168px + var(--zara-safe-bottom));
  }
  .cart-checkout-bar {
    bottom: calc(72px + var(--zara-safe-bottom)) !important;
    z-index: 140 !important;
    box-shadow: 0 -10px 28px rgba(0,0,0,0.08);
  }
  .for-you-section {
    max-width: calc(100% - 32px);
    min-width: 0;
    contain: layout paint;
  }
  .for-you-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    align-items: start;
    width: 100%;
    max-width: 100%;
  }
  .for-you-card {
    width: 100%;
    max-width: 100%;
    min-width: 0 !important;
    overflow: hidden;
  }
  .for-you-card img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .bottom-nav-glass,
  .bottom-nav-glass-dark {
    overflow: hidden;
  }
  .nav-item {
    justify-content: center;
    min-width: 0 !important;
    white-space: nowrap;
    writing-mode: horizontal-tb !important;
  }
  .nav-item span {
    display: block;
    max-width: 100%;
    line-height: 1.1;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    writing-mode: horizontal-tb !important;
  }
  .product-carousel,
  .category-carousel,
  .gallery-scroll {
    overflow-x: auto !important;
    overflow-y: hidden !important;
    scroll-snap-type: x mandatory !important;
    scroll-behavior: smooth !important;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none !important;
    -ms-overflow-style: none !important;
    overscroll-behavior-x: contain;
    touch-action: pan-x;
  }
  .product-carousel {
    gap: clamp(10px, 2.8vw, 12px) !important;
    padding-inline: clamp(14px, 3.8vw, 16px) !important;
    scroll-padding-inline: clamp(14px, 3.8vw, 16px);
  }
  .product-carousel::-webkit-scrollbar,
  .category-carousel::-webkit-scrollbar,
  .gallery-scroll::-webkit-scrollbar {
    display: none !important;
  }
  .product-card-item {
    flex: 0 0 clamp(136px, 37.5vw, 150px) !important;
    width: clamp(136px, 37.5vw, 150px) !important;
    min-width: 0 !important;
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }
  .product-card-media {
    width: 100% !important;
    aspect-ratio: 150 / 190 !important;
    height: auto !important;
  }
  .mini-product-carousel {
    padding-inline: 0 !important;
    scroll-padding-inline: 0;
  }
  .mini-product-carousel > * {
    flex: 0 0 clamp(104px, 30vw, 120px) !important;
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }
  .category-carousel {
    padding-inline: 2px;
    scroll-padding-inline: 2px;
  }
  .category-carousel > * {
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }
  @media (max-width: 380px) {
    .product-card-item {
      flex-basis: 132px !important;
      width: 132px !important;
    }
  }
  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
  @keyframes slideInUp {
    0% { opacity: 0; transform: translateY(20px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeInScale {
    0% { opacity: 0; transform: scale(0.92); }
    100% { opacity: 1; transform: scale(1); }
  }
  @keyframes splashLogoFadeIn {
    0% { opacity: 0; transform: scale(0.8); filter: blur(8px); }
    60% { opacity: 1; transform: scale(1.02); filter: blur(0); }
    100% { opacity: 1; transform: scale(1); filter: blur(0); }
  }
  @keyframes sparkleFloat {
    0% { opacity: 0; transform: translateY(0) scale(0); }
    30% { opacity: 1; transform: translateY(-8px) scale(1); }
    70% { opacity: 0.8; transform: translateY(-20px) scale(0.8); }
    100% { opacity: 0; transform: translateY(-32px) scale(0); }
  }
  @keyframes progressGlow {
    0% { box-shadow: 0 0 4px rgba(203,184,157,0.3); }
    50% { box-shadow: 0 0 16px rgba(203,184,157,0.6), 0 0 4px rgba(203,184,157,0.4); }
    100% { box-shadow: 0 0 4px rgba(203,184,157,0.3); }
  }
  @keyframes salePulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(229,62,62,0.4); }
    50% { box-shadow: 0 0 0 6px rgba(229,62,62,0); }
  }
  @keyframes quickAddPop {
    0% { transform: scale(0); opacity: 0; }
    60% { transform: scale(1.15); opacity: 1; }
    100% { transform: scale(1); opacity: 1; }
  }
  @keyframes btnShimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes heartBounce {
    0% { transform: scale(1); }
    25% { transform: scale(1.35); }
    50% { transform: scale(0.9); }
    75% { transform: scale(1.15); }
    100% { transform: scale(1); }
  }
  @keyframes cartPulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.4); }
    100% { transform: scale(1); }
  }
  @keyframes successBounce {
    0% { transform: scale(0); opacity: 0; }
    50% { transform: scale(1.2); opacity: 1; }
    70% { transform: scale(0.9); }
    100% { transform: scale(1); opacity: 1; }
  }
  @keyframes loadingBar {
    0% { width: 0%; }
    50% { width: 80%; }
    100% { width: 100%; }
  }
  @keyframes skeletonShimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
  @keyframes floatUp {
    0% { opacity: 0; transform: translateY(10px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  @keyframes toastSlideIn {
    0% { transform: translateY(-100%); opacity: 0; }
    100% { transform: translateY(0); opacity: 1; }
  }
  @keyframes btnPulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.7; }
  }
  .cat-circle {
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
  }
  .cat-circle:hover {
    transform: scale(1.08);
    box-shadow: 0 6px 20px rgba(0,0,0,0.15);
  }
  .product-card-item {
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
  }
  .product-card-item:hover {
    transform: scale(1.03);
    box-shadow: 0 8px 24px rgba(0,0,0,0.1);
  }
  .product-card-item:hover .quick-view-overlay {
    opacity: 1 !important;
  }
  .listing-card-item {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
  .listing-card-item:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0,0,0,0.08);
  }
  .heart-btn {
    transition: transform 0.2s ease;
  }
  .heart-btn.bounce {
    animation: heartBounce 0.5s ease;
  }
  .cart-badge-pulse {
    animation: cartPulse 0.4s ease;
  }
  .hero-shimmer::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%);
    animation: shimmer 3s infinite;
    pointer-events: none;
  }
  .btn-shimmer {
    background-size: 200% 100%;
    background-image: linear-gradient(90deg, #111111 0%, #333333 25%, #111111 50%, #2a2a2a 75%, #111111 100%);
    animation: btnShimmer 3s infinite linear;
  }
  .btn-pulse {
    animation: btnPulse 0.6s ease;
  }
  .skeleton-img {
    background: linear-gradient(90deg, #F0F0F0 25%, #E8E8E8 50%, #F0F0F0 75%);
    background-size: 200% 100%;
    animation: skeletonShimmer 1.5s infinite;
  }
  .gallery-scroll {
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    scroll-behavior: smooth;
  }
  .gallery-scroll::-webkit-scrollbar { display: none; }
  .section-appear {
    animation: floatUp 0.5s ease forwards;
  }
  .price-tag-discount {
    background: linear-gradient(135deg, #FFF5F5, #FFFFFF);
    border: 1px solid #FED7D7;
    border-radius: 6px;
    padding: 2px 8px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .toast-slide-in {
    animation: toastSlideIn 0.3s ease forwards;
  }
  .screen-slide-left-enter {
    animation: slideLeftEnter 0.25s ease forwards;
  }
  .screen-slide-right-enter {
    animation: slideRightEnter 0.25s ease forwards;
  }
  @keyframes slideLeftEnter {
    0% { transform: translateX(100%); opacity: 0.5; }
    100% { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideRightEnter {
    0% { transform: translateX(-100%); opacity: 0.5; }
    100% { transform: translateX(0); opacity: 1; }
  }
  .nav-item {
    transition: background-color 0.2s ease;
  }
  @keyframes modalSlideUp {
    0% { transform: translateY(100%); }
    100% { transform: translateY(0); }
  }
  @keyframes modalFadeIn {
    0% { opacity: 0; transform: scale(0.95); }
    100% { opacity: 1; transform: scale(1); }
  }
  @keyframes notificationSlideDown {
    0% { transform: translateY(-100%); opacity: 0; }
    100% { transform: translateY(0); opacity: 1; }
  }
  @keyframes heroFloat {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-4px); }
  }
  @keyframes staggerFadeIn {
    0% { opacity: 0; transform: translateY(16px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  @keyframes navUnderline {
    0% { width: 0; }
    100% { width: 24px; }
  }
  .modal-slide-up {
    animation: modalSlideUp 0.3s cubic-bezier(0.32, 0.72, 0, 1) forwards;
  }
  .modal-fade-in {
    animation: modalFadeIn 0.25s ease forwards;
  }
  .notification-slide-down {
    animation: notificationSlideDown 0.3s cubic-bezier(0.32, 0.72, 0, 1) forwards;
  }
  .hero-float {
    animation: heroFloat 6s ease-in-out infinite;
  }
  .stagger-item {
    opacity: 0;
    animation: staggerFadeIn 0.4s ease forwards;
  }
  .btn-press:active {
    transform: scale(0.97) !important;
    transition: transform 0.1s ease;
  }
  .btn-ripple {
    position: relative;
    overflow: hidden;
  }
  .btn-ripple::after {
    content: '';
    position: absolute;
    top: 50%; left: 50%;
    width: 0; height: 0;
    border-radius: 50%;
    background: rgba(255,255,255,0.3);
    transform: translate(-50%, -50%);
    transition: width 0.4s ease, height 0.4s ease;
  }
  .btn-ripple:active::after {
    width: 200px; height: 200px;
  }
  .glassmorphism {
    backdrop-filter: blur(16px) saturate(180%);
    -webkit-backdrop-filter: blur(16px) saturate(180%);
  }
  .glass-card {
    backdrop-filter: blur(12px) saturate(150%);
    -webkit-backdrop-filter: blur(12px) saturate(150%);
    background: rgba(255,255,255,0.7);
    border: 1px solid rgba(255,255,255,0.3);
    box-shadow: 0 8px 32px rgba(0,0,0,0.08);
  }
  .glass-card-dark {
    backdrop-filter: blur(12px) saturate(150%);
    -webkit-backdrop-filter: blur(12px) saturate(150%);
    background: rgba(34,34,34,0.7);
    border: 1px solid rgba(255,255,255,0.08);
    box-shadow: 0 8px 32px rgba(0,0,0,0.3);
  }
  .smooth-theme-transition {
    transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
  }
  .nav-active-underline::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 24px;
    height: 3px;
    border-radius: 2px;
    background: currentColor;
    animation: navUnderline 0.2s ease forwards;
  }
  .product-grid-item {
    opacity: 0;
    animation: staggerFadeIn 0.4s ease forwards;
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.6; }
  }
  @keyframes scaleIn {
    0% { transform: scale(0.8); opacity: 0; }
    100% { transform: scale(1); opacity: 1; }
  }
  .animate-scale-in {
    animation: scaleIn 0.3s ease forwards;
  }
  .animate-pulse {
    animation: pulse 2s ease-in-out infinite;
  }
  /* Confetti animation for order success */
  .confetti-container {
    position: absolute;
    top: -10px;
    left: 0;
    right: 0;
    height: 100px;
    pointer-events: none;
    overflow: visible;
  }
  .confetti-particle {
    position: absolute;
    width: 6px;
    height: 6px;
    borderRadius: 50%;
    animation: confettiFall 1.5s ease forwards;
  }
  @keyframes confettiFall {
    0% { transform: translateY(0) rotate(0deg) scale(1); opacity: 1; }
    50% { transform: translateY(40px) rotate(180deg) scale(0.8); opacity: 0.8; }
    100% { transform: translateY(80px) rotate(360deg) scale(0.3); opacity: 0; }
  }
  /* Delivery truck animation for order success */
  @keyframes truckDrive {
    0% { transform: translateX(-100px); opacity: 0; }
    20% { opacity: 1; }
    80% { opacity: 1; }
    100% { transform: translateX(430px); opacity: 0; }
  }
  .delivery-truck-anim {
    animation: truckDrive 4s ease-in-out infinite;
  }
  /* Banner text fade transition */
  @keyframes bannerTextFade {
    0% { opacity: 0; transform: translateY(4px); }
    10% { opacity: 1; transform: translateY(0); }
    90% { opacity: 1; transform: translateY(0); }
    100% { opacity: 0; transform: translateY(-4px); }
  }
  .banner-text {
    animation: bannerTextFade 3.5s ease forwards;
  }
  /* Search input focus effect */
  .search-input-focus:focus {
    border-color: #CBB89D;
    box-shadow: 0 0 0 3px rgba(203,184,157,0.2);
  }
  /* Profile menu item hover */
  .profile-menu-item:active {
    background-color: ${''}rgba(203,184,157,0.06);
  }
  /* Enhanced button gradient for CTA */
  .btn-gradient-primary {
    background: linear-gradient(135deg, #111111 0%, #2a2a2a 50%, #111111 100%);
  }
  /* Enhanced product card hover glow */
  .listing-card-item:hover {
    box-shadow: 0 8px 28px rgba(0,0,0,0.12);
  }
  /* Profile stats counter animation */
  @keyframes countUp {
    0% { opacity: 0; transform: translateY(8px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  .stat-value {
    animation: countUp 0.4s ease forwards;
  }
  /* Store pin pulse */
  @keyframes pinPulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0.4); }
    50% { box-shadow: 0 0 0 8px rgba(34,197,94,0); }
  }
  /* Chat FAB breathing */
  @keyframes fabBreathe {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }
  /* Gift wrap shimmer */
  @keyframes giftShimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  .gift-wrap-active {
    background-image: linear-gradient(90deg, rgba(203,184,157,0.08) 0%, rgba(203,184,157,0.15) 50%, rgba(203,184,157,0.08) 100%);
    background-size: 200% 100%;
    animation: giftShimmer 2s infinite linear;
  }
  /* Enhanced section dividers */
  .section-divider-enhanced {
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(203,184,157,0.5), transparent);
    margin: 0 16px;
  }
  /* Countdown timer digits */
  .countdown-digit {
    animation: countUp 0.3s ease forwards;
  }
  /* Loyalty bar shimmer */
  @keyframes loyaltyShimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  .loyalty-bar-shimmer {
    background-image: linear-gradient(90deg, #CBB89D 0%, #D9C6B0 25%, #CBB89D 50%, #D9C6B0 75%, #CBB89D 100%);
    background-size: 200% 100%;
    animation: loyaltyShimmer 3s infinite linear;
  }
  /* Premium card hover lift */
  .premium-card-hover {
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
  }
  .premium-card-hover:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 32px rgba(0,0,0,0.12);
  }
  /* Gift wrap toggle active */
  .gift-toggle-active {
    background-color: #CBB89D !important;
  }
  .gift-toggle-active > div {
    transform: translateX(18px) !important;
  }
  /* Hero CTA button glow */
  @keyframes ctaGlow {
    0%, 100% { box-shadow: 0 4px 20px rgba(0,0,0,0.3); }
    50% { box-shadow: 0 4px 28px rgba(0,0,0,0.4), 0 0 16px rgba(203,184,157,0.2); }
  }
  .hero-cta-glow {
    animation: ctaGlow 3s ease-in-out infinite;
  }
  /* Wishlist add-to-cart button hover */
  .wishlist-cart-btn:hover {
    background-color: theme.text;
    color: theme.bg;
  }
  /* Enhanced card elevation */
  .card-elevated {
    box-shadow: 0 4px 20px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.5);
    border: 1px solid rgba(0,0,0,0.04);
  }
  /* Bottom nav glassmorphism */
  .bottom-nav-glass {
    background: rgba(255,255,255,0.85);
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    border-top: 1px solid rgba(203,184,157,0.2);
  }
  .bottom-nav-glass-dark {
    background: rgba(17,17,17,0.85);
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    border-top: 1px solid rgba(203,184,157,0.15);
  }
  .bottom-nav-glass::before, .bottom-nav-glass-dark::before {
    content: '';
    position: absolute;
    top: -1px;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(203,184,157,0.4), transparent);
  }
  /* Splash logo fade-in */
  .splash-logo-anim {
    animation: splashLogoFadeIn 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }
  /* Splash sparkle */
  .splash-sparkle {
    animation: sparkleFloat 2s ease-in-out infinite;
  }
  /* Progress bar glow */
  .progress-glow {
    animation: progressGlow 1.5s ease-in-out infinite;
  }
  /* Sale category pulse */
  .sale-pulse {
    animation: salePulse 2s ease-in-out infinite;
  }
  /* Quick Add button */
  .quick-add-btn {
    animation: quickAddPop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    transition: all 0.2s ease;
  }
  .quick-add-btn:hover {
    transform: scale(1.1);
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  }
  .quick-add-btn:active {
    transform: scale(0.95);
  }
  /* Card appear animation */
  .card-appear {
    animation: slideInUp 0.4s ease forwards;
  }
  /* Modal overlay appear */
  .modal-appear {
    animation: fadeInScale 0.25s ease forwards;
  }
  /* Enhanced product card transitions */
  .product-card-item {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .product-card-item:hover {
    transform: scale(1.03);
    box-shadow: 0 8px 24px rgba(0,0,0,0.1);
  }
  .product-card-item:hover .quick-view-overlay {
    opacity: 1 !important;
  }
  .product-card-item:hover .quick-add-float {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
  .listing-card-item:hover .quick-add-float {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
  /* Breadcrumb */
  .breadcrumb-link {
    cursor: pointer;
    transition: color 0.2s;
  }
  .breadcrumb-link:hover {
    color: #6B5B3E;
  }
  /* Collapsible section */
  .collapsible-content {
    overflow: hidden;
    transition: max-height 0.3s ease, opacity 0.3s ease;
  }
  /* Cart item swipe hint */
  .cart-swipe-hint {
    animation: slideInUp 0.5s ease 1s forwards;
    opacity: 0;
  }
  /* Onboarding overlay */
  @keyframes onboardingFadeIn {
    0% { opacity: 0; }
    100% { opacity: 1; }
  }
  @keyframes onboardingSlideUp {
    0% { opacity: 0; transform: translateY(40px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  .onboarding-appear {
    animation: onboardingFadeIn 0.3s ease forwards;
  }
  .onboarding-content {
    animation: onboardingSlideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }
  /* Mini size selector popup */
  @keyframes miniPopupSlideUp {
    0% { opacity: 0; transform: translateY(8px) scale(0.95); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }
  .mini-popup-appear {
    animation: miniPopupSlideUp 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }
`

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────
export default function Home() {
  const [currentScreen, setCurrentScreen] = useState('splash')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [cart, setCart] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<number[]>([])
  const [screenHistory, setScreenHistory] = useState<string[]>([])
  const [transitionDir, setTransitionDir] = useState<'left' | 'right' | 'none'>('none')
  const [toast, setToast] = useState<ToastData | null>(null)
  const [darkMode, setDarkMode] = useState(false)
  const [recentlyViewed, setRecentlyViewed] = useState<number[]>([])
  const [showNotifications, setShowNotifications] = useState(false)
  const [showReviews, setShowReviews] = useState(false)
  const [showSizeGuide, setShowSizeGuide] = useState(false)
  const [showFilterModal, setShowFilterModal] = useState<'filter' | 'sort' | null>(null)
  const [showImageZoom, setShowImageZoom] = useState(false)
  const [showAddressEdit, setShowAddressEdit] = useState(false)
  const [showWriteReview, setShowWriteReview] = useState(false)
  const [showShareSheet, setShowShareSheet] = useState(false)
  const [showOnboarding, setShowOnboarding] = useState(false)

  // Check for first visit onboarding
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const seen = localStorage.getItem('zara-onboarding-seen')
      if (!seen) {
        const timer = setTimeout(() => setShowOnboarding(true), 3000)
        return () => clearTimeout(timer)
      }
    }
  }, [])

  const theme = darkMode ? {
    bg: '#111111', cardBg: '#1A1A1A', text: '#FFFFFF', textSecondary: '#AAAAAA',
    surface: '#222222', border: '#333333', inputBg: '#2A2A2A', chipBg: '#333333',
    chipText: '#FFFFFF', navBg: '#111111', navBorder: '#333333',
    heroOverlay: 'rgba(0,0,0,0.85)', shadow: '0 4px 20px rgba(0,0,0,0.3)',
  } : {
    bg: '#FFFFFF', cardBg: '#FFFFFF', text: '#111111', textSecondary: '#666666',
    surface: '#F5F5F5', border: '#E0E0E0', inputBg: '#F5F5F5', chipBg: '#F5F5F5',
    chipText: '#111111', navBg: '#FFFFFF', navBorder: '#F0F0F0',
    heroOverlay: 'rgba(0,0,0,0.72)', shadow: '0 4px 20px rgba(0,0,0,0.08)',
  }

  const showToast = useCallback((message: string, type: ToastData['type'] = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 2000)
  }, [])

  // Fix: More reliable navigation - reduce delay, update state synchronously
  const navigateTo = useCallback((screen: string) => {
    setScreenHistory(prev => [...prev, currentScreen])
    setTransitionDir('left')
    setCurrentScreen(screen)
    // Reset transition after animation
    setTimeout(() => setTransitionDir('none'), 150)
  }, [currentScreen])

  // Splash auto-transition
  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => navigateTo('home'), 2500)
      return () => clearTimeout(timer)
    }
  }, [currentScreen, navigateTo])

  const goBack = useCallback(() => {
    if (screenHistory.length > 0) {
      const prev = screenHistory[screenHistory.length - 1]
      setTransitionDir('right')
      setCurrentScreen(prev)
      setScreenHistory(h => h.slice(0, -1))
      setTimeout(() => setTransitionDir('none'), 150)
    }
  }, [screenHistory])

  const toggleWishlist = useCallback((id: number) => {
    setWishlist(prev => {
      const isRemoving = prev.includes(id)
      if (isRemoving) {
        showToast('Removed from Wishlist', 'error')
        return prev.filter(x => x !== id)
      } else {
        showToast('Added to Wishlist', 'error')
        return [...prev, id]
      }
    })
  }, [showToast])

  const addToCart = useCallback((product: Product, color: string, size: string) => {
    setCart(prev => {
      const existing = prev.findIndex(item => item.product.id === product.id && item.color === color && item.size === size)
      if (existing >= 0) {
        const updated = [...prev]
        updated[existing] = { ...updated[existing], quantity: updated[existing].quantity + 1 }
        return updated
      }
      return [...prev, { product, quantity: 1, color, size }]
    })
    showToast('Added to Cart', 'success')
  }, [showToast])

  const updateCartQty = useCallback((idx: number, qty: number) => {
    if (qty < 1) return
    setCart(prev => {
      const updated = [...prev]
      updated[idx] = { ...updated[idx], quantity: qty }
      return updated
    })
  }, [])

  const removeFromCart = useCallback((idx: number) => {
    setCart(prev => prev.filter((_, i) => i !== idx))
  }, [])

  const [couponApplied, setCouponApplied] = useState('')
  const [couponDiscount, setCouponDiscount] = useState(0)

  const applyCoupon = useCallback((code: string) => {
    const upperCode = code.trim().toUpperCase()
    if (upperCode === 'ZARA10') {
      setCouponDiscount(10)
      setCouponApplied(upperCode)
      showToast('Coupon ZARA10 applied! 10% off', 'success')
    } else if (upperCode === 'FIRST50') {
      setCouponDiscount(50)
      setCouponApplied(upperCode)
      showToast('Coupon FIRST50 applied! ₹50 off', 'success')
    } else if (upperCode === 'FASHION20') {
      setCouponDiscount(20)
      setCouponApplied(upperCode)
      showToast('Coupon FASHION20 applied! 20% off', 'success')
    } else if (upperCode) {
      showToast('Invalid coupon code', 'error')
    }
  }, [showToast])

  const cartTotal = cart.reduce((sum, item) => {
    const discount = item.product.originalPrice ? (item.product.originalPrice - item.product.price) * item.quantity : 0
    return sum + item.product.price * item.quantity - discount
  }, 0)

  const handleNav = (screen: string) => {
    if (screen === 'home') navigateTo('home')
    else if (screen === 'search') navigateTo('search')
    else if (screen === 'wishlist') navigateTo('wishlist')
    else if (screen === 'cart') navigateTo('cart')
    else if (screen === 'profile') navigateTo('profile')
    else if (screen === 'orders') navigateTo('orders')
    else if (screen === 'stores') navigateTo('stores')
    else navigateTo(screen)
  }

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product)
    setRecentlyViewed(prev => {
      const filtered = prev.filter(id => id !== product.id)
      return [product.id, ...filtered].slice(0, 5)
    })
    navigateTo('detail')
  }

  const handleMoveToCart = useCallback((product: Product) => {
    addToCart(product, product.colors[0], product.sizes[0])
    toggleWishlist(product.id)
    showToast('Moved to Cart', 'success')
    navigateTo('cart')
  }, [addToCart, toggleWishlist, showToast, navigateTo])

  const handleQuickAdd = useCallback((product: Product, size: string) => {
    addToCart(product, product.colors[0], size)
  }, [addToCart])

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash': return <SplashScreen theme={theme} />
      case 'home': return <HomeScreen onNavigate={navigateTo} onSelectProduct={handleSelectProduct} wishlist={wishlist} toggleWishlist={toggleWishlist} theme={theme} recentlyViewed={recentlyViewed} showNotifications={showNotifications} setShowNotifications={setShowNotifications} showToast={showToast} />
      case 'search': return <SearchScreen onNavigate={navigateTo} onSelectProduct={handleSelectProduct} wishlist={wishlist} toggleWishlist={toggleWishlist} theme={theme} showToast={showToast} />
      case 'listing': return <ListingScreen onSelectProduct={handleSelectProduct} onBack={goBack} wishlist={wishlist} toggleWishlist={toggleWishlist} theme={theme} showFilterModal={showFilterModal} setShowFilterModal={setShowFilterModal} onQuickAdd={handleQuickAdd} />
      case 'detail': return selectedProduct ? (
        <ProductDetailScreen product={selectedProduct} onBack={goBack} onAddToCart={(p, c, s) => { addToCart(p, c, s) }} onGoToCart={() => navigateTo('cart')} wishlist={wishlist} toggleWishlist={toggleWishlist} theme={theme} onShowReviews={() => setShowReviews(true)} onShowSizeGuide={() => setShowSizeGuide(true)} onShare={() => setShowShareSheet(true)} onShowImageZoom={() => setShowImageZoom(true)} onSelectProduct={handleSelectProduct} />
      ) : null
      case 'cart': return <CartScreen cart={cart} onUpdateQty={updateCartQty} onRemove={removeFromCart} onNavigate={navigateTo} onApplyCoupon={applyCoupon} theme={theme} couponApplied={couponApplied} couponDiscount={couponDiscount} />
      case 'checkout': return <CheckoutScreen onNavigate={navigateTo} onBack={goBack} cart={cart} theme={theme} onEditAddress={() => setShowAddressEdit(true)} />
      case 'payment': return <PaymentScreen onNavigate={navigateTo} onBack={goBack} total={cartTotal} theme={theme} />
      case 'success': return <OrderSuccessScreen onNavigate={navigateTo} theme={theme} />
      case 'profile': return <ProfileScreen onNavigate={handleNav} theme={theme} darkMode={darkMode} setDarkMode={setDarkMode} wishlistCount={wishlist.length} />
      case 'wishlist': return <WishlistScreen onBack={goBack} onSelectProduct={handleSelectProduct} wishlist={wishlist} toggleWishlist={toggleWishlist} theme={theme} onMoveToCart={handleMoveToCart} />
      case 'orders': return <OrderHistoryScreen onBack={goBack} theme={theme} />
      case 'stores': return <StoreLocatorScreen onBack={goBack} theme={theme} />
      default: return <SplashScreen theme={theme} />
    }
  }

  const showBottomNav = ['home', 'search', 'cart', 'profile', 'listing', 'wishlist', 'stores'].includes(currentScreen)

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: premiumStyles }} />
      <div className="zara-stage" style={{
        width: '100dvw', height: '100dvh', minHeight: '100dvh',
        background: darkMode
          ? 'linear-gradient(145deg, #1A1A1A 0%, #111111 30%, #0A0A0A 60%, #111111 80%, #1A1A1A 100%)'
          : 'linear-gradient(145deg, #F5F2ED 0%, #E8E3DC 30%, #D9D3CB 60%, #E8E3DC 80%, #F5F2ED 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'var(--font-poppins), Poppins, sans-serif',
        padding: 0,
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}>
        {/* Subtle background texture pattern */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(203,184,157,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(203,184,157,0.06) 0%, transparent 50%)',
          pointerEvents: 'none',
        }} />
        {/* Phone Frame */}
      <div className="zara-phone-frame" style={{
          width: 'min(430px, 100dvw, calc(100dvh * 430 / 932))',
          height: 'min(932px, 100dvh, calc(100dvw * 932 / 430))',
          aspectRatio: '430 / 932',
          borderRadius: 48,
          backgroundColor: '#111111',
          padding: 'clamp(0px, 1.9vw, 8px)',
          boxShadow: '0 40px 80px rgba(0,0,0,0.35), 0 15px 30px rgba(0,0,0,0.2), 0 0 0 1px rgba(203,184,157,0.15), inset 0 1px 0 rgba(255,255,255,0.08)',
          position: 'relative',
          flexShrink: 1,
          maxWidth: '100dvw',
          maxHeight: '100dvh',
          boxSizing: 'border-box',
        }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          // Mobile safe-area handling (iPhone notch/home-indicator)
          paddingBottom: 'env(safe-area-inset-bottom)',
          zIndex: 0,
        }} />
        {/* Gold accent line on frame */}
        <div style={{
          position: 'absolute', top: 12, left: 12, right: 12, bottom: 12,
          borderRadius: 42, border: '1px solid rgba(203,184,157,0.1)',
          pointerEvents: 'none', zIndex: 1,
        }} />
        {/* Screen Area */}
<div className="zara-screen smooth-theme-transition iphone-clip" style={{
            width: '100%', height: '100%',
            borderRadius: 42,
            overflow: 'hidden',
            position: 'relative',
            backgroundColor: theme.bg,
            /* Critical: ensure clip-path applies correctly for fixed/absolute children */
            WebkitMaskImage: "-webkit-radial-gradient(#000, #000)",
            WebkitMaskRepeat: "no-repeat",
          }}>
          {/* Dynamic Island */}
          <div style={{
            position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)',
            width: 120, height: 28, borderRadius: 20,
            backgroundColor: '#111111', zIndex: 200,
          }} />

          {/* Status Bar */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0,
            height: 44, display: 'flex', justifyContent: 'space-between',
            alignItems: 'flex-start', padding: '20px 24px 0',
            zIndex: 150, color: theme.text, fontSize: 16, fontWeight: 700,
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
          }}>
            <span style={{ fontSize: 18, lineHeight: 1, letterSpacing: -0.2 }}>9:41</span>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginTop: -3 }}>
              {/* Moon/Sun toggle icon */}
              <div onClick={() => setDarkMode(!darkMode)} style={{ cursor: 'pointer', marginLeft: 6, display: 'flex', alignItems: 'center' }}>
                {darkMode ? (
                  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#FFD700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
                ) : (
                  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={theme.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                )}
              </div>
              <svg width={19} height={19} viewBox="0 0 24 24" fill={theme.text}><path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/></svg>
              <svg width={19} height={19} viewBox="0 0 24 24" fill={theme.text}><rect x="2" y="6" width="18" height="12" rx="2" stroke={theme.text} strokeWidth="1.5" fill="none"/><rect x="4" y="8" width="12" height="8" rx="1" fill={theme.text}/><rect x="21" y="10" width="2" height="4" rx="0.5" fill={theme.text}/></svg>
            </div>
          </div>

          {/* Toast Notification */}
          <ToastNotification toast={toast} theme={theme} />

          {/* Screen Content - with slide transitions */}
<div className={`zara-screen-content ${transitionDir === 'left' ? 'screen-slide-left-enter' : transitionDir === 'right' ? 'screen-slide-right-enter' : ''}`} style={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            paddingTop: 48,
            // Prevent content from sliding under the bottom nav on iOS
            paddingBottom: showBottomNav ? 'calc(72px + env(safe-area-inset-bottom))' : 'env(safe-area-inset-bottom)',
            boxSizing: 'border-box',
            overflow: 'hidden',
            /* Important: keep all scrolling + absolute children clipped by the iPhone curve shell */
            clipPath: 'inherit',
          }}>
            {renderScreen()}
          </div>

          {/* Bottom Nav */}
          {showBottomNav && (
            <BottomNav
              active={currentScreen === 'listing' ? 'home' : currentScreen}
              onNavigate={handleNav}
              cartCount={cart.length}
              wishlistCount={wishlist.length}
              theme={theme}
            />
          )}

          {/* Reviews Modal */}
          {showReviews && selectedProduct && (
            <ReviewsModal product={selectedProduct} theme={theme} onClose={() => setShowReviews(false)} showToast={showToast} />
          )}

          {/* Size Guide Overlay */}
          {showSizeGuide && (
            <SizeGuideOverlay theme={theme} onClose={() => setShowSizeGuide(false)} />
          )}

          {/* Image Zoom Modal */}
          {showImageZoom && selectedProduct && (
            <ImageZoomModal imageSrc={ASSET(selectedProduct.image)} productName={selectedProduct.name} theme={theme} onClose={() => setShowImageZoom(false)} />
          )}

          {/* Address Edit Modal */}
          {showAddressEdit && (
            <AddressEditModal theme={theme} onClose={() => setShowAddressEdit(false)} />
          )}

          {/* Write Review Modal */}
          {showWriteReview && selectedProduct && (
            <WriteReviewModal product={selectedProduct} theme={theme} onClose={() => setShowWriteReview(false)} onSubmit={(data) => { showToast(`Review submitted! ${data.rating} stars`, 'success') }} />
          )}

          {/* Social Share Sheet */}
          {showShareSheet && <SocialShareSheet theme={theme} onClose={() => setShowShareSheet(false)} showToast={showToast} />}

          {/* Onboarding Welcome Overlay */}
          {showOnboarding && <OnboardingOverlay theme={theme} onComplete={() => { setShowOnboarding(false); if (typeof window !== 'undefined') localStorage.setItem('zara-onboarding-seen', '1') }} />}

          {/* Home Indicator */}
          <div style={{
            position: 'absolute', bottom: 6, left: '50%', transform: 'translateX(-50%)',
            width: 134, height: 5, borderRadius: 3, backgroundColor: theme.text,
            zIndex: 200, opacity: 0.2,
          }} />
        </div>
      </div>
      </div>
    </>
  )
}
