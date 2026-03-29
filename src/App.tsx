import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Bell,
  Camera,
  ChevronRight,
  CreditCard,
  MapPin,
  Menu as MenuIcon,
  Mic,
  PackageCheck,
  Percent,
  PlayCircle,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Star,
  Store,
  Truck,
  UserCheck,
  Wallet,
  X,
} from 'lucide-react'

type MenuItem = {
  id: number
  name: string
  price: number
  category: string
  prep: string
  rating: number
}

type Restaurant = {
  id: number
  name: string
  cuisine: string
  rating: number
  eta: string
  deliveryFee: string
  distance: string
  promoted?: boolean
  menu: MenuItem[]
}

type CartItem = MenuItem & {
  restaurantId: number
  restaurantName: string
  quantity: number
}

const restaurants: Restaurant[] = [
  {
    id: 1,
    name: 'Spice Route Kitchen',
    cuisine: 'Indian • Biryani • Curry',
    rating: 4.8,
    eta: '22-30 min',
    deliveryFee: '$1.99',
    distance: '1.4 km',
    promoted: true,
    menu: [
      { id: 101, name: 'Hyderabadi Chicken Biryani', price: 14.5, category: 'Popular', prep: '18 min', rating: 4.9 },
      { id: 102, name: 'Paneer Tikka Bowl', price: 11.2, category: 'Veg', prep: '15 min', rating: 4.7 },
      { id: 103, name: 'Butter Chicken Combo', price: 13.8, category: 'Combos', prep: '20 min', rating: 4.8 },
    ],
  },
  {
    id: 2,
    name: 'Urban Slice Pizza',
    cuisine: 'Pizza • Italian • Fast Food',
    rating: 4.6,
    eta: '18-26 min',
    deliveryFee: '$0.99',
    distance: '0.9 km',
    menu: [
      { id: 201, name: 'Truffle Mushroom Pizza', price: 16.4, category: 'Signature', prep: '16 min', rating: 4.6 },
      { id: 202, name: 'Margherita Classic', price: 10.9, category: 'Veg', prep: '12 min', rating: 4.5 },
      { id: 203, name: 'Loaded Pepperoni Feast', price: 17.2, category: 'Popular', prep: '14 min', rating: 4.8 },
    ],
  },
  {
    id: 3,
    name: 'Green Bowl Studio',
    cuisine: 'Healthy • Salads • Vegan',
    rating: 4.9,
    eta: '15-20 min',
    deliveryFee: 'Free',
    distance: '0.6 km',
    promoted: true,
    menu: [
      { id: 301, name: 'Protein Power Bowl', price: 12.6, category: 'Healthy', prep: '10 min', rating: 4.9 },
      { id: 302, name: 'Avocado Crunch Salad', price: 11.4, category: 'Fresh', prep: '8 min', rating: 4.8 },
      { id: 303, name: 'Vegan Teriyaki Box', price: 13.1, category: 'Vegan', prep: '11 min', rating: 4.7 },
    ],
  },
]

const offers = [
  { title: '50% OFF first order', code: 'MEAL50', note: 'Up to $12 discount for new users' },
  { title: 'Free delivery weekend', code: 'FREERIDE', note: 'Valid on orders above $20' },
  { title: 'Bank cashback', code: 'CARD10', note: '10% back on selected cards' },
]

const permissions = [
  { name: 'Camera', description: 'Scan QR codes, capture delivery proof, and upload profile photos.', icon: Camera },
  { name: 'Location', description: 'Enable precise address detection, nearby restaurants, and live rider tracking.', icon: MapPin },
  { name: 'Microphone', description: 'Use voice search and voice-assisted support during orders.', icon: Mic },
]

const policyCards = [
  {
    title: 'Privacy Policy',
    body: 'MealMeah protects personal data, stores only essential order and profile information, and explains how location, payments, and device permissions are used.',
  },
  {
    title: 'Terms & Conditions',
    body: 'Users, restaurants, and delivery partners agree to fair ordering rules, cancellation windows, refund handling, and lawful platform usage.',
  },
  {
    title: 'Permissions & Devices',
    body: 'The experience is designed for Android, iOS, web, and desktop with transparent permission prompts and device-aware fallbacks.',
  },
]

const trackingSteps = ['Order placed', 'Restaurant confirmed', 'Cooking in progress', 'Rider picked up', 'Almost there', 'Delivered']

function App() {
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup')
  const [authMethod, setAuthMethod] = useState<'mobile' | 'gmail'>('mobile')
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant>(restaurants[0])
  const [cart, setCart] = useState<CartItem[]>([])
  const [deliveryOption, setDeliveryOption] = useState<'priority' | 'scheduled' | 'pickup'>('priority')
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'paypal' | 'cod'>('stripe')
  const [trackingIndex, setTrackingIndex] = useState(3)
  const [mobileMenu, setMobileMenu] = useState(false)

  const addToCart = (item: MenuItem, restaurant: Restaurant) => {
    setCart((current) => {
      const existing = current.find((entry) => entry.id === item.id)
      if (existing) {
        return current.map((entry) =>
          entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry,
        )
      }

      return [
        ...current,
        {
          ...item,
          quantity: 1,
          restaurantId: restaurant.id,
          restaurantName: restaurant.name,
        },
      ]
    })
  }

  const updateQuantity = (id: number, delta: number) => {
    setCart((current) =>
      current
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart],
  )
  const deliveryCharge = deliveryOption === 'priority' ? 3.49 : deliveryOption === 'scheduled' ? 1.49 : 0
  const taxes = subtotal * 0.08
  const total = subtotal + deliveryCharge + taxes

  return (
    <main className="min-h-screen bg-[#fff8f1] text-slate-900">
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#fff4e8_0%,#fffaf6_45%,#ffe6d6_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,115,0,0.18),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(239,68,68,0.18),_transparent_28%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <header className="flex items-center justify-between rounded-[28px] border border-white/70 bg-white/75 px-4 py-4 shadow-[0_20px_60px_rgba(255,115,0,0.08)] backdrop-blur xl:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-lg shadow-orange-200">
                <Store className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xl font-bold tracking-tight">MealMeah</p>
                <p className="text-sm text-slate-500">Complete food delivery application</p>
              </div>
            </div>

            <nav className="hidden items-center gap-6 lg:flex">
              {['Restaurants', 'Offers', 'Tracking', 'Policies', 'Support'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-slate-600 transition hover:text-orange-600">
                  {item}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <button className="rounded-full border border-orange-200 px-4 py-2 text-sm font-semibold text-orange-700 transition hover:bg-orange-50">
                Add your own icon
              </button>
              <button className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
                Launch admin panel
              </button>
            </div>

            <button
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white lg:hidden"
              onClick={() => setMobileMenu((value) => !value)}
            >
              {mobileMenu ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </header>

          <AnimatePresence>
            {mobileMenu && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 overflow-hidden rounded-3xl border border-white/70 bg-white/85 p-4 shadow-lg lg:hidden"
              >
                <div className="flex flex-col gap-3">
                  {['Restaurants', 'Offers', 'Tracking', 'Policies', 'Support'].map((item) => (
                    <a key={item} href={`#${item.toLowerCase()}`} className="rounded-2xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-orange-50">
                      {item}
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="grid gap-8 py-10 lg:grid-cols-[1.08fr_0.92fr] lg:py-14 xl:gap-10">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-4 py-2 text-sm font-medium text-orange-700"
              >
                <Bell className="h-4 w-4" />
                Live-ready ordering, payments, maps, permissions, and tracking
              </motion.div>

              <h1 className="mt-5 max-w-3xl text-5xl font-black tracking-tight text-slate-950 sm:text-6xl">
                Build a production-like food delivery app with everything in one place.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                MealMeah showcases real-world food delivery essentials: mobile and Gmail sign in, restaurant discovery, menus, cart, checkout, payment gateway flow, maps, live order tracking, ads, offers, and legal policy sections for every device.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-orange-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600">
                  Start onboarding
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-800 transition hover:bg-slate-50">
                  <PlayCircle className="h-4 w-4" />
                  View app walkthrough
                </button>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  ['24/7', 'Order acceptance'],
                  ['1200+', 'Restaurants onboarded'],
                  ['6 min', 'Average pickup time'],
                  ['4.9/5', 'Customer rating'],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-[24px] border border-white/70 bg-white/80 p-5 shadow-sm">
                    <p className="text-3xl font-black text-slate-950">{value}</p>
                    <p className="mt-1 text-sm text-slate-500">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[32px] border border-white/70 bg-white/85 p-5 shadow-[0_30px_70px_rgba(15,23,42,0.08)] backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">Authentication</p>
                  <h2 className="mt-2 text-2xl font-bold">Sign in / Sign up</h2>
                </div>
                <div className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">Secure auth</div>
              </div>

              <div className="mt-5 flex rounded-2xl bg-slate-100 p-1">
                {(['signup', 'signin'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setAuthMode(mode)}
                    className={`flex-1 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                      authMode === mode ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-500'
                    }`}
                  >
                    {mode === 'signup' ? 'Create account' : 'Sign in'}
                  </button>
                ))}
              </div>

              <div className="mt-4 flex gap-3">
                {(['mobile', 'gmail'] as const).map((method) => (
                  <button
                    key={method}
                    onClick={() => setAuthMethod(method)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      authMethod === method
                        ? 'bg-orange-500 text-white'
                        : 'border border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    {method === 'mobile' ? 'Mobile number' : 'Gmail'}
                  </button>
                ))}
              </div>

              <div className="mt-5 grid gap-4">
                <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none ring-0" placeholder="Full name" />
                {authMethod === 'mobile' ? (
                  <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none ring-0" placeholder="Mobile number" />
                ) : (
                  <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none ring-0" placeholder="Gmail address" />
                )}
                <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none ring-0" placeholder="Password / OTP" />
                <button className="rounded-2xl bg-slate-950 px-4 py-3 font-semibold text-white transition hover:bg-slate-800">
                  {authMode === 'signup' ? 'Register now' : 'Continue securely'}
                </button>
              </div>

              <div className="mt-5 rounded-[28px] bg-gradient-to-br from-orange-50 to-red-50 p-4">
                <p className="text-sm font-semibold text-slate-700">Supported platforms</p>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {['Android', 'iOS', 'Web', 'Desktop'].map((platform) => (
                    <div key={platform} className="rounded-2xl bg-white px-3 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm">
                      {platform}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="restaurants" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-orange-500">Restaurant listings</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight">Browse restaurants and menus</h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">
              Explore promoted brands, best-rated restaurants, menu categories, ETA, delivery fee, and dish-level ordering with a real app style layout.
            </p>

            <div className="mt-8 grid gap-4">
              {restaurants.map((restaurant) => (
                <button
                  key={restaurant.id}
                  onClick={() => setSelectedRestaurant(restaurant)}
                  className={`rounded-[28px] border p-5 text-left transition ${
                    selectedRestaurant.id === restaurant.id
                      ? 'border-orange-300 bg-orange-50 shadow-md'
                      : 'border-slate-200 bg-white hover:border-orange-200 hover:bg-orange-50/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold">{restaurant.name}</h3>
                        {restaurant.promoted && (
                          <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-bold text-red-600">Ad</span>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-slate-500">{restaurant.cuisine}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-950 px-3 py-2 text-sm font-semibold text-white">
                      {restaurant.eta}
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-600">
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 font-semibold text-amber-700">
                      <Star className="h-4 w-4 fill-current" />
                      {restaurant.rating}
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1">{restaurant.deliveryFee} delivery</span>
                    <span className="rounded-full bg-slate-100 px-3 py-1">{restaurant.distance}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.24em] text-slate-400">Menu display</p>
                <h3 className="mt-2 text-3xl font-black">{selectedRestaurant.name}</h3>
                <p className="mt-1 text-slate-500">{selectedRestaurant.cuisine}</p>
              </div>
              <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                Open now • Delivery in {selectedRestaurant.eta}
              </div>
            </div>

            <div className="mt-6 grid gap-4">
              {selectedRestaurant.menu.map((item) => (
                <div key={item.id} className="rounded-[28px] border border-slate-200 p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-lg font-bold">{item.name}</h4>
                        <span className="rounded-full bg-orange-100 px-2.5 py-1 text-xs font-bold text-orange-700">
                          {item.category}
                        </span>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2 text-sm text-slate-500">
                        <span>{item.prep} prep</span>
                        <span>•</span>
                        <span>{item.rating} rating</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xl font-black text-slate-950">${item.price.toFixed(2)}</span>
                      <button
                        onClick={() => addToCart(item, selectedRestaurant)}
                        className="rounded-2xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
                      >
                        Add to cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="offers" className="bg-slate-950 px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-orange-300">Ads & offers</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight">Promotions designed like a real marketplace</h2>
            </div>
            <p className="max-w-2xl text-slate-300">
              Sponsored placements, coupon campaigns, bank offers, and restaurant promotions are built into the interface to mirror production food delivery apps.
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {offers.map((offer) => (
              <div key={offer.code} className="rounded-[30px] border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div className="flex items-center justify-between">
                  <div className="rounded-2xl bg-orange-500/15 p-3 text-orange-300">
                    <Percent className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-orange-400/30 px-3 py-1 text-xs font-bold text-orange-200">
                    {offer.code}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-bold">{offer.title}</h3>
                <p className="mt-3 text-slate-300">{offer.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-orange-100 p-3 text-orange-600">
                <ShoppingCart className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.24em] text-slate-400">Cart & checkout</p>
                <h2 className="text-3xl font-black">Order placement</h2>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {cart.length === 0 ? (
                <div className="rounded-[28px] border border-dashed border-slate-300 p-8 text-center text-slate-500">
                  Add menu items to see the cart update live.
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="rounded-[28px] border border-slate-200 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-bold">{item.name}</p>
                        <p className="text-sm text-slate-500">{item.restaurantName}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                        <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-slate-100 px-2 py-1">
                          <button onClick={() => updateQuantity(item.id, -1)} className="h-7 w-7 rounded-full bg-white text-lg">-</button>
                          <span className="min-w-5 text-center text-sm font-semibold">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="h-7 w-7 rounded-full bg-white text-lg">+</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-6 rounded-[28px] bg-slate-50 p-5">
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-slate-400">Delivery options</p>
              <div className="mt-4 grid gap-3">
                {[
                  ['priority', 'Priority delivery', 'Fastest rider dispatch'],
                  ['scheduled', 'Scheduled delivery', 'Choose a preferred time slot'],
                  ['pickup', 'Self pickup', 'Collect directly from restaurant'],
                ].map(([key, title, caption]) => (
                  <button
                    key={key}
                    onClick={() => setDeliveryOption(key as 'priority' | 'scheduled' | 'pickup')}
                    className={`rounded-2xl border px-4 py-4 text-left transition ${
                      deliveryOption === key
                        ? 'border-orange-300 bg-white shadow-sm'
                        : 'border-transparent bg-white/70 hover:border-slate-200'
                    }`}
                  >
                    <p className="font-bold">{title}</p>
                    <p className="text-sm text-slate-500">{caption}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-8">
            <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-600">
                  <Wallet className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.24em] text-slate-400">Payment gateway</p>
                  <h2 className="text-3xl font-black">Payment integration</h2>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {[
                  ['stripe', 'Stripe API'],
                  ['paypal', 'PayPal'],
                  ['cod', 'Cash on delivery'],
                ].map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setPaymentMethod(key as 'stripe' | 'paypal' | 'cod')}
                    className={`rounded-2xl border px-4 py-4 text-left font-semibold transition ${
                      paymentMethod === key
                        ? 'border-slate-950 bg-slate-950 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="mt-5 rounded-[28px] bg-slate-50 p-5">
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>Gateway status</span>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-1 font-semibold text-emerald-700">API ready</span>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Cardholder / Wallet name" />
                  <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Card number / UPI / Token" />
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="MM/YY" />
                  <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="CVV" />
                  <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Promo code" />
                </div>
              </div>

              <div className="mt-5 space-y-3 rounded-[28px] border border-slate-200 p-5 text-sm">
                <div className="flex items-center justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                <div className="flex items-center justify-between"><span>Delivery</span><span>${deliveryCharge.toFixed(2)}</span></div>
                <div className="flex items-center justify-between"><span>Taxes & fees</span><span>${taxes.toFixed(2)}</span></div>
                <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-lg font-black"><span>Total</span><span>${total.toFixed(2)}</span></div>
                <button className="mt-2 w-full rounded-2xl bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-600">
                  Place order now
                </button>
              </div>
            </div>

            <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-blue-100 p-3 text-blue-600">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.24em] text-slate-400">Google Maps support</p>
                  <h2 className="text-3xl font-black">Address & location module</h2>
                </div>
              </div>

              <div className="mt-5 rounded-[30px] bg-[linear-gradient(135deg,#dbeafe_0%,#eff6ff_40%,#fee2e2_100%)] p-5">
                <div className="rounded-[24px] border border-white/70 bg-white/70 p-5 backdrop-blur">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold">Current delivery address</p>
                      <p className="mt-1 text-sm text-slate-600">221B Baker Street, Downtown, City Center</p>
                    </div>
                    <button className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">Detect location</button>
                  </div>
                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {['Google Maps API', 'Saved addresses', 'Pin-drop accuracy'].map((item) => (
                      <div key={item} className="rounded-2xl bg-white px-3 py-4 text-center text-sm font-semibold text-slate-700 shadow-sm">
                        {item}
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 h-56 rounded-[24px] border border-white/70 bg-[linear-gradient(135deg,#f8fafc_0%,#e2e8f0_100%)] p-4">
                    <div className="flex h-full flex-col justify-between rounded-[20px] border border-dashed border-slate-300 bg-white/60 p-4">
                      <div className="flex items-center justify-between text-sm text-slate-500">
                        <span>Interactive map preview</span>
                        <span>Maps + geocoding + rider route</span>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="rounded-2xl bg-orange-100 p-3 text-center text-sm font-bold text-orange-700">Restaurant</div>
                        <div className="rounded-2xl bg-blue-100 p-3 text-center text-sm font-bold text-blue-700">Rider</div>
                        <div className="rounded-2xl bg-emerald-100 p-3 text-center text-sm font-bold text-emerald-700">Customer</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="tracking" className="bg-[linear-gradient(180deg,#fff7ed_0%,#ffffff_100%)] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-orange-500">Live order tracking</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight">Track every order in real time</h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">
              Production-like status updates for customers, restaurants, and riders with timeline progress, ETA, and delivery confirmation.
            </p>

            <div className="mt-8 space-y-4">
              {trackingSteps.map((step, index) => (
                <button
                  key={step}
                  onClick={() => setTrackingIndex(index)}
                  className={`flex w-full items-center gap-4 rounded-[26px] border px-4 py-4 text-left transition ${
                    index <= trackingIndex
                      ? 'border-emerald-200 bg-emerald-50'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full ${index <= trackingIndex ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-500'}`}>
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-bold">{step}</p>
                    <p className="text-sm text-slate-500">{index <= trackingIndex ? 'Completed or active' : 'Upcoming'}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.24em] text-slate-400">Order #MM-2048</p>
                <h3 className="mt-2 text-3xl font-black">Delivery control panel</h3>
              </div>
              <div className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">Live</div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                { label: 'Rider ETA', value: '8 min', Icon: Truck },
                { label: 'Kitchen status', value: 'Packed', Icon: PackageCheck },
                { label: 'Support', value: 'Available', Icon: UserCheck },
              ].map(({ label, value, Icon }) => {
                return (
                  <div key={label} className="rounded-[26px] bg-slate-50 p-4">
                    <Icon className="h-5 w-5 text-orange-500" />
                    <p className="mt-3 text-sm text-slate-500">{label}</p>
                    <p className="text-xl font-black">{value}</p>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 rounded-[28px] bg-slate-950 p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Driver</p>
                  <p className="mt-2 text-2xl font-bold">Alex • Bike courier</p>
                </div>
                <div className="rounded-full bg-white/10 px-3 py-1 text-sm">4.9 rating</div>
              </div>
              <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-orange-400 to-emerald-400" style={{ width: `${((trackingIndex + 1) / trackingSteps.length) * 100}%` }} />
              </div>
              <div className="mt-4 flex items-center justify-between text-sm text-slate-300">
                <span>Progress: {trackingSteps[trackingIndex]}</span>
                <span>Estimated arrival in 8 minutes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-orange-500">Permissions & devices</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight">Transparent access across all devices</h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              MealMeah includes clear permission messaging for Android, iOS, web, and desktop so users understand why camera, location, and microphone access are requested.
            </p>

            <div className="mt-8 grid gap-4">
              {permissions.map(({ name, description, icon: Icon }) => (
                <div key={name} className="rounded-[28px] border border-slate-200 p-5">
                  <div className="flex items-start gap-4">
                    <div className="rounded-2xl bg-orange-100 p-3 text-orange-600">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{name} permission</h3>
                      <p className="mt-2 leading-7 text-slate-600">{description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: 'Android', Icon: Smartphone },
                { label: 'iOS', Icon: Smartphone },
                { label: 'Web', Icon: ShieldCheck },
                { label: 'Desktop', Icon: CreditCard },
              ].map(({ label, Icon }) => {
                return (
                  <div key={label} className="rounded-[26px] bg-slate-50 p-4 text-center">
                    <Icon className="mx-auto h-6 w-6 text-slate-700" />
                    <p className="mt-3 font-bold">{label}</p>
                  </div>
                )
              })}
            </div>
          </div>

          <div id="policies" className="rounded-[32px] border border-slate-200 bg-slate-950 p-6 text-white shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-orange-300">Legal pages</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight">Privacy, policies, and terms</h2>
            <div className="mt-8 space-y-4">
              {policyCards.map((card) => (
                <div key={card.title} className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                  <h3 className="text-xl font-bold">{card.title}</h3>
                  <p className="mt-3 leading-7 text-slate-300">{card.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-[28px] bg-white/5 p-5">
              <p className="text-sm font-semibold text-slate-300">Custom icon support</p>
              <p className="mt-2 leading-7 text-slate-300">
                The app is ready for your own brand icon and app identity. Replace the favicon and platform icons with your final MealMeah assets whenever you are ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-2xl font-black">MealMeah</p>
            <p className="mt-2 text-slate-500">A complete production-like food delivery application concept.</p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm font-semibold text-slate-600">
            <span className="rounded-full bg-slate-100 px-4 py-2">Sign in</span>
            <span className="rounded-full bg-slate-100 px-4 py-2">Sign up</span>
            <span className="rounded-full bg-slate-100 px-4 py-2">Privacy Policy</span>
            <span className="rounded-full bg-slate-100 px-4 py-2">Terms & Conditions</span>
            <span className="rounded-full bg-slate-100 px-4 py-2">Permissions</span>
          </div>
        </div>
      </footer>
    </main>
  )
}

export default App
