"use client"

import { useState } from "react"
import { GalleryItem } from "@/lib/notion"
import { Camera, X, Maximize2 } from "lucide-react"

function getImageUrl(url: string | undefined, width = 828) {
  if (!url) return "/placeholder.jpg"
  if (url.startsWith("data:") || url.endsWith(".svg") || url.startsWith("/assets/")) {
    return url
  }
  return `/_next/image?url=${encodeURIComponent(url)}&w=${width}&q=75`
}

export function CommunityGallery({ images }: { images: GalleryItem[] }) {
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null)

  if (!images || images.length === 0) return null

  return (
    <section
      id="galleria"
      className="relative bg-[#faf6ef] text-stone-900 py-20 md:py-28 px-5 sm:px-8 md:px-14 border-t border-amber-900/10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Intestazione */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.3em] text-amber-800">
            <Camera className="h-4 w-4 text-amber-600" />
            <span>Scatti dalla Cooperativa</span>
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-light text-stone-900">
            La Nostra Galleria
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-stone-600">
            Momenti autentici dalla bottega di Enna, dai campi di Borgo Cascino e dal lavoro quotidiano dei nostri soci.
          </p>
        </div>

        {/* Griglia Fotografica Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((item, idx) => (
            <button
              key={`${item.src}-${idx}`}
              type="button"
              onClick={() => setActiveImage(item)}
              className="group relative overflow-hidden rounded-2xl border border-amber-900/12 bg-white shadow-sm text-left transition-shadow hover:shadow-md cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                <img
                  src={getImageUrl(item.src, 640)}
                  alt={item.description || item.title || "Galleria Bee Coop"}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    const img = e.target as HTMLImageElement
                    if (item.src && img.src !== item.src) {
                      img.src = item.src
                    }
                  }}
                />
                <div className="absolute inset-0 bg-stone-950/0 group-hover:bg-stone-950/25 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 rounded-full bg-stone-950/75 px-3.5 py-1.5 text-xs text-amber-100 backdrop-blur-sm">
                    <Maximize2 className="h-3.5 w-3.5" />
                    Ingrandisci
                  </span>
                </div>
              </div>
              {(item.title || item.description) && (
                <div className="p-4">
                  {item.title && (
                    <h3 className="font-serif text-lg font-medium text-stone-900 leading-snug">
                      {item.title}
                    </h3>
                  )}
                  {item.description && (
                    <p className="mt-1 text-xs sm:text-sm text-stone-600 line-clamp-2">
                      {item.description}
                    </p>
                  )}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activeImage && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center bg-stone-950/90 backdrop-blur-sm p-4 sm:p-8"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveImage(null)}
              className="absolute -top-11 right-0 rounded-full bg-white/15 p-2 text-white hover:bg-white/25 cursor-pointer"
              aria-label="Chiudi immagine"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={getImageUrl(activeImage.src, 1200)}
              alt={activeImage.description || activeImage.title || "Galleria Bee Coop"}
              className="max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
              onError={(e) => {
                const img = e.target as HTMLImageElement
                if (activeImage.src && img.src !== activeImage.src) {
                  img.src = activeImage.src
                }
              }}
            />
            {(activeImage.title || activeImage.description) && (
              <div className="mt-4 rounded-2xl bg-stone-900/80 px-5 py-2.5 text-center text-sm text-amber-100 backdrop-blur-md">
                {activeImage.title && <span className="font-semibold">{activeImage.title}</span>}
                {activeImage.title && activeImage.description && " · "}
                {activeImage.description}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
