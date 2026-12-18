"use client"

import { useState, useEffect } from "react"
import { ProductItem } from "@/lib/notion"
import {
  ShoppingCart,
  AlertCircle,
  Sparkles,
  Plus,
  Minus,
  Trash2,
  X,
  CheckCircle2,
  Loader2,
  Share2,
  Check,
  Store,
  Truck,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Package,
} from "lucide-react"

function getOptimizedImageUrl(url: string | undefined, width: number, quality = 75) {
  if (!url) return "/placeholder.jpg"
  if (url.startsWith("data:") || url.endsWith(".svg") || url.startsWith("/assets/")) {
    return url
  }
  return `/_next/image?url=${encodeURIComponent(url)}&w=${width}&q=${quality}`
}

type CartItem = {
  product: ProductItem
  quantity: number
}

export function ProductSection({ products }: { products: ProductItem[] }) {
  const [activeCategory, setActiveCategory] = useState("Tutti")
  const [showSeasonal, setShowSeasonal] = useState(false)
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [copied, setCopied] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    notes: "",
  })

  // Separa prodotti disponibili (in primo piano) da fuori stagione / esauriti
  const availableProducts = products.filter((p) => p.available)
  const seasonalProducts = products.filter((p) => !p.available)

  const categories = [
    "Tutti",
    ...Array.from(
      new Set(
        availableProducts
          .flatMap((p) => p.category.split(",").map((c) => c.trim()))
          .filter(Boolean)
      )
    ),
  ]

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash.toLowerCase()
      if (hash === "#shop" || hash === "#prodotti") {
        const el = document.getElementById("shop") || document.getElementById("prodotti")
        if (el) {
          setTimeout(() => {
            el.scrollIntoView({ behavior: "smooth" })
          }, 350)
        }
      }
    }
  }, [])

  const handleShareShop = async () => {
    const shopUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/#prodotti`
        : "https://beecoop-puntovendita.vercel.app/#prodotti"

    const shareData = {
      title: "Bee Coop - La Bottega Solidale",
      text: "Scopri i prodotti siciliani autentici coltivati e creati dai soci della cooperativa Bee Coop!",
      url: shopUrl,
    }

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(shareData)
        return
      } catch (err: any) {
        if (err?.name === "AbortError") return
      }
    }

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(shopUrl)
        setCopied(true)
        setTimeout(() => setCopied(false), 2500)
      } catch (err) {
        console.error("Errore durante la copia negli appunti:", err)
      }
    }
  }

  const filteredAvailable =
    activeCategory === "Tutti"
      ? availableProducts
      : availableProducts.filter((p) =>
          p.category
            .split(",")
            .map((c) => c.trim())
            .includes(activeCategory)
        )

  const handleAddToCart = (product: ProductItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { product, quantity: 1 }]
    })
  }

  const handleUpdateQuantity = (productId: string, newQty: number) => {
    setCart((prev) => {
      if (newQty <= 0) {
        return prev.filter((item) => item.product.id !== productId)
      }
      return prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: newQty } : item
      )
    })
  }

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId))
  }

  const getCartTotal = () => {
    return cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0)
  }

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    if (cart.length === 0) return

    setIsSubmitting(true)
    try {
      const orderPayload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        notes: formData.notes,
        total: getCartTotal().toFixed(2),
        items: cart.map((item) => ({
          id: item.product.id,
          title: item.product.title,
          quantity: item.quantity,
          price: item.product.price,
        })),
      }

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload),
      })

      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.error || "Errore durante l'invio dell'ordine.")
      }

      setIsSuccess(true)
      setIsCartOpen(false)
    } catch (err: any) {
      console.error(err)
      alert(`Si è verificato un errore durante l'invio dell'ordine: ${err.message}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="prodotti"
      className="relative bg-[#faf6ef] px-5 py-20 text-stone-900 md:px-14 md:py-28"
    >
      <div id="shop" className="absolute -top-16 left-0 pointer-events-none" />

      <div className="mx-auto w-full max-w-7xl">
        {/* Intestazione Sezione */}
        <div className="relative flex flex-col items-center text-center mb-12">
          <div className="w-full flex justify-end mb-4 md:absolute md:top-0 md:right-0 md:mb-0 z-10">
            <button
              type="button"
              onClick={handleShareShop}
              className="inline-flex items-center gap-2 rounded-full border border-amber-800/20 bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-stone-700 shadow-sm transition-colors hover:border-amber-600 hover:text-amber-800 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-700 font-semibold">Link Copiato!</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5 text-amber-700" />
                  <span>Condividi lo Shop</span>
                </>
              )}
            </button>
          </div>

          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-amber-800">
            <Sparkles className="h-4 w-4 text-amber-600" /> I Frutti della Terra e dell&apos;Inclusione
          </span>
          <h2 className="mt-3 font-serif text-4xl font-light text-stone-900 md:text-6xl">
            La Nostra Bottega
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-sm sm:text-base text-stone-600 leading-relaxed">
            Solo prodotti di stagione disponibili oggi, raccolti e lavorati con cura a Enna dai soci
            della cooperativa sociale Bee Coop.
          </p>
        </div>

        {/* Filtri Categoria */}
        <div className="flex justify-center mb-10">
          <div className="flex flex-wrap justify-center gap-2 rounded-2xl border border-amber-900/10 bg-white/80 p-2 shadow-sm">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? "bg-amber-600 text-white shadow-sm font-semibold"
                    : "text-stone-700 hover:bg-amber-50 hover:text-amber-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Griglia Prodotti Disponibili (Design pulito, foto rettangolari, zero effetti invadenti) */}
        {filteredAvailable.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center text-stone-500">
            <AlertCircle className="h-10 w-10 text-amber-700/50 mb-3" />
            <p className="text-base">Nessun prodotto attualmente disponibile in questa categoria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredAvailable.map((product) => {
              const cartItem = cart.find((item) => item.product.id === product.id)
              const quantityInCart = cartItem ? cartItem.quantity : 0

              return (
                <article
                  key={product.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-amber-900/12 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
                >
                  {/* Foto rettangolare ben leggibile */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                    <img
                      src={getOptimizedImageUrl(product.src || "/placeholder.jpg", 640)}
                      alt={product.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        ;(e.target as HTMLImageElement).src =
                          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f5efe4'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2378716c' font-family='sans-serif' font-size='15'%3EFoto in arrivo%3C/text%3E%3C/svg%3E"
                      }}
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-stone-800 shadow-sm">
                      {product.category.split(",")[0] || "Bottega"}
                    </span>
                  </div>

                  {/* Dettagli Prodotto */}
                  <div className="flex flex-col flex-grow p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-xl font-medium leading-snug text-stone-900">
                        {product.title}
                      </h3>
                      <span className="shrink-0 font-sans text-lg font-bold text-amber-800">
                        €{product.price.toFixed(2)}
                      </span>
                    </div>

                    {/* Formato / Peso / Quantità sempre visibile */}
                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#4a5d23]">
                      <Package className="h-3.5 w-3.5 shrink-0" />
                      <span>Formato: {product.weight || "Confezione standard di bottega"}</span>
                    </div>

                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-stone-600">
                      {product.description ||
                        "Prodotto genuino e artigianale coltivato e lavorato con passione a Enna dai soci Bee Coop."}
                    </p>

                    {product.ingredients && (
                      <p className="mt-2 text-xs text-stone-500 italic">
                        Ingredienti: {product.ingredients}
                      </p>
                    )}

                    {/* Pulsante Carrello */}
                    <div className="mt-5 pt-4 border-t border-stone-100">
                      {quantityInCart > 0 ? (
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 p-1">
                            <button
                              type="button"
                              onClick={() => handleUpdateQuantity(product.id, quantityInCart - 1)}
                              className="p-1.5 text-stone-700 hover:text-amber-700 cursor-pointer"
                              aria-label="Riduci quantità"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-bold text-stone-900">
                              {quantityInCart}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleUpdateQuantity(product.id, quantityInCart + 1)}
                              className="p-1.5 text-stone-700 hover:text-amber-700 cursor-pointer"
                              aria-label="Aumenta quantità"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => setIsCartOpen(true)}
                            className="flex-1 rounded-full bg-amber-600 px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider text-white hover:bg-amber-700 cursor-pointer"
                          >
                            Carrello ({cart.reduce((acc, curr) => acc + curr.quantity, 0)})
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleAddToCart(product)}
                          className="flex w-full items-center justify-center gap-2 rounded-full bg-stone-900 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-amber-50 transition-colors hover:bg-amber-700 cursor-pointer"
                        >
                          <ShoppingCart className="h-4 w-4" />
                          <span>Aggiungi al Carrello</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}

        {/* Sezione Separata Richiudibile: Prossimi raccolti / Fuori stagione (non visibile immediatamente) */}
        {seasonalProducts.length > 0 && (
          <div className="mt-14 rounded-2xl border border-amber-900/15 bg-[#f5efe4]/80 p-5 sm:p-6">
            <button
              type="button"
              onClick={() => setShowSeasonal((prev) => !prev)}
              className="flex w-full items-center justify-between text-left cursor-pointer"
              aria-expanded={showSeasonal}
            >
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-stone-900">
                  Prossimi raccolti / Fuori stagione ({seasonalProducts.length})
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-stone-600">
                  Seguiamo i ritmi naturali della terra siciliana. Apri per vedere i prodotti che
                  torneranno nei prossimi raccolti.
                </p>
              </div>
              <span className="ml-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-amber-800/20 bg-white text-amber-800">
                {showSeasonal ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
              </span>
            </button>

            {showSeasonal && (
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 border-t border-amber-900/10 pt-6">
                {seasonalProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white/80 opacity-85"
                  >
                    <div className="relative aspect-[4/3] w-full bg-stone-100">
                      <img
                        src={getOptimizedImageUrl(product.src || "/placeholder.jpg", 640)}
                        alt={product.title}
                        loading="lazy"
                        className="h-full w-full object-cover grayscale-[35%]"
                        onError={(e) => {
                          const img = e.target as HTMLImageElement
                          if (product.src && img.src !== product.src) {
                            img.src = product.src
                          }
                        }}
                      />
                      <span className="absolute left-2.5 top-2.5 rounded-full bg-stone-900/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-amber-100">
                        Prossimo raccolto
                      </span>
                    </div>
                    <div className="p-4">
                      <h4 className="font-serif text-lg font-medium text-stone-800">
                        {product.title}
                      </h4>
                      <p className="mt-1 text-xs text-stone-500">
                        Formato: {product.weight || "Confezione standard"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Box Logistico Rassicurante sotto allo shop (3 icone) */}
        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3 rounded-3xl border border-amber-800/15 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
              <Store className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-stone-900">
                Ritiro gratuito in bottega
              </h3>
              <p className="mt-1 text-sm text-stone-600 leading-relaxed">
                Passa a trovarci in <strong>Via Roma Bassa, Enna</strong> e ritira il tuo ordine senza costi di spedizione.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#556b2f]/15 text-[#4a5d23]">
              <Truck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-stone-900">
                Spedizioni sicure in Italia
              </h3>
              <p className="mt-1 text-sm text-stone-600 leading-relaxed">
                Consegna in Sicilia e in tutta Italia in <strong>2–4 giorni lavorativi</strong> con imballaggi curati a mano.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-orange-800">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-stone-900">
                Pagamenti sicuri accettati
              </h3>
              <p className="mt-1 text-sm text-stone-600 leading-relaxed">
                Paga in sicurezza alla conferma d&apos;ordine tramite carta, bonifico o direttamente al ritiro in bottega.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pulsante Carrello Fluttuante */}
      {cart.length > 0 && !isCartOpen && (
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-6 right-6 z-40 flex items-center justify-center gap-3 rounded-full bg-amber-600 px-6 py-4 text-white shadow-2xl transition-transform hover:scale-105 hover:bg-amber-700 cursor-pointer"
        >
          <div className="relative">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -top-2.5 -right-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-stone-900 text-[10px] font-bold text-amber-300">
              {cart.reduce((acc, item) => acc + item.quantity, 0)}
            </span>
          </div>
          <span className="text-xs uppercase tracking-[0.2em] font-bold hidden sm:inline">
            Vedi Carrello
          </span>
        </button>
      )}

      {/* Cart Drawer Overlay */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[110] flex justify-end bg-stone-950/75 backdrop-blur-sm">
          <div className="absolute inset-0" onClick={() => setIsCartOpen(false)} />

          <div className="relative z-10 flex h-full w-full max-w-lg flex-col bg-[#faf6ef] p-6 text-stone-900 shadow-2xl md:p-8">
            <div className="flex items-center justify-between border-b border-amber-900/15 pb-4 shrink-0">
              <div className="flex items-center gap-2.5">
                <ShoppingCart className="h-5 w-5 text-amber-700" />
                <h3 className="font-serif text-2xl font-medium text-stone-900">Il tuo Carrello</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="rounded-full p-2 text-stone-500 hover:bg-stone-200 hover:text-stone-900 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-amber-900/10 bg-white p-3.5"
                >
                  <img
                    src={getOptimizedImageUrl(item.product.src || "/placeholder.jpg", 128)}
                    alt={item.product.title}
                    className="h-14 w-14 rounded-lg object-cover bg-stone-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif text-sm font-semibold text-stone-900 truncate">
                      {item.product.title}
                    </h4>
                    <p className="text-xs text-amber-800 font-medium">
                      €{item.product.price.toFixed(2)} / cad.
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <div className="flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 p-0.5">
                      <button
                        type="button"
                        onClick={() => handleUpdateQuantity(item.product.id, item.quantity - 1)}
                        className="p-1 text-stone-600 hover:text-stone-900 cursor-pointer"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => handleUpdateQuantity(item.product.id, item.quantity + 1)}
                        className="p-1 text-stone-600 hover:text-stone-900 cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveFromCart(item.product.id)}
                      className="text-[10px] text-red-600 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" /> Rimuovi
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-amber-900/15 pt-4 mt-auto shrink-0 overflow-y-auto max-h-[55vh]">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs uppercase tracking-[0.2em] text-stone-600 font-semibold">
                    Totale Ordine
                  </span>
                  <span className="font-sans text-2xl font-bold text-amber-800">
                    €{getCartTotal().toFixed(2)}
                  </span>
                </div>

                <form onSubmit={handleSubmitOrder} className="space-y-3 pb-2">
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Nome Completo *"
                    className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-xs text-stone-900 focus:border-amber-600 focus:outline-none"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Email *"
                      className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-xs text-stone-900 focus:border-amber-600 focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Telefono *"
                      className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-xs text-stone-900 focus:border-amber-600 focus:outline-none"
                    />
                  </div>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Indirizzo di spedizione (o scrivi 'Ritiro in bottega')"
                    className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-xs text-stone-900 focus:border-amber-600 focus:outline-none"
                  />
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Note o preferenze di consegna..."
                    rows={2}
                    className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-xs text-stone-900 focus:border-amber-600 focus:outline-none resize-none"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 rounded-full bg-amber-600 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-md hover:bg-amber-700 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Invio in corso...
                      </>
                    ) : (
                      "Invia l'Ordine"
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal di Successo */}
      {isSuccess && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-stone-950/80 backdrop-blur-sm p-6">
          <div className="relative w-full max-w-md rounded-3xl border border-amber-900/15 bg-[#faf6ef] p-8 text-center shadow-2xl flex flex-col items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 mb-5">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h3 className="font-serif text-3xl font-medium text-stone-900 mb-3">
              Grazie per l&apos;Ordine!
            </h3>
            <p className="text-stone-600 text-sm leading-relaxed mb-6">
              Abbiamo ricevuto la tua richiesta e l&apos;abbiamo registrata su Notion. Ti
              contatteremo a breve per confermare il pagamento e la consegna o il ritiro in bottega.
            </p>
            <button
              type="button"
              onClick={() => {
                setIsSuccess(false)
                setCart([])
                setFormData({ name: "", email: "", phone: "", address: "", notes: "" })
              }}
              className="px-8 py-3 rounded-full bg-amber-600 hover:bg-amber-700 text-xs uppercase tracking-[0.2em] font-bold text-white cursor-pointer"
            >
              Torna alla Bottega
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
