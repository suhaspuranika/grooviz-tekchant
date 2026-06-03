'use client'

import { useRef, useState, useEffect } from 'react'
import { useGuest } from '../GuestContext'

function Callout({
  id,
  label,
  style,
  arrow = 'down',
}: {
  id: string
  label: string
  style: React.CSSProperties
  arrow?: 'down' | 'up' | 'left' | 'right'
}) {
  const arrowStyle: React.CSSProperties =
    arrow === 'down'
      ? { bottom: -6, left: '50%', transform: 'translateX(-50%) rotate(45deg)' }
      : arrow === 'up'
        ? { top: -6, left: '50%', transform: 'translateX(-50%) rotate(45deg)' }
        : arrow === 'left'
          ? { left: -6, top: '50%', transform: 'translateY(-50%) rotate(45deg)' }
          : { right: -6, top: '50%', transform: 'translateY(-50%) rotate(45deg)' }

  return (
    <div id={id} className="tv-callout" style={style}>
      <div className="tv-callout-label">{label}</div>
      <div className="tv-callout-arrow" style={arrowStyle} />
    </div>
  )
}

const NAV_ITEMS = [
  { id: 'tv-callout-entertainment', label: 'Entertainment', icon: '/images/entertainment.png', bgColor: '#2196F3' },
  { id: 'tv-callout-qr', label: 'Scan Here', icon: 'qr', bgColor: '#ffffff' },
  { id: 'tv-callout-food', label: 'Orders', icon: '/images/food.png', bgColor: '#FF9800' },
  { id: 'tv-callout-events', label: 'Watch Live', icon: '/images/watch_live.png', bgColor: '#c62828' },
]

// Hardcoded entertainment packages
const PACKAGES_DATA = [
  { logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/package+logo/NETFLIX+-+280x160.png', name: 'Netflix', order: 1, package_name: 'com.netflix.mediaclient' },
  { logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/package+logo/Amazon+Prime+-+280x160.png', name: 'Prime Video', order: 2, package_name: 'com.amazon.amazonvideo.livingroom' },
  { logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/package+logo/Jio+Hotstar+-+240x140.png', name: 'Disney+ Hotstar', order: 3, package_name: 'in.startv.hotstar' },
  { logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/package+logo/Z5+-+280x160.png', name: 'ZEE5', order: 4, package_name: 'com.graymatrix.did' },
  { logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/package+logo/SONY+LIV+-+280x160+(NEW).png', name: 'Sony LIV', order: 5, package_name: 'com.sonyliv' },
  { logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/package+logo/YouTube+-+280x160.png', name: 'YouTube', order: 6, package_name: 'com.google.android.youtube.tv' },
  { logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/package+logo/Spotify+-+280x160.png', name: 'Spotify', order: 7, package_name: 'com.spotify.tv.android' },
]

const GALLERY_DATA = [
  { gallery_id: 15, gallery_title: 'Angsana Hotel Review', gallery_url: 'https://youtu.be/kIx_rpD1DGk' },
  { gallery_id: 14, gallery_title: 'Hotel Review', gallery_url: 'https://youtu.be/5EZ6rqnZpFI' },
  { gallery_id: 13, gallery_title: 'Complete Hotel Tour', gallery_url: 'https://youtu.be/IzXiDVNEXaY' },
]

interface Channel {
  channel_id: number
  channel_name: string
  logo: string
  genre: string
  type: string
  link: string
  language: string
  category: string
  resolution: string | null
  channel_status: string
  channel_order: number
}

// Hardcoded channels data
const CHANNELS_DATA: Channel[] = [
  { channel_id: 13, channel_name: 'Red Bull TV', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/13.png', genre: 'Documentary', type: 'Player', link: 'https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master_3360.m3u8', language: 'English', category: 'Documentary', resolution: '-', channel_status: 'Active', channel_order: 0 },
  { channel_id: 14, channel_name: 'Wild Earth', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/14.png', genre: 'Documentary', type: 'Player', link: 'https://wildearth-plex.amagi.tv/master.m3u8', language: 'English', category: 'Documentary', resolution: '-', channel_status: 'Active', channel_order: 0 },
  { channel_id: 17, channel_name: 'Action Hollywood Movies', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/17.png', genre: 'Movies', type: 'Player', link: 'https://amg01076-lightningintern-actionhollywood-samsungnz-82rry.amagi.tv/playlist/amg01076-lightningintern-actionhollywood-samsungnz/playlist.m3u8', language: 'English', category: 'Movies', resolution: '-', channel_status: 'Active', channel_order: 0 },
  { channel_id: 19, channel_name: 'CGTN News', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/19.png', genre: 'News', type: 'Player', link: 'https://app.ncare.live/c3VydmVyX8RpbEU9Mi8xNy8yMDE0GIDU6RgzQ6NTAgdEoaeFzbF92YWxIZTO0U0ezN1IzMyfvcGVMZEJCTEFWeVN3PTOmdFsaWRtaW51aiPhnPTI2/cgtn.stream/playlist.m3u8', language: 'English', category: 'News', resolution: '-', channel_status: 'Active', channel_order: 0 },
  { channel_id: 20, channel_name: 'DW News', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/20.png', genre: 'News', type: 'Player', link: 'https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8', language: 'English', category: 'News', resolution: '-', channel_status: 'Active', channel_order: 0 },
  { channel_id: 23, channel_name: 'CNA News', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/23.png', genre: 'News', type: 'Player', link: 'https://d2e1asnsl7br7b.cloudfront.net/7782e205e72f43aeb4a48ec97f66ebbe/index_5.m3u8', language: 'English', category: 'News', resolution: '-', channel_status: 'Active', channel_order: 0 },
  { channel_id: 39, channel_name: 'All Time Movies', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/39.png', genre: 'Movies', type: 'Player', link: 'https://cloudfrontnet.vercel.app/tplay/playout/209612/master.m3u8', language: 'Hindi', category: 'Movies', resolution: '-', channel_status: 'Active', channel_order: 0 },
  { channel_id: 42, channel_name: 'B4U Movies', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/42.png', genre: 'Movies', type: 'Player', link: 'https://amg00877-b4unew-amg00877c2-lg-in-5260.playouts.now.amagi.tv/playlist.m3u8', language: 'Hindi', category: 'Movies', resolution: '-', channel_status: 'Active', channel_order: 0 },
  { channel_id: 44, channel_name: 'Shemaroo Bollywood', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/44.png', genre: 'Movies', type: 'Player', link: 'https://cdn-uw2-prod.tsv2.amagi.tv/linear/amg00864-shemarooenterta-shemabollywood-ono/playlist.m3u8', language: 'Hindi', category: 'Movies', resolution: '-', channel_status: 'Active', channel_order: 0 },
  { channel_id: 45, channel_name: 'Joo Music', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/45.png', genre: 'Music', type: 'Player', link: 'https://livecdn.live247stream.com/joomusic/tv/playlist.m3u8', language: 'Hindi', category: 'Music', resolution: '-', channel_status: 'Active', channel_order: 0 },
  { channel_id: 59, channel_name: 'BBC Earth', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/59.png', genre: 'Documentary', type: 'Player', link: 'https://amg00793-bbcstudios-amg00793c3-lg-us-2528.playouts.now.amagi.tv/ts-us-w2-n2/playlist/amg00793-bbcstudios-bbcearta-lgus/playlist.m3u8', language: 'English', category: 'Documentary', resolution: '-', channel_status: 'Active', channel_order: 0 },
  { channel_id: 67, channel_name: 'ZooMoo', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/67.png', genre: 'Kids', type: 'Player', link: 'https://amg01553-blueantmediaasi-zoomoonz-samsungnz-rdufn.amagi.tv/playlist/amg01553-blueantmediaasi-zoomoonz-samsungnz/playlist.m3u8', language: 'English', category: 'Kids', resolution: '-', channel_status: 'Active', channel_order: 0 },
  { channel_id: 68, channel_name: 'Jungle Book', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/68.png', genre: 'Kids', type: 'Player', link: 'https://cc-4bhi5osabejc9.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-4bhi5osabejc9/junglebook.m3u8', language: 'English', category: 'Kids', resolution: '-', channel_status: 'Active', channel_order: 0 },
  { channel_id: 84, channel_name: 'BBC News', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/84.png', genre: 'News', type: 'Player', link: 'https://vs-hls-push-ww-live.akamaized.net/x=4/i=urn:bbc:pips:service:bbc_news_channel_hd/t=3840/v=pv14/b=5070016/main.m3u8', language: 'English', category: 'News', resolution: '-', channel_status: 'Active', channel_order: 0 },
  { channel_id: 85, channel_name: 'NDTV News', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/85.png', genre: 'Regional', type: 'Player', link: 'https://ndtv24x7elemarchana.akamaized.net/hls/live/2003678-b/ndtv24x7/master.m3u8', language: 'English', category: 'Regional', resolution: '-', channel_status: 'Active', channel_order: 0 },
  { channel_id: 89, channel_name: 'Al Jazeera', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/89.png', genre: 'News', type: 'Player', link: 'https://d1cy85syyhvqz5.cloudfront.net/v1/master/7b67fbda7ab859400a821e9aa0deda20ab7ca3d2/aljazeeraLive/AJE/index.m3u8', language: 'English', category: 'News', resolution: 'HD', channel_status: 'Active', channel_order: 0 },
  { channel_id: 18, channel_name: 'CNN', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/18.png', genre: 'News', type: 'Player', link: 'https://amg01448-samsungin-cnnnow-samsungin-4npqg.amagi.tv/playlist/amg01448-samsungin-cnnnow-samsungin/playlist.m3u8', language: 'English', category: 'News', resolution: '-', channel_status: 'Active', channel_order: 1 },
  { channel_id: 238, channel_name: 'Aaj Tak', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/238.png', genre: 'News', type: 'Player', link: 'https://aajtaklive-amd.akamaized.net/hls/live/2014416/aajtak/aajtaklive/live_720p/chunks.m3u8', language: 'Hindi', category: 'News', resolution: '1080p', channel_status: 'Active', channel_order: 5 },
  { channel_id: 119, channel_name: 'Tennis Channel', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/119.png', genre: 'Sports', type: 'Player', link: 'https://cdn-ue1-prod.tsv2.amagi.tv/linear/amg01444-tennischannelth-tennischannelnl-samsungnl/playlist.m3u8', language: 'English', category: 'Sports', resolution: '-', channel_status: 'Active', channel_order: 0 },
  { channel_id: 11, channel_name: 'DD SPORTS', logo: 'https://sstvlogos.s3.ap-south-1.amazonaws.com/11.png', genre: 'Sports', type: 'Player', link: 'https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/b17adfe543354fdd8d189b110617cddd/index_3.m3u8', language: 'Hindi', category: 'Sports', resolution: '-', channel_status: 'Active', channel_order: 10 },
]

const DEFAULT_SLIDES = ['/images/s1.png', '/images/s2.png', '/images/s3.png', '/images/s4.png']

export default function TVWelcome({ standalone = false, slides: slidesProp, hotelLogo }: { standalone?: boolean; slides?: string[]; hotelLogo?: string }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { guestName } = useGuest()
  const [currentSlide, setCurrentSlide] = useState(0)
  const slides = (slidesProp && slidesProp.length > 0) ? slidesProp : DEFAULT_SLIDES
  const [showChannels, setShowChannels] = useState(false)
  const [showEntertainment, setShowEntertainment] = useState(false)
  const [showFood, setShowFood] = useState(false)
  const [playingChannel, setPlayingChannel] = useState<Channel | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [cart, setCart] = useState<Record<number, number>>({})
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const tvContainerRef = useRef<HTMLDivElement>(null)
  const [showRemote, setShowRemote] = useState(false)
  const [focusedNavIndex, setFocusedNavIndex] = useState(-1)
  const [tvPoweredOn, setTvPoweredOn] = useState(true)
  const [showWelcomeScreen, setShowWelcomeScreen] = useState(true)
  const [focusedEntIndex, setFocusedEntIndex] = useState(0) // index within current entertainment row
  const [focusedFoodIndex, setFocusedFoodIndex] = useState(0) // index within food items
  const [selectedEntCategory, setSelectedEntCategory] = useState<string>('All')
  const [focusedEntRow, setFocusedEntRow] = useState(0) // 0=channels, 1=categories, 2=OTTs, 3=videos
  const [showInfo, setShowInfo] = useState(false)
  const infoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [showLiveEvent, setShowLiveEvent] = useState(false)
  const LIVE_EVENT_URL = 'https://www.youtube.com/embed/ZCZnEm2Fvno?autoplay=1&si=AKyWilQSHElI427K'

  const handleInfo = () => {
    if (showEntertainment || showFood || playingChannel || showLiveEvent) return
    if (infoTimerRef.current) clearTimeout(infoTimerRef.current)
    if (showInfo) {
      setShowInfo(false)
    } else {
      setShowInfo(true)
      // Auto-hide after 6 seconds
      infoTimerRef.current = setTimeout(() => setShowInfo(false), 6000)
    }
  }

  // D-pad navigation handler
  // Entertainment row item counts
  const entRowCounts = [
    (selectedEntCategory === 'All' ? CHANNELS_DATA : CHANNELS_DATA.filter(ch => ch.category === selectedEntCategory)).slice(0, 12).length,
    8, // categories
    PACKAGES_DATA.length, // OTTs
    GALLERY_DATA.length, // videos
  ]

  const handleDpadLeft = () => {
    if (!tvPoweredOn) return
    if (showWelcomeScreen) return
    if (showEntertainment) {
      const maxIdx = entRowCounts[focusedEntRow] - 1
      setFocusedEntIndex(prev => prev <= 0 ? maxIdx : prev - 1)
    } else if (showFood) {
      setFocusedFoodIndex(prev => prev <= 0 ? filteredFood.length - 1 : prev - 1)
    } else {
      setFocusedNavIndex(prev => prev <= 0 ? NAV_ITEMS.length - 1 : prev - 1)
    }
  }

  const handleDpadRight = () => {
    if (!tvPoweredOn) return
    if (showWelcomeScreen) return
    if (showEntertainment) {
      const maxIdx = entRowCounts[focusedEntRow] - 1
      setFocusedEntIndex(prev => prev >= maxIdx ? 0 : prev + 1)
    } else if (showFood) {
      setFocusedFoodIndex(prev => prev >= filteredFood.length - 1 ? 0 : prev + 1)
    } else {
      setFocusedNavIndex(prev => prev >= NAV_ITEMS.length - 1 ? 0 : prev + 1)
    }
  }

  const handleDpadUp = () => {
    if (!tvPoweredOn) return
    if (showWelcomeScreen) return
    if (showEntertainment) {
      setFocusedEntRow(prev => prev <= 0 ? 3 : prev - 1)
      setFocusedEntIndex(0)
    } else if (showFood) {
      setFocusedFoodIndex(prev => prev <= 0 ? filteredFood.length - 1 : prev - 1)
    }
  }

  const handleDpadDown = () => {
    if (!tvPoweredOn) return
    if (showWelcomeScreen) return
    if (showEntertainment) {
      setFocusedEntRow(prev => prev >= 3 ? 0 : prev + 1)
      setFocusedEntIndex(0)
    } else if (showFood) {
      setFocusedFoodIndex(prev => prev >= filteredFood.length - 1 ? 0 : prev + 1)
    }
  }

  const handleDpadOk = () => {
    if (!tvPoweredOn) return
    if (showWelcomeScreen) {
      setShowWelcomeScreen(false)
      if (standalone) { setShowInfo(true); infoTimerRef.current = setTimeout(() => setShowInfo(false), 6000) }
      return
    }
    if (showEntertainment) {
      if (focusedEntRow === 0) {
        // Play channel
        const filteredChannels = (selectedEntCategory === 'All' ? CHANNELS_DATA : CHANNELS_DATA.filter(ch => ch.category === selectedEntCategory)).slice(0, 12)
        const ch = filteredChannels[focusedEntIndex]
        if (ch) setPlayingChannel(ch)
      } else if (focusedEntRow === 1) {
        // Select category
        const cats = ['All', 'Movies', 'News', 'Entertainment', 'Kids', 'Music', 'Documentary', 'Devotional']
        const cat = cats[focusedEntIndex]
        if (cat) { setSelectedEntCategory(cat); setFocusedEntRow(0); setFocusedEntIndex(0) }
      } else if (focusedEntRow === 2) {
        // Open OTT
        const app = PACKAGES_DATA.sort((a, b) => a.order - b.order)[focusedEntIndex]
        if (app) window.open(`https://play.google.com/store/apps/details?id=${app.package_name}`, '_blank')
      } else if (focusedEntRow === 3) {
        // Open video
        const vid = GALLERY_DATA[focusedEntIndex]
        if (vid) window.open(vid.gallery_url, '_blank')
      }
    } else if (showFood) {
      const item = filteredFood[focusedFoodIndex]
      if (item) setCart(cc => ({ ...cc, [item.food_item_id]: (cc[item.food_item_id] || 0) + 1 }))
    } else if (focusedNavIndex >= 0 && focusedNavIndex < NAV_ITEMS.length) {
      handleNavClick(NAV_ITEMS[focusedNavIndex].id)
    }
  }

  // Food items from API
  const foodItems = [
    { food_item_id: 192, food_name: 'Orange Juice', price: 150, is_veg: 1, category: 'Juice', image_url: 'https://media.istockphoto.com/id/915657126/photo/orange-juice-glass-jar-shot-on-rustic-wooden-table.jpg?s=1024x1024&w=is&k=20&c=GNxPmms5s_r17HvED_ePlSJOUTiOPkw1WQXVL76-CzM=', is_available: 'Y', description: 'Fresh Rich in Vitamin C' },
    { food_item_id: 193, food_name: 'Mango Shake', price: 120, is_veg: 1, category: 'Juice', image_url: 'https://media.istockphoto.com/id/1248945585/photo/refresghing-mango-juice-with-sliced-alphonso-mangoes-top-view-with-dark-background.jpg?s=612x612&w=0&k=20&c=jPdmYDLSI9dYuMRiGM2VEzqaGVcgcilPPLnt39F-zzo=', is_available: 'Y', description: 'Alpanso rich real fruit pulp' },
    { food_item_id: 194, food_name: 'Chicken Biryani', price: 250, is_veg: 0, category: 'Main Course', image_url: 'https://digisignage-uploads.s3.ap-south-1.amazonaws.com/default/1762175670.jpeg', is_available: 'Y', description: '' },
    { food_item_id: 195, food_name: 'Tandoori Chicken', price: 300, is_veg: 0, category: 'Main Course', image_url: 'https://digisignage-uploads.s3.ap-south-1.amazonaws.com/default/1763612038.jpeg', is_available: 'Y', description: '' },
    { food_item_id: 196, food_name: 'Veg Biryani', price: 250, is_veg: 1, category: 'Main Course', image_url: 'https://media.istockphoto.com/id/1355635210/photo/pilau-or-vegetable-biryani.jpg?s=612x612&w=0&k=20&c=lMUERaNaQ8nxSwYKwghe0TAlF31FgkGiQJ_5LzYENlw=', is_available: 'Y', description: 'Veggies, Soya Chunks, Paneer' },
    { food_item_id: 197, food_name: 'Paneer Tikka', price: 200, is_veg: 1, category: 'Starters', image_url: 'https://orders.popskitchen.in/storage/2024/09/image-358.png', is_available: 'Y', description: '' },
    { food_item_id: 198, food_name: 'Masala Puri', price: 100, is_veg: 1, category: 'Starters', image_url: 'https://cdn.tekchant.com/default/1771422331.png', is_available: 'Y', description: 'Masala puri 1 plate' },
    { food_item_id: 199, food_name: 'Mango Guava Shot', price: 200, is_veg: 1, category: 'Juice', image_url: 'https://cdn.tekchant.com/default/1771422554.png', is_available: 'Y', description: '' },
    { food_item_id: 200, food_name: 'South Indian Thali', price: 250, is_veg: 1, category: 'Main Course', image_url: 'https://cdn.tekchant.com/default/1771422851.png', is_available: 'Y', description: 'Rice, Sambar, Chapati, Curry, Papad' },
    { food_item_id: 201, food_name: 'Masala Dosa', price: 80, is_veg: 1, category: 'Main Course', image_url: 'https://cdn.tekchant.com/default/1771423073.png', is_available: 'Y', description: '' },
    { food_item_id: 202, food_name: 'Idli Vada', price: 100, is_veg: 1, category: 'Main Course', image_url: 'https://cdn.tekchant.com/default/1771423184.png', is_available: 'Y', description: '' },
    { food_item_id: 203, food_name: 'Gulab Jamun', price: 100, is_veg: 1, category: 'Desserts', image_url: 'https://cdn.tekchant.com/default/1771423538.png', is_available: 'Y', description: 'Jamun with ice cream' },
    { food_item_id: 376, food_name: 'Veg Thali', price: 80, is_veg: 1, category: 'Main Course', image_url: '', is_available: 'Y', description: 'Rice, Sambar, Roti, Curry, Papad' },
    { food_item_id: 377, food_name: 'Tea', price: 25, is_veg: 1, category: "Chef's Special", image_url: '', is_available: 'Y', description: '' },
    { food_item_id: 378, food_name: 'Sapota Milkshake', price: 70, is_veg: 1, category: 'Juice', image_url: '', is_available: 'Y', description: '' },
    { food_item_id: 379, food_name: 'Old Fashioned', price: 549, is_veg: 1, category: 'Beverages', image_url: 'https://cdn.tekchant.com/default/1777369983.jpeg', is_available: 'Y', description: '30 ml' },
    { food_item_id: 380, food_name: 'Whisky Sour', price: 649, is_veg: 1, category: 'Beverages', image_url: 'https://cdn.tekchant.com/default/1777370042.jpeg', is_available: 'Y', description: '30 ml' },
    { food_item_id: 381, food_name: 'Daiquiri', price: 429, is_veg: 1, category: 'Beverages', image_url: 'https://cdn.tekchant.com/default/1777370085.jpeg', is_available: 'Y', description: '30 ml' },
    { food_item_id: 382, food_name: 'Pina Colada', price: 550, is_veg: 1, category: 'Beverages', image_url: 'https://cdn.tekchant.com/default/1777370117.jpeg', is_available: 'Y', description: '30 ml' },
    { food_item_id: 383, food_name: 'Margarita', price: 449, is_veg: 1, category: 'Beverages', image_url: 'https://cdn.tekchant.com/default/1777370164.jpeg', is_available: 'Y', description: '30 ml' },
  ]

  const foodCategories = ['All', ...Array.from(new Set(foodItems.map(f => f.category)))]
  const filteredFood = selectedCategory === 'All' ? foodItems : foodItems.filter(f => f.category === selectedCategory)
  const cartTotal = Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = foodItems.find(f => f.food_item_id === Number(id))
    return sum + (item ? item.price * qty : 0)
  }, 0)
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0)

  // Auto-advance slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [slides.length])

  // Live clock - client only to avoid hydration mismatch
  const [liveTime, setLiveTime] = useState('')
  const [liveDate, setLiveDate] = useState('')
  useEffect(() => {
    const update = () => {
      setLiveTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))
      setLiveDate(new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }))
    }
    update()
    const interval = setInterval(update, 30000)
    return () => clearInterval(interval)
  }, [])

  // Fullscreen toggle
  const toggleFullscreen = () => {
    const el = tvContainerRef.current
    if (!el) return
    if (!document.fullscreenElement) {
      el.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {})
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {})
    }
  }

  // Listen for fullscreen exit (e.g. pressing Escape)
  useEffect(() => {
    const handleChange = () => {
      if (!document.fullscreenElement) setIsFullscreen(false)
    }
    document.addEventListener('fullscreenchange', handleChange)
    return () => document.removeEventListener('fullscreenchange', handleChange)
  }, [])

  // Show entertainment (hardcoded data)
  const showEntertainmentPanel = () => {
    setShowEntertainment(true)
    setShowChannels(false)
    setShowFood(false)
    setFocusedEntIndex(0)
    setFocusedEntRow(0)
    setFocusedNavIndex(-1)
  }

  const handleNavClick = (itemId: string) => {
    if (itemId === 'tv-callout-entertainment') {
      showEntertainmentPanel()
    } else if (itemId === 'tv-callout-food') {
      setShowFood(true)
      setShowChannels(false)
      setShowEntertainment(false)
      setOrderPlaced(false)
      setFocusedFoodIndex(0)
      setFocusedNavIndex(-1)
    } else if (itemId === 'tv-callout-events') {
      setShowLiveEvent(true)
      setShowEntertainment(false)
      setShowFood(false)
      setPlayingChannel(null)
      setFocusedNavIndex(-1)
    }
  }

  // Load HLS stream when a channel is selected
  useEffect(() => {
    if (!playingChannel || !videoRef.current) return
    const video = videoRef.current
    const src = playingChannel.link

    if (playingChannel.type === 'OTT' || playingChannel.type === 'Intent') {
      // OTT/Intent links can't be played in browser
      return
    }

    if (src.includes('.m3u8')) {
      // Try native HLS first (Safari), then fallback to hls.js
      if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = src
        video.play().catch(() => {})
      } else {
        // Dynamically load hls.js
        import('hls.js').then(({ default: Hls }) => {
          if (Hls.isSupported()) {
            const hls = new Hls()
            hls.loadSource(src)
            hls.attachMedia(video)
            hls.on(Hls.Events.MANIFEST_PARSED, () => { video.play().catch(() => {}) })
          }
        }).catch(() => {
          // Fallback: try direct
          video.src = src
          video.play().catch(() => {})
        })
      }
    } else {
      video.src = src
      video.play().catch(() => {})
    }
  }, [playingChannel])

  return (
    <section ref={sectionRef} id="scene-tv-welcome" className="scene" style={{ background: '#0a0812', overflow: 'hidden' }}>
      <div id="room-darkness" className="absolute inset-0" style={{ background: '#020208', zIndex: 10, pointerEvents: 'none', opacity: standalone ? 0 : 1 }} />

      <div
        id="room-light"
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 35%,rgba(153,107,31,0.0) 0%,transparent 70%)',
          opacity: 0,
          zIndex: 1,
        }}
      />

      <div
        id="tv-wall-glow"
        className="absolute"
        style={{
          top: '4%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(100vw,1000px)',
          height: '60vh',
          background: 'radial-gradient(ellipse at center, rgba(100,140,255,0.15) 0%, rgba(80,120,220,0.06) 40%, transparent 70%)',
          opacity: 0,
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      {/* â”€â”€ 3D Room Environment â”€â”€ */}
      <div className="absolute inset-0" style={{ zIndex: 0, perspective: '1400px', perspectiveOrigin: '50% 42%' }}>
        {/* Back wall */}
        <div style={{
          position: 'absolute', top: '4%', left: '6%', right: '6%', bottom: '18%',
          background: 'linear-gradient(180deg, #16112a 0%, #120e22 50%, #0e0a1a 100%)',
          transform: 'translateZ(-60px)',
          borderRadius: '2px',
          boxShadow: 'inset 0 0 80px rgba(0,0,0,0.5)',
        }}>
          {/* Wallpaper texture */}
          <div style={{ position: 'absolute', inset: 0, opacity: 0.03, backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 30px, rgba(201,168,76,0.5) 30px, rgba(201,168,76,0.5) 31px)' }} />
          {/* Crown molding */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(180deg, rgba(201,168,76,0.12), transparent)', borderBottom: '1px solid rgba(201,168,76,0.06)' }} />
        </div>

        {/* Left wall with perspective */}
        <div style={{
          position: 'absolute', top: '2%', left: 0, width: '8%', bottom: '12%',
          background: 'linear-gradient(90deg, #080614 0%, #12101e 100%)',
          transform: 'rotateY(20deg)', transformOrigin: 'right center',
          boxShadow: 'inset -15px 0 30px rgba(0,0,0,0.4)',
        }} />

        {/* Right wall with perspective */}
        <div style={{
          position: 'absolute', top: '2%', right: 0, width: '8%', bottom: '12%',
          background: 'linear-gradient(270deg, #080614 0%, #12101e 100%)',
          transform: 'rotateY(-20deg)', transformOrigin: 'left center',
          boxShadow: 'inset 15px 0 30px rgba(0,0,0,0.4)',
        }} />

        {/* Ceiling */}
        <div id="tv-room-ceiling-strip" style={{
          position: 'absolute', top: 0, left: '6%', right: '6%', height: '6%',
          background: 'linear-gradient(180deg, #060410 0%, #0e0a1a 100%)',
          transform: 'rotateX(6deg)', transformOrigin: 'bottom center',
          opacity: 0,
        }}>
          <div style={{ position: 'absolute', bottom: 0, left: '25%', right: '25%', height: '2px', background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)', boxShadow: '0 0 16px rgba(201,168,76,0.2)' }} />
        </div>

        {/* Floor with perspective */}
        <div style={{
          position: 'absolute', bottom: 0, left: '4%', right: '4%', height: '20%',
          background: 'linear-gradient(180deg, #16112a 0%, #0a0812 100%)',
          transform: 'rotateX(-10deg)', transformOrigin: 'top center',
        }}>
          {/* Carpet */}
          <div style={{ position: 'absolute', inset: '8% 15%', border: '1px solid rgba(201,168,76,0.05)', borderRadius: '4px', background: 'rgba(201,168,76,0.01)' }} />
        </div>

        {/* Window (left side) */}
        <div style={{
          position: 'absolute', top: '10%', left: '9%', width: '14%', height: '38%',
          background: 'linear-gradient(180deg, rgba(20,30,60,0.4), rgba(15,20,40,0.3))',
          border: '2px solid rgba(201,168,76,0.08)', borderRadius: '2px',
          overflow: 'hidden',
        }}>
          {/* Night sky */}
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 30%, rgba(30,50,100,0.3), transparent 70%)' }} />
          {/* City lights */}
          {[{l:'20%',b:'25%'},{l:'40%',b:'20%'},{l:'60%',b:'30%'},{l:'75%',b:'22%'},{l:'35%',b:'40%'}].map((p,i) => (
            <div key={i} style={{ position:'absolute', left:p.l, bottom:p.b, width:'2px', height:'2px', borderRadius:'50%', background: i%2===0 ? 'rgba(255,200,100,0.5)' : 'rgba(100,180,255,0.4)' }} />
          ))}
          {/* Curtain left */}
          <div style={{ position:'absolute', top:0, left:0, width:'18%', height:'100%', background:'linear-gradient(90deg, rgba(50,30,70,0.9), transparent)' }} />
          {/* Curtain right */}
          <div style={{ position:'absolute', top:0, right:0, width:'18%', height:'100%', background:'linear-gradient(270deg, rgba(50,30,70,0.9), transparent)' }} />
        </div>

        {/* Bed silhouette (left side, lower) */}
        <div style={{
          position: 'absolute', bottom: '16%', left: '8%', width: '32%', height: '22%',
        }}>
          {/* Headboard */}
          <div style={{ position:'absolute', top:0, left:'5%', right:'5%', height:'40%', background:'linear-gradient(180deg, #1e1630, #16112a)', borderRadius:'3px 3px 0 0', border:'1px solid rgba(201,168,76,0.06)' }} />
          {/* Mattress */}
          <div style={{ position:'absolute', bottom:'10%', left:'2%', right:'2%', height:'45%', background:'linear-gradient(180deg, rgba(240,235,225,0.08), rgba(220,215,205,0.05))', borderRadius:'2px', border:'1px solid rgba(201,168,76,0.04)' }} />
        </div>

        {/* Bedside lamp left */}
        <div id="tv-room-lamp-shade-left" style={{
          position: 'absolute', bottom: '38%', left: '7%',
          width: '20px', height: '26px', borderRadius: '50% 50% 40% 40%',
          background: 'rgba(201,168,76,0)', boxShadow: 'none',
        }} />

        {/* Bedside lamp right */}
        <div id="tv-room-lamp-shade-right" style={{
          position: 'absolute', bottom: '38%', left: '38%',
          width: '20px', height: '26px', borderRadius: '50% 50% 40% 40%',
          background: 'rgba(201,168,76,0)', boxShadow: 'none',
        }} />

        {/* Armchair silhouette (right side) */}
        <div style={{
          position: 'absolute', bottom: '16%', right: '10%', width: '10%', height: '18%',
        }}>
          <div style={{ position:'absolute', top:0, left:'10%', right:'10%', height:'55%', background:'#1e1630', borderRadius:'4px 4px 0 0', border:'1px solid rgba(201,168,76,0.05)' }} />
          <div style={{ position:'absolute', bottom:'12%', left:0, right:0, height:'35%', background:'#1e1630', borderRadius:'3px', border:'1px solid rgba(201,168,76,0.05)' }} />
        </div>
      </div>

      {/* TV unit — 3D forward-facing */}
      <div
        id="tv-container"
        ref={tvContainerRef}
        className="absolute"
        style={{
          top: isFullscreen ? '0' : '8%',
          left: isFullscreen ? '0' : '50%',
          transform: isFullscreen ? 'none' : 'translateX(-50%)',
          zIndex: 4,
          width: isFullscreen ? '100%' : 'min(96vw, 920px)',
          height: isFullscreen ? '100%' : 'auto',
          background: isFullscreen ? '#1a1a2a' : 'transparent',
          display: isFullscreen ? 'flex' : 'block',
          flexDirection: isFullscreen ? 'column' as const : undefined,
          alignItems: isFullscreen ? 'center' : undefined,
          justifyContent: isFullscreen ? 'center' : undefined,
        }}
      >
        {/* 3D TV body wrapper — visual only, no preserve-3d to avoid pointer issues */}
        <div
          style={{
            position: 'relative',
            transform: isFullscreen ? 'none' : 'perspective(2200px) rotateX(1.5deg)',
            transition: 'transform 0.4s ease',
            width: isFullscreen ? '100%' : 'auto',
            height: isFullscreen ? '100%' : 'auto',
          }}
        >
          {/* TV back panel (depth) — decorative only */}
          {!isFullscreen && (
            <div
              style={{
                position: 'absolute',
                inset: '2px',
                background: 'linear-gradient(180deg, #1a1a22 0%, #0a0a10 100%)',
                borderRadius: 16,
                boxShadow: '0 8px 40px rgba(0,0,0,0.9), 0 2px 60px rgba(0,0,0,0.6)',
                pointerEvents: 'none',
                zIndex: 0,
              }}
            />
          )}
          {/* TV side shadow (left) — decorative only */}
          {!isFullscreen && (
            <div
              style={{
                position: 'absolute',
                top: '10px',
                left: '-6px',
                width: '12px',
                bottom: '10px',
                background: 'linear-gradient(90deg, #1a1a22 0%, #3a3a45 40%, #4a4a55 60%, #3a3a45 100%)',
                borderRadius: '6px 0 0 6px',
                pointerEvents: 'none',
                zIndex: 0,
              }}
            />
          )}
          {/* TV side shadow (right) — decorative only */}
          {!isFullscreen && (
            <div
              style={{
                position: 'absolute',
                top: '10px',
                right: '-6px',
                width: '12px',
                bottom: '10px',
                background: 'linear-gradient(270deg, #1a1a22 0%, #3a3a45 40%, #4a4a55 60%, #3a3a45 100%)',
                borderRadius: '0 6px 6px 0',
                pointerEvents: 'none',
                zIndex: 0,
              }}
            />
          )}
          {/* TV top edge — decorative only */}
          {!isFullscreen && (
            <div
              style={{
                position: 'absolute',
                top: '-6px',
                left: '10px',
                right: '10px',
                height: '12px',
                background: 'linear-gradient(180deg, #2a2a35 0%, #4a4a55 50%, #3a3a45 100%)',
                borderRadius: '6px 6px 0 0',
                pointerEvents: 'none',
                zIndex: 0,
              }}
            />
          )}
          {/* TV bottom edge — decorative only */}
          {!isFullscreen && (
            <div
              style={{
                position: 'absolute',
                bottom: '-6px',
                left: '10px',
                right: '10px',
                height: '12px',
                background: 'linear-gradient(180deg, #3a3a45 0%, #2a2a32 50%, #1a1a22 100%)',
                borderRadius: '0 0 6px 6px',
                pointerEvents: 'none',
                zIndex: 0,
              }}
            />
          )}
        <div
          style={{
            background: isFullscreen ? '#1a1a2a' : 'linear-gradient(160deg, #505058 0%, #3a3a42 15%, #2a2a32 40%, #1e1e26 100%)',
            border: isFullscreen ? 'none' : '4px solid #111118',
            borderRadius: isFullscreen ? 0 : 14,
            padding: isFullscreen ? 0 : 12,
            boxShadow: isFullscreen ? 'none' : '0 40px 120px rgba(0,0,0,0.95), 0 0 0 1px rgba(255,255,255,0.04), inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(0,0,0,0.3)',
            width: isFullscreen ? '100%' : 'auto',
            height: isFullscreen ? '100%' : 'auto',
            position: 'relative' as const,
            zIndex: 1,
          }}
        >
          {/* Glossy bezel highlight */}
          {!isFullscreen && (
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '40%',
              background: 'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 40%, transparent 100%)',
              borderRadius: '14px 14px 0 0',
              pointerEvents: 'none',
              zIndex: 1,
            }} />
          )}
          {/* Brand logo on bezel */}
          {!isFullscreen && (
            <div style={{
              position: 'absolute',
              bottom: '4px',
              left: '50%',
              transform: 'translateX(-50%)',
              fontSize: '8px',
              letterSpacing: '3px',
              color: 'rgba(201,168,76,0.5)',
              fontWeight: 700,
              textTransform: 'uppercase',
              zIndex: 6,
              pointerEvents: 'none',
            }}>
              GROOVIZ
            </div>
          )}
          {/* Power LED indicator */}
          {!isFullscreen && (
            <div style={{
              position: 'absolute',
              bottom: '7px',
              right: '16px',
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#4ade80',
              boxShadow: '0 0 8px #4ade80, 0 0 16px rgba(74,222,128,0.4)',
              zIndex: 6,
              pointerEvents: 'none',
            }} />
          )}
          <div id="tv-screen" className="tv-screen scanlines" style={{ position: 'relative', zIndex: 2, aspectRatio: isFullscreen ? undefined : '16/9', width: isFullscreen ? '100%' : undefined, height: isFullscreen ? '100%' : undefined, borderRadius: isFullscreen ? 0 : 8, overflow: 'hidden', background: '#000' }}>
            {/* Fullscreen button */}
            {/* Off */}
            <div
              id="tv-off"
              style={{
                position: 'absolute',
                inset: 0,
                background: '#030306',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 2,
                pointerEvents: 'none',
                opacity: standalone ? 0 : 1,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  border: '2px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'rgba(255,255,255,0.1)',
                  fontSize: 18,
                }}
              >
                {'\u23FB'}
              </div>
            </div>

            <div id="tv-flash" style={{ position: 'absolute', inset: 0, background: '#fff', opacity: 0, zIndex: 8, pointerEvents: 'none' }} />

            {/* Remote power off overlay */}
            {!tvPoweredOn && (
              <div style={{
                position: 'absolute',
                inset: 0,
                background: '#030306',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 15,
                pointerEvents: 'none',
              }}>
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  border: '2px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'rgba(255,60,60,0.3)',
                  fontSize: 18,
                }}>
                  {'\u23FB'}
                </div>
              </div>
            )}

            {/* On â€” guest UI */}
            <div id="tv-on" style={{ position: 'absolute', inset: 0, opacity: standalone ? 1 : 0, zIndex: 3 }}>
              {/* Welcome Screen — shows first when TV turns on */}
              {showWelcomeScreen && (
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  zIndex: 50,
                  background: 'linear-gradient(160deg, #0f1729 0%, #1a2340 30%, #0d1525 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 'clamp(16px, 4vw, 40px)',
                }}>
                  {/* Hotel Logo — top left */}
                  <div style={{
                    position: 'absolute',
                    top: 'clamp(12px, 2.5vw, 24px)',
                    left: 'clamp(12px, 2.5vw, 24px)',
                    width: 'clamp(32px, 5vw, 48px)',
                    height: 'clamp(32px, 5vw, 48px)',
                    borderRadius: '50%',
                    background: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.3)',
                    overflow: 'hidden',
                  }}>
                    {hotelLogo ? (
                      <img
                        src={hotelLogo}
                        alt="Hotel Logo"
                        style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '4px' }}
                      />
                    ) : (
                      <svg width="60%" height="60%" viewBox="0 0 24 24" fill="none">
                        <path d="M3 12L12 3l9 9" stroke="#1a2340" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M5 10v9a1 1 0 001 1h12a1 1 0 001-1v-9" stroke="#1a2340" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M9 20v-6h6v6" stroke="#1a2340" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </div>

                  {/* Welcome content */}
                  <div style={{
                    textAlign: 'center',
                    maxWidth: '80%',
                  }}>
                    {/* Guest name */}
                    <h1 style={{
                      fontSize: 'clamp(18px, 3.5vw, 32px)',
                      fontWeight: 700,
                      color: '#fff',
                      marginBottom: 'clamp(16px, 3vw, 32px)',
                      letterSpacing: '0.02em',
                    }}>
                      Welcome {guestName || 'Guest'}
                    </h1>

                    {/* Welcome message */}
                    <div style={{
                      fontSize: 'clamp(10px, 1.6vw, 16px)',
                      color: 'rgba(255,255,255,0.8)',
                      lineHeight: 1.8,
                      fontWeight: 300,
                      letterSpacing: '0.01em',
                    }}>
                      <p style={{ margin: 0 }}>We are truly delighted to have you with us.</p>
                      <p style={{ margin: 0 }}>May your stay with us be filled with relaxation, indulgence,</p>
                      <p style={{ margin: 0 }}>and memorable experiences.</p>
                      <p style={{ margin: '0.8em 0 0 0' }}>If there{'\u2019'}s anything we can assist you with,</p>
                      <p style={{ margin: 0 }}>our team is always here to help you.</p>
                      <p style={{ margin: '0.8em 0 0 0', fontStyle: 'italic', color: 'rgba(255,255,255,0.9)' }}>Relax, Unwind & Enjoy your stay</p>
                    </div>

                    {/* Continue button */}
                    <button
                      onClick={() => { setShowWelcomeScreen(false); if (standalone) { setShowInfo(true); infoTimerRef.current = setTimeout(() => setShowInfo(false), 6000) } }}
                      style={{
                        marginTop: 'clamp(20px, 4vw, 40px)',
                        padding: 'clamp(8px, 1.2vw, 14px) clamp(24px, 4vw, 44px)',
                        borderRadius: '30px',
                        border: '1.5px solid rgba(255,255,255,0.5)',
                        background: 'transparent',
                        color: '#fff',
                        fontSize: 'clamp(10px, 1.4vw, 14px)',
                        fontWeight: 600,
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 'clamp(6px, 1vw, 10px)',
                        transition: 'all 0.3s ease',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor = '#fff'; e.currentTarget.style.transform = 'scale(1.05)' }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'; e.currentTarget.style.transform = 'scale(1)' }}
                    >
                      CONTINUE
                      <span style={{ fontSize: '1.2em' }}>{'\u2192'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Slideshow background */}
              <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
                {slides.map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt={`Slide ${i + 1}`}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      opacity: currentSlide === i ? 1 : 0,
                      transition: 'opacity 1.2s ease-in-out',
                    }}
                  />
                ))}
                {/* Slight overlay to ensure UI readability */}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.4) 100%)', pointerEvents: 'none' }} />
              </div>

              {/* Header */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '14%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 3%',
                  background: 'linear-gradient(180deg,rgba(0,0,0,0.55) 0%,transparent 100%)',
                  zIndex: 2,
                }}
              >
                <div id="tv-ui-weather" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 'clamp(11px,1.4vw,14px)', color: '#fff' }}>
                  <span style={{ fontSize: '1.2em' }}>⛅</span>
                  <span style={{ fontWeight: 500 }}>32{'\u00B0'}C</span>
                </div>
                <div id="tv-ui-guest" style={{ fontSize: 'clamp(14px,2vw,20px)', fontWeight: 500, color: '#fff', letterSpacing: '0.02em' }}>
                  Welcome, {guestName || 'Guest'}
                </div>
                <div id="tv-ui-datetime" style={{ textAlign: 'right', color: '#fff', lineHeight: 1.3 }}>
                  <div style={{ fontSize: 'clamp(11px,1.4vw,14px)', fontWeight: 500 }}>{liveTime}</div>
                  <div style={{ fontSize: 'clamp(9px,1.1vw,11px)', opacity: 0.85 }}>{liveDate}</div>
                </div>
              </div>

              {/* Hotel logo - bottom left */}
              <div
                id="tv-ui-logo"
                style={{
                  position: 'absolute',
                  left: '3%',
                  bottom: '5%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 4,
                  zIndex: 2,
                }}
              >
                {hotelLogo ? (
                  <img
                    src={hotelLogo}
                    alt="Hotel Logo"
                    style={{
                      width: 'clamp(36px,5.5vw,52px)',
                      height: 'clamp(36px,5.5vw,52px)',
                      objectFit: 'contain',
                      borderRadius: '8px',
                      background: 'rgba(0,0,0,0.4)',
                      padding: '3px',
                      border: '1px solid rgba(255,255,255,0.15)',
                    }}
                  />
                ) : (
                  <>
                    <div style={{
                      width: 'clamp(32px,5vw,44px)',
                      height: 'clamp(32px,5vw,44px)',
                      borderRadius: '50%',
                      background: 'rgba(0,0,0,0.5)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 'clamp(14px,2vw,20px)',
                      color: '#fff',
                    }}>{String.fromCodePoint(127976)}</div>
                    <span style={{ fontSize: 'clamp(6px,0.8vw,9px)', color: '#fff', fontWeight: 700, letterSpacing: 1, opacity: 0.9 }}>GROOVIZ</span>
                  </>
                )}
              </div>
              {/* Bottom nav â€” app-style dock */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '5%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  display: 'flex',
                  gap: 'clamp(6px,1.5vw,14px)',
                  alignItems: 'flex-start',
                  zIndex: 2,
                  background: 'rgba(255,255,255,0.12)',
                  backdropFilter: 'blur(16px)',
                  borderRadius: 'clamp(10px,1.5vw,16px)',
                  padding: 'clamp(8px,1.2vw,14px) clamp(12px,2vw,24px)',
                  border: '1px solid rgba(255,255,255,0.15)',
                }}
              >
                {NAV_ITEMS.map((item, idx) => (
                  <div key={item.id} id={item.id.replace('callout', 'nav')} onClick={() => handleNavClick(item.id)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'clamp(3px,0.5vw,6px)', width: 'clamp(48px,7vw,72px)', cursor: 'pointer' }}>
                    <div
                      style={{
                        width: 'clamp(36px,5.5vw,52px)',
                        height: 'clamp(36px,5.5vw,52px)',
                        borderRadius: 'clamp(8px,1.2vw,12px)',
                        background: item.bgColor,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: focusedNavIndex === idx
                          ? '0 0 0 3px rgba(59,130,246,0.9), 0 0 20px rgba(59,130,246,0.5), 0 2px 8px rgba(0,0,0,0.3)'
                          : '0 2px 8px rgba(0,0,0,0.3)',
                        overflow: 'hidden',
                        transition: 'box-shadow 0.2s ease, transform 0.2s ease',
                        transform: focusedNavIndex === idx ? 'scale(1.12)' : 'scale(1)',
                      }}
                    >
                      {item.icon === 'qr' ? (
                        <svg width="75%" height="75%" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect x="0" y="0" width="7" height="7" fill="#000"/>
                          <rect x="1" y="1" width="5" height="5" fill="#fff"/>
                          <rect x="2" y="2" width="3" height="3" fill="#000"/>
                          <rect x="14" y="0" width="7" height="7" fill="#000"/>
                          <rect x="15" y="1" width="5" height="5" fill="#fff"/>
                          <rect x="16" y="2" width="3" height="3" fill="#000"/>
                          <rect x="0" y="14" width="7" height="7" fill="#000"/>
                          <rect x="1" y="15" width="5" height="5" fill="#fff"/>
                          <rect x="2" y="16" width="3" height="3" fill="#000"/>
                          <rect x="8" y="0" width="1" height="1" fill="#000"/>
                          <rect x="10" y="0" width="1" height="1" fill="#000"/>
                          <rect x="8" y="2" width="1" height="1" fill="#000"/>
                          <rect x="10" y="2" width="2" height="1" fill="#000"/>
                          <rect x="9" y="4" width="1" height="1" fill="#000"/>
                          <rect x="11" y="4" width="2" height="1" fill="#000"/>
                          <rect x="8" y="6" width="2" height="1" fill="#000"/>
                          <rect x="11" y="6" width="1" height="1" fill="#000"/>
                          <rect x="8" y="8" width="1" height="1" fill="#000"/>
                          <rect x="10" y="8" width="1" height="1" fill="#000"/>
                          <rect x="12" y="8" width="1" height="1" fill="#000"/>
                          <rect x="14" y="8" width="1" height="1" fill="#000"/>
                          <rect x="16" y="8" width="2" height="1" fill="#000"/>
                          <rect x="19" y="8" width="2" height="1" fill="#000"/>
                          <rect x="0" y="8" width="1" height="1" fill="#000"/>
                          <rect x="2" y="8" width="2" height="1" fill="#000"/>
                          <rect x="5" y="8" width="2" height="1" fill="#000"/>
                          <rect x="9" y="10" width="1" height="1" fill="#000"/>
                          <rect x="11" y="10" width="2" height="1" fill="#000"/>
                          <rect x="14" y="10" width="1" height="1" fill="#000"/>
                          <rect x="17" y="10" width="1" height="1" fill="#000"/>
                          <rect x="19" y="10" width="2" height="1" fill="#000"/>
                          <rect x="8" y="12" width="2" height="1" fill="#000"/>
                          <rect x="11" y="12" width="1" height="1" fill="#000"/>
                          <rect x="14" y="12" width="2" height="1" fill="#000"/>
                          <rect x="18" y="12" width="1" height="1" fill="#000"/>
                          <rect x="20" y="12" width="1" height="1" fill="#000"/>
                          <rect x="14" y="14" width="1" height="1" fill="#000"/>
                          <rect x="16" y="14" width="2" height="1" fill="#000"/>
                          <rect x="20" y="14" width="1" height="1" fill="#000"/>
                          <rect x="14" y="16" width="2" height="1" fill="#000"/>
                          <rect x="18" y="16" width="1" height="1" fill="#000"/>
                          <rect x="20" y="16" width="1" height="1" fill="#000"/>
                          <rect x="15" y="18" width="1" height="1" fill="#000"/>
                          <rect x="17" y="18" width="2" height="1" fill="#000"/>
                          <rect x="14" y="20" width="1" height="1" fill="#000"/>
                          <rect x="16" y="20" width="1" height="1" fill="#000"/>
                          <rect x="18" y="20" width="3" height="1" fill="#000"/>
                        </svg>
                      ) : (
                        <img
                          src={item.icon}
                          alt={item.label}
                          style={{ width: '70%', height: '70%', objectFit: 'contain' }}
                        />
                      )}
                    </div>
                    <span style={{ fontSize: 'clamp(6px,0.9vw,10px)', color: focusedNavIndex === idx ? '#3b82f6' : '#fff', textAlign: 'center', lineHeight: 1.2, opacity: focusedNavIndex === idx ? 1 : 0.9, fontWeight: focusedNavIndex === idx ? 700 : 400, transition: 'color 0.2s ease' }}>{item.label}</span>
                  </div>
                ))}
              </div>

              {/* Entertainment overlay â€” TV-style layout */}
              {/* Entertainment overlay — redesigned */}
              {showEntertainment && (
                <div style={{
                  position: 'absolute', inset: 0, zIndex: 10,
                  background: 'linear-gradient(180deg, #0a0a1a 0%, #0e0e24 100%)',
                  display: 'flex', flexDirection: 'column', overflow: 'hidden',
                }}>
                  {/* Top bar */}
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: 'clamp(8px,1.2vw,14px) clamp(16px,3vw,30px)',
                    flexShrink: 0,
                    borderBottom: '1px solid rgba(255,255,255,0.04)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(6px,0.8vw,10px)', color: '#fff', fontSize: 'clamp(10px,1.4vw,15px)' }}>
                      <span>{'\u26C5'}</span>
                      <span style={{ fontWeight: 500 }}>29{'\u00B0'}C</span>
                    </div>
                    <span style={{ fontSize: 'clamp(12px,1.8vw,20px)', color: '#fff', fontWeight: 600 }}>
                      Welcome, {guestName || 'Guest'}
                    </span>
                    <div style={{ textAlign: 'right', color: '#fff', lineHeight: 1.3 }}>
                      <div style={{ fontSize: 'clamp(10px,1.4vw,15px)', fontWeight: 500 }}>{liveTime}</div>
                      <div style={{ fontSize: 'clamp(8px,1vw,12px)', opacity: 0.6 }}>{liveDate}</div>
                    </div>
                  </div>

                  {/* Back button */}
                  <div style={{ padding: 'clamp(6px,1vw,10px) clamp(16px,3vw,30px)', flexShrink: 0 }}>
                    <button
                      onClick={() => setShowEntertainment(false)}
                      style={{
                        background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)',
                        color: '#fff', borderRadius: '6px', padding: 'clamp(4px,0.6vw,6px) clamp(10px,1.5vw,14px)',
                        fontSize: 'clamp(9px,1.2vw,13px)', cursor: 'pointer', transition: 'background 0.2s',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)' }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)' }}
                    >
                      {'\u2190'} Back
                    </button>
                  </div>

                  {/* Scrollable content */}
                  <div style={{ flex: 1, overflow: 'auto', width: '100%', padding: 'clamp(6px,1vw,12px) clamp(14px,2.5vw,24px) clamp(14px,2.5vw,24px)', scrollbarWidth: 'none', msOverflowStyle: 'none' } as React.CSSProperties}>

                    {/* Recommended Channels */}
                    <div style={{ marginBottom: 'clamp(14px,2.5vw,26px)' }}>
                      <div style={{ fontSize: 'clamp(11px,1.6vw,18px)', color: '#fff', fontWeight: 700, marginBottom: 'clamp(8px,1.2vw,12px)', borderLeft: '3px solid #3b82f6', paddingLeft: 'clamp(6px,1vw,10px)' }}>
                        Recommended Channels
                      </div>
                      <div style={{ display: 'flex', gap: 'clamp(8px,1.2vw,12px)', overflowX: 'auto', paddingBottom: '4px', scrollbarWidth: 'none', msOverflowStyle: 'none' } as React.CSSProperties}>
                        {(selectedEntCategory === 'All' ? CHANNELS_DATA : CHANNELS_DATA.filter(ch => ch.category === selectedEntCategory)).slice(0, 12).map((ch, i) => (
                          <div key={ch.channel_id || i} onClick={() => setPlayingChannel(ch)} style={{
                            flexShrink: 0,
                            width: 'clamp(80px,11vw,110px)',
                            height: 'clamp(50px,7.5vw,72px)',
                            background: '#fff',
                            borderRadius: 'clamp(8px,1.2vw,12px)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer',
                            overflow: 'hidden',
                            boxShadow: (focusedEntRow === 0 && focusedEntIndex === i)
                              ? '0 0 0 3px rgba(59,130,246,0.9), 0 0 20px rgba(59,130,246,0.4)'
                              : '0 2px 8px rgba(0,0,0,0.3)',
                            transform: (focusedEntRow === 0 && focusedEntIndex === i) ? 'scale(1.06)' : 'scale(1)',
                            transition: 'box-shadow 0.2s ease, transform 0.2s ease',
                          }}
                            onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.06)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.5)' }}
                            onMouseLeave={(e) => { if (focusedEntIndex !== i) { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.3)' } }}
                          >
                            <img src={ch.logo} alt={ch.channel_name} style={{ width: '85%', height: '85%', objectFit: 'contain' }} />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Live TV Categories */}
                    <div style={{ marginBottom: 'clamp(14px,2.5vw,26px)' }}>
                      <div style={{ fontSize: 'clamp(10px,1.4vw,16px)', color: 'rgba(255,255,255,0.85)', fontWeight: 600, marginBottom: 'clamp(8px,1.2vw,12px)' }}>
                        Live TV Categories
                      </div>
                      <div style={{ display: 'flex', gap: 'clamp(8px,1.4vw,14px)', overflowX: 'auto', paddingBottom: '4px', scrollbarWidth: 'none', msOverflowStyle: 'none' } as React.CSSProperties}>
                        {[
                          { label: 'ALL CHANNELS', img: '/images/ent_cat/All_channells.jpeg' },
                          { label: 'MOVIES', img: '/images/ent_cat/movies.jpeg' },
                          { label: 'NEWS', img: '/images/ent_cat/news.jpeg' },
                          { label: 'ENTERTAINMENT', img: '/images/ent_cat/entertainment.jpeg' },
                          { label: 'KIDS', img: '/images/ent_cat/kids.jpeg' },
                          { label: 'MUSIC', img: '/images/ent_cat/music.jpeg' },
                          { label: 'DOCUMENTARY', img: '/images/ent_cat/documentory.jpeg' },
                          { label: 'DEVOTIONAL', img: '/images/ent_cat/devotional.jpeg' },
                        ].map((cat, i) => (
                          <div key={i} onClick={() => { setSelectedEntCategory(cat.label === 'ALL CHANNELS' ? 'All' : cat.label === 'DOCUMENTARY' ? 'Documentary' : cat.label === 'DEVOTIONAL' ? 'Devotional' : cat.label.charAt(0) + cat.label.slice(1).toLowerCase()); setFocusedEntIndex(0) }} style={{
                            flexShrink: 0,
                            width: 'clamp(90px,13vw,135px)',
                            height: 'clamp(60px,9.5vw,95px)',
                            borderRadius: 'clamp(8px,1.2vw,12px)',
                            overflow: 'hidden',
                            cursor: 'pointer',
                            position: 'relative',
                            boxShadow: (focusedEntRow === 1 && focusedEntIndex === i)
                              ? '0 0 0 3px rgba(59,130,246,0.9), 0 0 20px rgba(59,130,246,0.4)'
                              : (selectedEntCategory === 'All' && cat.label === 'ALL CHANNELS') || selectedEntCategory === (cat.label === 'ALL CHANNELS' ? 'All' : cat.label === 'DOCUMENTARY' ? 'Documentary' : cat.label === 'DEVOTIONAL' ? 'Devotional' : cat.label.charAt(0) + cat.label.slice(1).toLowerCase())
                              ? '0 0 0 2px rgba(59,130,246,0.5), 0 4px 16px rgba(0,0,0,0.5)'
                              : '0 4px 12px rgba(0,0,0,0.4)',
                            transform: (focusedEntRow === 1 && focusedEntIndex === i) ? 'scale(1.06)' : 'scale(1)',
                            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                          }}
                            onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.04)' }}
                            onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
                          >
                            <img src={cat.img} alt={cat.label} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                            <div style={{
                              position: 'absolute', bottom: 0, left: 0, right: 0,
                              background: 'linear-gradient(transparent 0%, rgba(0,0,0,0.85) 100%)',
                              padding: 'clamp(14px,2vw,20px) clamp(6px,0.8vw,8px) clamp(4px,0.6vw,6px)',
                            }}>
                              <span style={{ fontSize: 'clamp(7px,1vw,11px)', color: '#fff', fontWeight: 700, letterSpacing: '0.5px' }}>
                                {cat.label}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Popular OTTs */}
                    <div style={{ marginBottom: 'clamp(14px,2.5vw,26px)' }}>
                      <div style={{ fontSize: 'clamp(10px,1.4vw,16px)', color: 'rgba(255,255,255,0.85)', fontWeight: 600, marginBottom: 'clamp(8px,1.2vw,12px)' }}>
                        Popular OTTs
                      </div>
                      <div style={{ display: 'flex', gap: 'clamp(8px,1.4vw,14px)', overflowX: 'auto', paddingBottom: '4px', scrollbarWidth: 'none', msOverflowStyle: 'none' } as React.CSSProperties}>
                        {PACKAGES_DATA.sort((a, b) => a.order - b.order).map((app, i) => (
                          <div key={app.package_name || i} onClick={() => { window.open(`https://play.google.com/store/apps/details?id=${app.package_name}`, '_blank') }} style={{
                            flexShrink: 0,
                            width: 'clamp(90px,12vw,120px)',
                            height: 'clamp(52px,7.5vw,72px)',
                            background: '#fff',
                            borderRadius: 'clamp(8px,1.2vw,12px)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer',
                            overflow: 'hidden',
                            padding: 'clamp(4px,0.8vw,8px)',
                            boxShadow: (focusedEntRow === 2 && focusedEntIndex === i)
                              ? '0 0 0 3px rgba(59,130,246,0.9), 0 0 20px rgba(59,130,246,0.4)'
                              : '0 2px 10px rgba(0,0,0,0.3)',
                            transform: (focusedEntRow === 2 && focusedEntIndex === i) ? 'scale(1.06)' : 'scale(1)',
                            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                          }}
                            onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.06)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)' }}
                            onMouseLeave={(e) => { if (!(focusedEntRow === 2 && focusedEntIndex === i)) { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)' } }}
                          >
                            <img src={app.logo} alt={app.name} style={{ width: '90%', height: '90%', objectFit: 'contain' }} />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Hotel Videos */}
                    <div style={{ marginBottom: 'clamp(14px,2.5vw,26px)' }}>
                      <div style={{ fontSize: 'clamp(10px,1.4vw,16px)', color: 'rgba(255,255,255,0.85)', fontWeight: 600, marginBottom: 'clamp(8px,1.2vw,12px)' }}>
                        Hotel Videos
                      </div>
                      <div style={{ display: 'flex', gap: 'clamp(8px,1.4vw,14px)', overflowX: 'auto', paddingBottom: '4px', scrollbarWidth: 'none', msOverflowStyle: 'none' } as React.CSSProperties}>
                        {GALLERY_DATA.map((item, i) => (
                          <a
                            key={item.gallery_id || i}
                            href={item.gallery_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              flexShrink: 0,
                              width: 'clamp(130px,18vw,180px)',
                              borderRadius: 'clamp(10px,1.5vw,14px)',
                              overflow: 'hidden',
                              textDecoration: 'none',
                              cursor: 'pointer',
                              position: 'relative',
                              boxShadow: (focusedEntRow === 3 && focusedEntIndex === i)
                                ? '0 0 0 3px rgba(59,130,246,0.9), 0 0 20px rgba(59,130,246,0.4)'
                                : '0 4px 12px rgba(0,0,0,0.4)',
                              transform: (focusedEntRow === 3 && focusedEntIndex === i) ? 'scale(1.04)' : 'scale(1)',
                              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.04)' }}
                            onMouseLeave={(e) => { if (!(focusedEntRow === 3 && focusedEntIndex === i)) e.currentTarget.style.transform = 'scale(1)' }}
                          >
                            <div style={{ width: '100%', height: 'clamp(70px,10vw,100px)', background: '#1a1a2a', position: 'relative' }}>
                              {item.gallery_url?.includes('youtu') ? (
                                <img
                                  src={`https://img.youtube.com/vi/${item.gallery_url.split('/').pop()?.split('?')[0]}/mqdefault.jpg`}
                                  alt=""
                                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                              ) : null}
                              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <div style={{ width: 'clamp(24px,3.5vw,36px)', height: 'clamp(24px,3.5vw,36px)', background: 'rgba(255,0,0,0.9)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
                                  <span style={{ fontSize: 'clamp(9px,1.2vw,14px)', color: '#fff', marginLeft: '2px' }}>{'\u25B6'}</span>
                                </div>
                              </div>
                            </div>
                            <div style={{ padding: 'clamp(6px,1vw,10px)', background: 'rgba(20,20,40,0.95)' }}>
                              <div style={{ fontSize: 'clamp(7px,1vw,11px)', color: 'rgba(255,255,255,0.85)', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {item.gallery_title}
                              </div>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* Food ordering overlay */}
              {showFood && (
                <div style={{
                  position: 'absolute', inset: 0, zIndex: 10,
                  background: '#0a0e1a',
                  display: 'flex', overflow: 'hidden',
                }}>
                  {/* Left sidebar - categories */}
                  <div style={{
                    width: 'clamp(80px,14vw,140px)',
                    background: '#0d1220',
                    borderRight: '1px solid rgba(0,200,255,0.1)',
                    display: 'flex', flexDirection: 'column',
                    padding: 'clamp(8px,1.5vw,16px) 0',
                    flexShrink: 0,
                  }}>
                    <div style={{ padding: '0 clamp(6px,1vw,12px) clamp(8px,1.5vw,14px)', fontSize: 'clamp(8px,1.2vw,13px)', color: '#00d4ff', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase' }}>
                      MENU
                    </div>
                    <div style={{ flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 'clamp(2px,0.4vw,4px)' }}>
                      {foodCategories.map(cat => (
                        <button key={cat} onClick={() => { setSelectedCategory(cat); setFocusedFoodIndex(0) }} style={{
                          padding: 'clamp(6px,1vw,10px) clamp(8px,1.2vw,14px)',
                          background: selectedCategory === cat ? 'rgba(0,200,255,0.12)' : 'transparent',
                          border: selectedCategory === cat ? '1px solid rgba(0,200,255,0.3)' : '1px solid transparent',
                          borderRadius: 'clamp(4px,0.6vw,6px)',
                          color: selectedCategory === cat ? '#00d4ff' : 'rgba(255,255,255,0.6)',
                          fontSize: 'clamp(6px,0.9vw,11px)',
                          cursor: 'pointer',
                          textAlign: 'left',
                          fontWeight: selectedCategory === cat ? 600 : 400,
                          margin: '0 clamp(4px,0.6vw,8px)',
                        }}>
                          {cat}
                        </button>
                      ))}
                    </div>
                    {/* Cart at bottom */}
                    <div style={{ padding: 'clamp(8px,1.2vw,12px)', borderTop: '1px solid rgba(0,200,255,0.1)', display: 'flex', alignItems: 'center', gap: 'clamp(4px,0.6vw,8px)' }}>
                      <span style={{ fontSize: 'clamp(12px,2vw,20px)' }}>{String.fromCodePoint(128722)}</span>
                      <span style={{ fontSize: 'clamp(7px,1vw,11px)', color: 'rgba(255,255,255,0.7)' }}>Cart ({cartCount})</span>
                    </div>
                  </div>

                  {/* Right content area */}
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    {/* Top header */}
                    <div style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: 'clamp(8px,1.2vw,12px) clamp(10px,1.5vw,16px)',
                      flexShrink: 0,
                    }}>
                      <span style={{ fontSize: 'clamp(10px,1.8vw,18px)', color: '#fff', fontWeight: 600 }}>Food Order</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(8px,1.5vw,16px)' }}>
                        {cartCount > 0 && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(4px,0.6vw,8px)', background: 'rgba(0,200,255,0.1)', border: '1px solid rgba(0,200,255,0.3)', borderRadius: 'clamp(4px,0.6vw,8px)', padding: 'clamp(3px,0.5vw,6px) clamp(8px,1.2vw,12px)' }}>
                            <span style={{ fontSize: 'clamp(7px,1vw,11px)', color: '#00d4ff', fontWeight: 600 }}>{cartCount} items</span>
                            <span style={{ fontSize: 'clamp(7px,1vw,11px)', color: '#fff' }}>{String.fromCodePoint(8377)}{cartTotal}</span>
                          </div>
                        )}
                        <button
                          onClick={() => { setShowFood(false); setCart({}); setOrderPlaced(false) }}
                          style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', borderRadius: 'clamp(4px,0.6vw,6px)', padding: 'clamp(3px,0.5vw,5px) clamp(6px,1vw,10px)', fontSize: 'clamp(7px,1vw,11px)', cursor: 'pointer' }}
                        >
                          {'\u2190'} Back
                        </button>
                      </div>
                    </div>

                    {orderPlaced ? (
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 'clamp(8px,1.5vw,16px)' }}>
                        <div style={{ fontSize: 'clamp(24px,4vw,40px)' }}>{String.fromCodePoint(9989)}</div>
                        <div style={{ fontSize: 'clamp(10px,1.5vw,16px)', color: '#4ade80', fontWeight: 600 }}>Order Placed Successfully!</div>
                        <div style={{ fontSize: 'clamp(7px,1vw,11px)', color: 'rgba(255,255,255,0.5)', textAlign: 'center' }}>
                          Your order will be delivered to Suite 2401 shortly.
                        </div>
                      </div>
                    ) : (
                      <>
                        {/* Food grid */}
                        <div style={{
                          flex: 1, overflow: 'auto', padding: 'clamp(4px,0.8vw,8px) clamp(10px,1.5vw,16px)',
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(140px,22vw,220px), 1fr))',
                          gap: 'clamp(6px,1vw,12px)',
                          alignContent: 'start',
                        }}>
                          {filteredFood.map((item, foodIdx) => {
                            const qty = cart[item.food_item_id] || 0;
                            const isFoodFocused = focusedFoodIndex === foodIdx;
                            return (
                              <div key={item.food_item_id} style={{
                                background: 'rgba(15,20,40,0.9)',
                                borderRadius: 'clamp(8px,1.2vw,12px)',
                                border: isFoodFocused ? '2px solid rgba(59,130,246,0.9)' : '1px solid rgba(0,200,255,0.08)',
                                overflow: 'hidden',
                                display: 'flex', flexDirection: 'row',
                                height: 'clamp(70px,12vw,110px)',
                                boxShadow: isFoodFocused ? '0 0 16px rgba(59,130,246,0.4)' : 'none',
                                transform: isFoodFocused ? 'scale(1.02)' : 'scale(1)',
                                transition: 'border 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease',
                              }}>
                                {/* Text content */}
                                <div style={{ flex: 1, padding: 'clamp(6px,1vw,10px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                  <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '2px' }}>
                                      <span style={{ width: '8px', height: '8px', borderRadius: '2px', border: '1.5px solid ' + (item.is_veg ? '#4ade80' : '#ef4444'), display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: item.is_veg ? '#4ade80' : '#ef4444' }}/>
                                      </span>
                                      <span style={{ fontSize: 'clamp(7px,1.1vw,12px)', color: '#fff', fontWeight: 600 }}>{item.food_name}</span>
                                    </div>
                                    {item.description && (
                                      <div style={{ fontSize: 'clamp(5px,0.7vw,9px)', color: 'rgba(255,255,255,0.4)', lineHeight: 1.3, marginTop: '2px' }}>{item.description}</div>
                                    )}
                                  </div>
                                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
                                    <span style={{ fontSize: 'clamp(8px,1.2vw,13px)', color: '#00d4ff', fontWeight: 700 }}>{String.fromCodePoint(8377)} {item.price}</span>
                                    {qty === 0 ? (
                                      <button onClick={() => setCart(cc => ({ ...cc, [item.food_item_id]: 1 }))} style={{
                                        background: 'rgba(0,200,255,0.15)', border: '1px solid rgba(0,200,255,0.4)',
                                        color: '#00d4ff', borderRadius: 'clamp(3px,0.5vw,5px)', padding: 'clamp(2px,0.4vw,4px) clamp(8px,1.2vw,12px)',
                                        fontSize: 'clamp(6px,0.9vw,10px)', cursor: 'pointer', fontWeight: 700,
                                      }}>ADD</button>
                                    ) : (
                                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <button onClick={() => setCart(cc => { const n = { ...cc }; if (n[item.food_item_id] <= 1) delete n[item.food_item_id]; else n[item.food_item_id]--; return n })} style={{
                                          width: 'clamp(14px,2vw,20px)', height: 'clamp(14px,2vw,20px)', borderRadius: '3px', border: '1px solid rgba(0,200,255,0.4)',
                                          background: 'rgba(0,200,255,0.1)', color: '#00d4ff', fontSize: 'clamp(8px,1.2vw,12px)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        }}>{String.fromCodePoint(8722)}</button>
                                        <span style={{ fontSize: 'clamp(7px,1vw,11px)', color: '#fff', minWidth: '12px', textAlign: 'center' }}>{qty}</span>
                                        <button onClick={() => setCart(cc => ({ ...cc, [item.food_item_id]: (cc[item.food_item_id] || 0) + 1 }))} style={{
                                          width: 'clamp(14px,2vw,20px)', height: 'clamp(14px,2vw,20px)', borderRadius: '3px', border: '1px solid rgba(0,200,255,0.4)',
                                          background: 'rgba(0,200,255,0.1)', color: '#00d4ff', fontSize: 'clamp(8px,1.2vw,12px)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        }}>+</button>
                                      </div>
                                    )}
                                  </div>
                                </div>
                                {/* Image */}
                                <div style={{ width: '38%', flexShrink: 0, overflow: 'hidden' }}>
                                  {item.image_url ? (
                                    <img src={item.image_url} alt={item.food_name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                  ) : (
                                    <div style={{ width: '100%', height: '100%', background: 'rgba(0,200,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'clamp(16px,2.5vw,24px)' }}>{String.fromCodePoint(127869)}</div>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Cart footer */}
                        {cartCount > 0 && (
                          <div style={{
                            padding: 'clamp(6px,1vw,10px) clamp(10px,1.5vw,16px)',
                            borderTop: '1px solid rgba(0,200,255,0.1)',
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            flexShrink: 0,
                          }}>
                            <div>
                              <span style={{ fontSize: 'clamp(7px,1vw,11px)', color: 'rgba(255,255,255,0.6)' }}>{cartCount} items </span>
                              <span style={{ fontSize: 'clamp(8px,1.2vw,13px)', color: '#00d4ff', fontWeight: 700 }}>{String.fromCodePoint(8377)}{cartTotal}</span>
                            </div>
                            <button onClick={() => setOrderPlaced(true)} style={{
                              background: '#00d4ff', border: 'none', color: '#000', borderRadius: 'clamp(4px,0.6vw,8px)',
                              padding: 'clamp(4px,0.7vw,8px) clamp(12px,2vw,20px)',
                              fontSize: 'clamp(7px,1vw,12px)', fontWeight: 700, cursor: 'pointer',
                            }}>
                              Place Order
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Video player â€” shows when a channel is selected */}
              {playingChannel && (
                <div style={{
                  position: 'absolute', inset: 0, zIndex: 20,
                  background: '#000',
                  display: 'flex', flexDirection: 'column',
                }}>
                  {/* Player header */}
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: 'clamp(4px,0.8vw,8px) clamp(8px,1.2vw,12px)',
                    background: 'rgba(0,0,0,0.8)',
                    zIndex: 2,
                  }}>
                    <button
                      onClick={() => { setPlayingChannel(null); if (videoRef.current) { videoRef.current.pause(); videoRef.current.src = '' } }}
                      style={{
                        background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
                        color: '#fff', borderRadius: '4px', padding: 'clamp(2px,0.4vw,4px) clamp(6px,1vw,10px)',
                        fontSize: 'clamp(7px,1vw,11px)', cursor: 'pointer',
                      }}
                    >
                      {'\u2190'} Back
                    </button>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(4px,0.6vw,8px)' }}>
                      {playingChannel.logo && (
                        <img src={playingChannel.logo} alt="" style={{ width: 'clamp(16px,2.5vw,24px)', height: 'clamp(16px,2.5vw,24px)', borderRadius: '3px', objectFit: 'contain' }} />
                      )}
                      <span style={{ fontSize: 'clamp(8px,1.1vw,12px)', color: '#fff', fontWeight: 500 }}>
                        {playingChannel.channel_name}
                      </span>
                    </div>
                    <span style={{ fontSize: 'clamp(6px,0.8vw,9px)', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                      {playingChannel.category}
                    </span>
                  </div>
                  {/* Video element */}
                  <div style={{ flex: 1, position: 'relative', background: '#000' }}>
                    {playingChannel.type === 'OTT' || playingChannel.type === 'Intent' ? (
                      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                        <span style={{ fontSize: 'clamp(16px,3vw,28px)' }}>{String.fromCodePoint(128250)}</span>
                        <span style={{ fontSize: 'clamp(8px,1.2vw,12px)', color: 'rgba(255,255,255,0.6)', textAlign: 'center' }}>
                          This channel requires the {playingChannel.channel_name} app
                        </span>
                      </div>
                    ) : (
                      <video
                        ref={videoRef}
                        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain' }}
                        controls
                        autoPlay
                        playsInline
                      />
                    )}
                  </div>
                </div>
              )}

              {/* Live Event Player */}
              {showLiveEvent && (
                <div style={{
                  position: 'absolute', inset: 0, zIndex: 20,
                  background: '#000',
                  display: 'flex', flexDirection: 'column',
                }}>
                  {/* Header */}
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: 'clamp(4px,0.8vw,8px) clamp(8px,1.2vw,12px)',
                    background: 'rgba(0,0,0,0.85)',
                    zIndex: 2, flexShrink: 0,
                  }}>
                    <button
                      onClick={() => setShowLiveEvent(false)}
                      style={{
                        background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
                        color: '#fff', borderRadius: '4px', padding: 'clamp(2px,0.4vw,4px) clamp(6px,1vw,10px)',
                        fontSize: 'clamp(7px,1vw,11px)', cursor: 'pointer',
                      }}
                    >
                      {'\u2190'} Back
                    </button>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(4px,0.6vw,8px)' }}>
                      <span style={{ fontSize: 'clamp(8px,1.1vw,13px)', color: '#ff4444', fontWeight: 700, letterSpacing: '1px' }}>
                        {'\u25CF'} LIVE
                      </span>
                      <span style={{ fontSize: 'clamp(8px,1.1vw,12px)', color: '#fff', fontWeight: 500 }}>
                        Watch Live Event
                      </span>
                    </div>
                    <span style={{ fontSize: 'clamp(6px,0.8vw,9px)', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                      YouTube Live
                    </span>
                  </div>
                  {/* YouTube embed */}
                  <div style={{ flex: 1, position: 'relative', background: '#000' }}>
                    <iframe
                      src={LIVE_EVENT_URL}
                      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      title="Live Event"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Console lip */}
          {!isFullscreen && <div style={{ height: 10, background: 'linear-gradient(180deg,#a89068,#8a7858)', marginTop: 6, borderRadius: '0 0 4px 4px' }} />}
        </div>
        {/* TV Stand / Mount */}
        {!isFullscreen && (
          <div style={{
            margin: '0 auto',
            width: '35%',
            height: '8px',
            background: 'linear-gradient(180deg, #444450, #2a2a35, #1a1a22)',
            borderRadius: '0 0 6px 6px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.6)',
            position: 'relative',
          }}>
            {/* Stand neck */}
            <div style={{
              position: 'absolute',
              top: '100%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '6%',
              height: '18px',
              background: 'linear-gradient(90deg, #2a2a35, #3a3a45, #2a2a35)',
              borderRadius: '0 0 3px 3px',
            }} />
            {/* Stand base */}
            <div style={{
              position: 'absolute',
              top: 'calc(100% + 18px)',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '55%',
              height: '5px',
              background: 'linear-gradient(180deg, #4a4a55, #333340, #1a1a22)',
              borderRadius: '3px',
              boxShadow: '0 3px 12px rgba(0,0,0,0.5), 0 1px 0 rgba(255,255,255,0.03)',
            }} />
          </div>
        )}
        </div>

        {/* Feature callouts â€” appear on scroll */}
        {/* Feature callouts — appear on scroll, hide when sub-panels open */}
        {!showEntertainment && !showFood && !playingChannel && !showLiveEvent && (
          <>
            {[
              { id: 'tv-callout-weather',       label: 'Weather',                  style: { top: '2%', left: '4%' } as React.CSSProperties,                                    arrow: 'down'  as const, delay: 0    },
              { id: 'tv-callout-guest',         label: 'Display Your Guest Name',  style: { top: '0%', left: '50%', transform: 'translateX(-50%)' } as React.CSSProperties,    arrow: 'down'  as const, delay: 0.08 },
              { id: 'tv-callout-datetime',      label: 'Time & Date',              style: { top: '2%', right: '4%' } as React.CSSProperties,                                   arrow: 'down'  as const, delay: 0.16 },
              { id: 'tv-callout-logo',          label: 'Display Your Hotel Logo',  style: { bottom: '28%', left: '-2%' } as React.CSSProperties,                               arrow: 'right' as const, delay: 0.24 },
              { id: 'tv-callout-content',       label: 'Display Your Content',     style: { top: '38%', right: '-4%' } as React.CSSProperties,                                 arrow: 'left'  as const, delay: 0.32 },
              { id: 'tv-callout-entertainment', label: 'Entertainment',            style: { bottom: '-10%', left: '4%' } as React.CSSProperties,                               arrow: 'up'    as const, delay: 0.40 },
              { id: 'tv-callout-qr',            label: 'Scan for AI Assistance',   style: { bottom: '-12%', left: '50%', transform: 'translateX(-50%)' } as React.CSSProperties, arrow: 'up'  as const, delay: 0.48 },
              { id: 'tv-callout-food',          label: 'Food Ordering',            style: { bottom: '-10%', right: '22%' } as React.CSSProperties,                             arrow: 'up'    as const, delay: 0.56 },
              { id: 'tv-callout-events',        label: 'Live Events',              style: { bottom: '-10%', right: '4%' } as React.CSSProperties,                              arrow: 'up'    as const, delay: 0.64 },
            ].map(({ id, label, style, arrow, delay }) => (
              <Callout
                key={id}
                id={id}
                label={label}
                style={{
                  ...style,
                  ...(standalone ? {
                    opacity: showInfo ? 1 : 0,
                    transform: `${(style.transform as string) ?? ''} translateY(${showInfo ? '0px' : '10px'})`,
                    scale: showInfo ? '1' : '0.92',
                    transition: `opacity 0.4s ease ${delay}s, transform 0.4s ease ${delay}s`,
                    pointerEvents: showInfo ? 'none' : 'none',
                  } : {}),
                }}
                arrow={arrow}
              />
            ))}
          </>
        )}
      </div>

      <div
        className="absolute top-8 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{ fontSize: 10, letterSpacing: 6, color: 'rgba(255,255,255,0.15)', textTransform: 'uppercase', zIndex: 5 }}
      >
        In-Room Experience
      </div>

      {/* TV Remote Control - toggle button always visible */}
      <div
        onClick={() => setShowRemote(!showRemote)}
        style={{
          position: standalone ? 'fixed' : 'absolute',
          bottom: '2%',
          right: '5%',
          zIndex: 61,
          cursor: 'pointer',
          background: showRemote ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.07)',
          border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: '6px',
          padding: '4px 10px',
          fontSize: 'clamp(7px, 0.9vw, 9px)',
          color: 'rgba(255,255,255,0.5)',
          letterSpacing: '0.5px',
          backdropFilter: 'blur(8px)',
          transition: 'all 0.2s ease',
          userSelect: 'none',
        }}
      >
        {showRemote ? '▼ hide remote' : '▲ remote'}
      </div>

      {/* ⓘ Info button — always visible, left of remote toggle */}
      <div
        onClick={() => handleInfo()}
        style={{
          position: standalone ? 'fixed' : 'absolute',
          bottom: '2%',
          right: 'calc(5% + clamp(64px,9vw,90px) + 8px)',
          zIndex: 61,
          cursor: 'pointer',
          background: showInfo ? 'rgba(59,91,219,0.35)' : 'rgba(255,255,255,0.07)',
          border: `1px solid ${showInfo ? 'rgba(99,179,237,0.5)' : 'rgba(255,255,255,0.15)'}`,
          borderRadius: '6px',
          padding: '4px 10px',
          fontSize: 'clamp(7px, 0.9vw, 9px)',
          color: showInfo ? '#93c5fd' : 'rgba(255,255,255,0.5)',
          letterSpacing: '0.5px',
          backdropFilter: 'blur(8px)',
          transition: 'all 0.2s ease',
          userSelect: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
        }}
        title="Show feature labels"
      >
        <span style={{ fontWeight: 700, fontStyle: 'italic', fontSize: '1.1em' }}>i</span>
        {showInfo ? 'hide info' : 'info'}
      </div>

      {/* TV Remote Control - sliding body */}
      <div
        style={{
          position: standalone ? 'fixed' : 'absolute',
          bottom: showRemote ? 'calc(2% + 28px)' : '-320px',
          right: '5%',
          zIndex: 60,
          transition: 'bottom 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        {/* Remote body */}
        <div
          style={{
            width: 'clamp(64px, 9vw, 90px)',
            background: 'linear-gradient(180deg, #2e2e3a 0%, #1e1e28 35%, #141420 100%)',
            borderRadius: '16px 16px 24px 24px',
            padding: 'clamp(10px, 1.5vw, 16px) clamp(8px, 1.2vw, 12px)',
            boxShadow: '0 10px 40px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.06), inset 0 1px 0 rgba(255,255,255,0.1)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'clamp(8px, 1.2vw, 12px)',
            position: 'relative',
          }}
        >
          {/* IR indicator */}
          <div style={{
            width: '35%',
            height: '3px',
            borderRadius: '2px',
            background: tvPoweredOn ? 'rgba(74,222,128,0.6)' : 'rgba(255,60,60,0.5)',
            boxShadow: tvPoweredOn ? '0 0 8px rgba(74,222,128,0.4)' : '0 0 6px rgba(255,60,60,0.3)',
            transition: 'all 0.3s ease',
          }} />

          {/* Power button */}
          <div
            onClick={(e) => { e.stopPropagation(); setTvPoweredOn(!tvPoweredOn); setFocusedNavIndex(-1); if (tvPoweredOn) setShowWelcomeScreen(true) }}
            style={{
              width: 'clamp(30px, 4vw, 40px)',
              height: 'clamp(30px, 4vw, 40px)',
              borderRadius: '50%',
              background: 'radial-gradient(circle at 40% 35%, #3a3a48, #1e1e28)',
              border: `2px solid ${tvPoweredOn ? 'rgba(74,222,128,0.3)' : 'rgba(255,60,60,0.3)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: tvPoweredOn ? '#4ade80' : '#ff4444',
              fontSize: 'clamp(12px, 1.6vw, 16px)',
              boxShadow: `inset 0 2px 4px rgba(0,0,0,0.4), 0 1px 0 rgba(255,255,255,0.05), 0 0 12px ${tvPoweredOn ? 'rgba(74,222,128,0.2)' : 'rgba(255,60,60,0.15)'}`,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          >
            {'\u23FB'}
          </div>

          {/* D-pad */}
          <div style={{
            width: 'clamp(52px, 6.5vw, 68px)',
            height: 'clamp(52px, 6.5vw, 68px)',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 45% 40%, #2a2a38, #181822)',
            border: '2px solid rgba(255,255,255,0.06)',
            position: 'relative',
            boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.04)',
          }}>
            {/* OK */}
            <div
              onClick={(e) => { e.stopPropagation(); handleDpadOk() }}
              style={{
                position: 'absolute', top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '36%', height: '36%',
                borderRadius: '50%',
                background: 'radial-gradient(circle, #444450, #2a2a35)',
                border: '1px solid rgba(255,255,255,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 'clamp(6px, 0.8vw, 8px)', color: 'rgba(255,255,255,0.6)',
                fontWeight: 700, cursor: 'pointer',
              }}
            >OK</div>
            {/* Up */}
            <div onClick={(e) => { e.stopPropagation(); handleDpadUp() }}
              style={{ position: 'absolute', top: '6%', left: '50%', transform: 'translateX(-50%)', cursor: 'pointer', padding: '4px' }}>
              <div style={{ width: 0, height: 0, borderLeft: '5px solid transparent', borderRight: '5px solid transparent', borderBottom: '6px solid rgba(255,255,255,0.35)' }} />
            </div>
            {/* Down */}
            <div onClick={(e) => { e.stopPropagation(); handleDpadDown() }}
              style={{ position: 'absolute', bottom: '6%', left: '50%', transform: 'translateX(-50%)', cursor: 'pointer', padding: '4px' }}>
              <div style={{ width: 0, height: 0, borderLeft: '5px solid transparent', borderRight: '5px solid transparent', borderTop: '6px solid rgba(255,255,255,0.35)' }} />
            </div>
            {/* Left */}
            <div onClick={(e) => { e.stopPropagation(); handleDpadLeft() }}
              style={{ position: 'absolute', left: '6%', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', padding: '4px' }}>
              <div style={{ width: 0, height: 0, borderTop: '5px solid transparent', borderBottom: '5px solid transparent', borderRight: '6px solid rgba(255,255,255,0.35)' }} />
            </div>
            {/* Right */}
            <div onClick={(e) => { e.stopPropagation(); handleDpadRight() }}
              style={{ position: 'absolute', right: '6%', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', padding: '4px' }}>
              <div style={{ width: 0, height: 0, borderTop: '5px solid transparent', borderBottom: '5px solid transparent', borderLeft: '6px solid rgba(255,255,255,0.35)' }} />
            </div>
          </div>

          {/* Info button — shows feature callouts */}
          <div
            onClick={(e) => { e.stopPropagation(); handleInfo() }}
            style={{
              width: 'clamp(28px, 3.5vw, 36px)',
              height: 'clamp(28px, 3.5vw, 36px)',
              borderRadius: '50%',
              background: showInfo
                ? 'radial-gradient(circle at 40% 35%, #3b5bdb, #1e3a8a)'
                : 'radial-gradient(circle at 40% 35%, #3a3a48, #1e1e28)',
              border: `2px solid ${showInfo ? 'rgba(99,179,237,0.6)' : 'rgba(255,255,255,0.08)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: showInfo ? '#93c5fd' : 'rgba(255,255,255,0.5)',
              fontSize: 'clamp(11px, 1.4vw, 14px)',
              fontWeight: 700,
              fontStyle: 'italic',
              boxShadow: showInfo
                ? 'inset 0 2px 4px rgba(0,0,0,0.4), 0 0 14px rgba(99,179,237,0.35)'
                : 'inset 0 2px 4px rgba(0,0,0,0.4)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              userSelect: 'none',
            }}
            title="Feature Info"
          >i</div>

          {/* Home / Back / Fullscreen */}
          <div style={{ display: 'flex', gap: '4px', width: '100%' }}>
            <div
              onClick={(e) => { e.stopPropagation(); setShowEntertainment(false); setShowFood(false); setPlayingChannel(null); setShowLiveEvent(false); setFocusedNavIndex(-1) }}
              style={{
                flex: 1, height: 'clamp(20px, 2.5vw, 26px)', borderRadius: '5px',
                background: 'linear-gradient(180deg, #333340, #222230)',
                border: '1px solid rgba(255,255,255,0.06)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 'clamp(10px, 1.3vw, 13px)', color: 'rgba(255,255,255,0.45)',
                cursor: 'pointer',
              }}
              title="Home"
            >{'\u2302'}</div>
            <div
              onClick={(e) => {
                e.stopPropagation()
                if (playingChannel) { setPlayingChannel(null); if (videoRef.current) { videoRef.current.pause(); videoRef.current.src = '' } }
                else if (showLiveEvent) setShowLiveEvent(false)
                else if (showEntertainment) setShowEntertainment(false)
                else if (showFood) { setShowFood(false); setCart({}); setOrderPlaced(false) }
                setFocusedNavIndex(-1)
              }}
              style={{
                flex: 1, height: 'clamp(20px, 2.5vw, 26px)', borderRadius: '5px',
                background: 'linear-gradient(180deg, #333340, #222230)',
                border: '1px solid rgba(255,255,255,0.06)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 'clamp(10px, 1.3vw, 13px)', color: 'rgba(255,255,255,0.45)',
                cursor: 'pointer',
              }}
              title="Back"
            >{'\u2190'}</div>
            <div
              onClick={(e) => { e.stopPropagation(); toggleFullscreen() }}
              style={{
                flex: 1, height: 'clamp(20px, 2.5vw, 26px)', borderRadius: '5px',
                background: 'linear-gradient(180deg, #333340, #222230)',
                border: '1px solid rgba(255,255,255,0.06)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
              }}
              title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            >
              <svg width="clamp(10px,1.2vw,13px)" height="clamp(10px,1.2vw,13px)" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                {isFullscreen ? (
                  <><polyline points="4 14 10 14 10 20" /><polyline points="20 10 14 10 14 4" /><line x1="14" y1="10" x2="21" y2="3" /><line x1="3" y1="21" x2="10" y2="14" /></>
                ) : (
                  <><polyline points="15 3 21 3 21 9" /><polyline points="9 21 3 21 3 15" /><line x1="21" y1="3" x2="14" y2="10" /><line x1="3" y1="21" x2="10" y2="14" /></>
                )}
              </svg>
            </div>
          </div>

          {/* Label */}
          <div style={{ fontSize: 'clamp(5px, 0.7vw, 7px)', letterSpacing: '2px', color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase', fontWeight: 600 }}>GROOVIZ</div>
        </div>
      </div>
    </section>
  )
}
