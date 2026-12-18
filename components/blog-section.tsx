"use client"

import { useState, useEffect } from "react"
import { BlogPost } from "@/lib/notion"
import {
  Calendar,
  User,
  BookOpen,
  X,
  Share2,
  Check,
  Camera,
  Images,
  Maximize2,
  ArrowLeft,
  MessageCircle,
  Copy,
} from "lucide-react"

function getOptimizedImageUrl(url: string | undefined, width = 640, quality = 75) {
  if (!url) return "https://www.beecoop.it/assets/img/portfolio/ulivi2.jpg"
  if (url.includes("/assets/")) {
    return url.startsWith("http") ? url.substring(url.indexOf("/assets/")) : url
  }
  if (url.startsWith("data:") || url.endsWith(".svg")) {
    return url
  }
  return `/_next/image?url=${encodeURIComponent(url)}&w=${width}&q=${quality}`
}

export function BlogSection({ posts }: { posts?: BlogPost[] }) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null)
  const [activePhoto, setActivePhoto] = useState<{ url: string; caption: string } | null>(null)
  const [copied, setCopied] = useState(false)
  const [copiedText, setCopiedText] = useState(false)

  const blogPosts = posts && posts.length > 0 ? posts : []

  useEffect(() => {
    if (selectedPost) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [selectedPost])

  const getPostUrl = (post: BlogPost) => {
    return typeof window !== "undefined"
      ? `${window.location.origin}/blog/${post.id}`
      : `https://beecoop-puntovendita.vercel.app/blog/${post.id}`
  }

  const handleShare = async (post: BlogPost) => {
    const postUrl = getPostUrl(post)
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: postUrl,
        })
      } catch {
        // Ignora annullamento utente
      }
    } else {
      navigator.clipboard.writeText(`${post.title}\n\n${postUrl}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleWhatsAppShare = (post: BlogPost) => {
    const postUrl = getPostUrl(post)
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
      `🫒 *${post.title}*\n\n${post.excerpt}\n\n👉 Leggi la storia completa con tutte le foto:\n${postUrl}`
    )}`
    window.open(waUrl, "_blank")
  }

  const handleFacebookShare = (post: BlogPost) => {
    const postUrl = getPostUrl(post)
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`
    window.open(fbUrl, "_blank")
  }

  const handleCopyText = (post: BlogPost) => {
    const postUrl = getPostUrl(post)
    const fullText = `${post.title}\n\n${post.content.join("\n\n")}\n\nLeggi l'articolo con la galleria fotografica qui: ${postUrl}`
    navigator.clipboard.writeText(fullText)
    setCopiedText(true)
    setTimeout(() => setCopiedText(false), 2000)
  }

  if (blogPosts.length === 0) return null

  return (
    <section
      id="blog"
      className="relative border-t border-amber-900/10 bg-[#faf6ef] text-stone-900 py-20 px-5 sm:px-8 md:px-14"
    >
      <div className="max-w-7xl mx-auto">
        {/* Intestazione Sezione */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-amber-800 font-semibold">
            <span className="h-px w-8 bg-amber-600" />
            Diario di Comunità
            <span className="h-px w-8 bg-amber-600" />
          </div>
          <h2 className="mt-4 font-serif text-3xl font-light text-stone-900 md:text-5xl">
            Storie dal Borgo e dalla Bottega
          </h2>
          <p className="mt-4 max-w-2xl text-sm md:text-base text-stone-600 leading-relaxed">
            I racconti, i momenti di festa e i progressi di Borgo Cascino e della bottega di Enna,
            scritti dai nostri soci e condivisi con tutta la comunità.
          </p>
        </div>

        {/* Griglia degli Articoli del Blog */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="group cursor-pointer rounded-2xl border border-amber-900/12 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-amber-600/40 hover:shadow-md flex flex-col justify-between"
            >
              <div>
                {/* Copertina Immagine */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-stone-100">
                  <img
                    src={getOptimizedImageUrl(post.coverImage, 640)}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    onError={(e) => {
                      const img = e.target as HTMLImageElement
                      if (post.coverImage && img.src !== post.coverImage) {
                        img.src = post.coverImage
                      } else {
                        img.src = "/assets/blog/gruppo-raccolta-olive.jpg"
                      }
                    }}
                  />
                  <div className="absolute top-3 right-3 flex flex-wrap gap-1">
                    {post.tags.slice(0, 2).map((tag, idx) => (
                      <span
                        key={idx}
                        className="rounded-full bg-stone-950/75 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-amber-100 backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {post.galleryImages && post.galleryImages.length > 0 && (
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-stone-950/75 px-2.5 py-1 text-[10px] font-medium text-amber-100 backdrop-blur-sm">
                      <Images className="h-3 w-3 text-amber-400" />
                      <span>{post.galleryImages.length} foto</span>
                    </div>
                  )}
                </div>

                {/* Metadati (Data & Autore) */}
                <div className="mt-4 flex items-center justify-between text-xs text-stone-500">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-amber-700" />
                    {post.publishedAt}
                  </span>
                  <span className="flex items-center gap-1.5 truncate max-w-[160px]">
                    <User className="h-3.5 w-3.5 text-amber-700" />
                    {post.author}
                  </span>
                </div>

                {/* Titolo */}
                <h3 className="mt-3 font-serif text-xl font-medium text-stone-900 group-hover:text-amber-800 transition-colors leading-snug">
                  {post.title}
                </h3>

                {/* Estratto */}
                <p className="mt-2.5 text-sm text-stone-600 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              {/* Azione Leggi */}
              <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-amber-800 font-semibold">
                <span className="flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                  Leggi l&apos;articolo completo
                  <BookOpen className="h-3.5 w-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Visualizzatore Articolo a Pagina Intera (alta leggibilità su fondo chiaro caldo) */}
      {selectedPost && (
        <div className="fixed inset-0 z-[250] overflow-y-auto bg-[#faf6ef] text-stone-900 select-text min-h-screen">
          {/* Barra di Navigazione Superiore Fissa */}
          <header className="sticky top-0 z-40 flex items-center justify-between border-b border-amber-900/15 bg-[#faf6ef]/95 px-5 py-4 backdrop-blur-md md:px-14">
            <button
              type="button"
              onClick={() => setSelectedPost(null)}
              className="flex items-center gap-2 rounded-full border border-amber-900/20 bg-white px-4 py-2 text-xs uppercase tracking-wider text-stone-800 hover:bg-amber-600 hover:text-white hover:border-amber-600 transition-all cursor-pointer font-semibold shadow-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Torna al Blog</span>
            </button>

            <div className="hidden md:flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-stone-600 font-semibold">
              <span className="text-stone-900 font-serif font-black">BEE</span>
              <span className="text-amber-600 font-serif font-black">COOP</span>
              <span className="text-stone-400">•</span>
              <span>Diario di Comunità</span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => handleWhatsAppShare(selectedPost)}
                className="flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 sm:px-4 py-2 text-xs uppercase tracking-wider text-white hover:bg-emerald-500 transition-all cursor-pointer font-semibold"
                title="Condividi questo post su WhatsApp"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() => handleShare(selectedPost)}
                className="flex items-center gap-2 rounded-full border border-stone-300 bg-white px-3.5 py-2 text-xs uppercase tracking-wider text-stone-800 hover:bg-amber-50 transition-colors cursor-pointer font-medium"
                title="Copia link diretto di questo articolo"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="hidden sm:inline text-emerald-700 font-semibold">Copiato!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5 text-amber-700" />
                    <span className="hidden sm:inline">Copia Link</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="p-2 rounded-full bg-stone-200/80 text-stone-800 hover:bg-stone-300 transition-colors cursor-pointer"
                aria-label="Chiudi articolo"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </header>

          {/* Contenuto Articolo */}
          <main className="max-w-4xl mx-auto px-5 sm:px-8 py-10 md:py-14">
            {selectedPost.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-5">
                {selectedPost.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="rounded-full border border-amber-700/25 bg-amber-100/70 px-3.5 py-1 text-xs uppercase tracking-wider text-amber-900 font-semibold"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <h1 className="font-serif text-3xl sm:text-5xl font-medium text-stone-900 leading-[1.15] tracking-tight">
              {selectedPost.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-stone-600 pb-6 border-b border-amber-900/15">
              <span className="flex items-center gap-2">
                <User className="h-4 w-4 text-amber-700" />
                <span className="font-medium text-stone-900">{selectedPost.author}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-2 text-amber-800 font-medium">
                <Calendar className="h-4 w-4" />
                <span>{selectedPost.publishedAt}</span>
              </span>
              {selectedPost.galleryImages && selectedPost.galleryImages.length > 0 && (
                <>
                  <span>•</span>
                  <span className="flex items-center gap-1.5 text-stone-700">
                    <Images className="h-4 w-4 text-amber-700" />
                    <span>{selectedPost.galleryImages.length} fotografie</span>
                  </span>
                </>
              )}
            </div>

            {/* Box Condivisione Rapida */}
            <div className="my-7 rounded-2xl border border-amber-900/12 bg-white p-4 flex flex-wrap items-center justify-between gap-3 shadow-sm">
              <span className="text-xs text-stone-600">
                Condividi <strong className="text-stone-900">questa storia</strong> con i tuoi amici:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleWhatsAppShare(selectedPost)}
                  className="flex items-center gap-1 rounded-full bg-emerald-600 hover:bg-emerald-500 px-3.5 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() => handleFacebookShare(selectedPost)}
                  className="flex items-center gap-1 rounded-full bg-[#1877F2] hover:bg-[#166fe5] px-3.5 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer"
                >
                  Facebook
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyText(selectedPost)}
                  className="flex items-center gap-1 rounded-full border border-stone-300 bg-stone-50 hover:bg-stone-100 px-3.5 py-1.5 text-xs font-medium text-stone-800 transition-colors cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5 text-amber-700" />
                  {copiedText ? "Testo Copiato!" : "Copia Testo"}
                </button>
              </div>
            </div>

            {/* Grande Immagine di Copertina */}
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-stone-200 my-8 border border-amber-900/15 shadow-md">
              <img
                src={getOptimizedImageUrl(selectedPost.coverImage, 1200)}
                alt={selectedPost.title}
                className="h-full w-full object-cover"
                onError={(e) => {
                  const img = e.target as HTMLImageElement
                  if (selectedPost.coverImage && img.src !== selectedPost.coverImage) {
                    img.src = selectedPost.coverImage
                  } else {
                    img.src = "/assets/blog/gruppo-raccolta-olive.jpg"
                  }
                }}
              />
            </div>

            {/* Testo Completo ad alta leggibilità */}
            <div className="space-y-5 text-stone-800 text-base sm:text-lg leading-relaxed">
              {selectedPost.content.map((paragraph, idx) => {
                const isUnwantedPhrase =
                  paragraph.includes("Sei mai stato a raccogliere") ||
                  paragraph.includes("assaggiare l'olio nuovo") ||
                  paragraph.includes("purezza dell'olio nuovo")

                if (isUnwantedPhrase) return null

                const isCallout =
                  paragraph.includes("#BEECOOP") ||
                  paragraph.includes("Grazie") ||
                  paragraph.includes("Vi aspettiamo")

                if (isCallout) {
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border border-amber-700/25 bg-amber-50 p-6 text-stone-900 my-6 shadow-sm"
                    >
                      <p className="font-serif italic text-amber-950 leading-relaxed text-base sm:text-lg">
                        {paragraph}
                      </p>
                    </div>
                  )
                }

                return (
                  <p key={idx} className="whitespace-pre-line leading-relaxed">
                    {paragraph}
                  </p>
                )
              })}
            </div>

            {/* Galleria Fotografica dell'Articolo */}
            {selectedPost.galleryImages && selectedPost.galleryImages.length > 0 && (
              <section className="mt-14 pt-10 border-t border-amber-900/15">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-800">
                      <Camera className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl text-stone-900 font-medium">
                        I Momenti della Giornata
                      </h3>
                      <p className="text-xs text-stone-500 mt-0.5">
                        Clicca su ogni fotografia per ingrandirla a pieno schermo
                      </p>
                    </div>
                  </div>
                  <span className="self-start sm:self-auto rounded-full bg-white border border-amber-900/15 px-3 py-1 text-xs font-medium text-stone-700">
                    {selectedPost.galleryImages.length} scatti
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                  {selectedPost.galleryImages.map((photo, pIdx) => {
                    const photoUrl = typeof photo === "string" ? photo : photo.url
                    const photoCaption = typeof photo === "string" ? "" : photo.caption
                    return (
                      <div
                        key={pIdx}
                        onClick={() => setActivePhoto({ url: photoUrl, caption: photoCaption })}
                        className="group/photo relative aspect-[4/3] rounded-2xl overflow-hidden bg-stone-200 border border-amber-900/12 cursor-pointer hover:border-amber-600 transition-all shadow-sm"
                      >
                        <img
                          src={getOptimizedImageUrl(photoUrl, 640)}
                          alt={photoCaption || selectedPost.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover/photo:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-stone-950/0 group-hover/photo:bg-stone-950/30 transition-colors flex items-center justify-center opacity-0 group-hover/photo:opacity-100">
                          <span className="flex items-center gap-1.5 rounded-full bg-stone-950/80 px-3.5 py-1.5 text-xs text-amber-100 backdrop-blur-sm">
                            <Maximize2 className="h-3.5 w-3.5 text-amber-400" />
                            Ingrandisci
                          </span>
                        </div>
                        {photoCaption && (
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/90 via-stone-950/55 to-transparent p-3.5 pt-8 text-xs text-amber-50 leading-snug">
                            {photoCaption}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </section>
            )}

            {/* Barra Azioni a Fondo Pagina */}
            <div className="mt-14 pt-8 border-t border-amber-900/15 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-xs uppercase tracking-wider font-semibold text-stone-800 hover:bg-stone-100 transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                Torna a tutte le storie
              </button>

              <button
                type="button"
                onClick={() => handleShare(selectedPost)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-amber-600 px-7 py-3 text-xs uppercase tracking-wider font-semibold text-white hover:bg-amber-700 transition-colors cursor-pointer shadow-md"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Copiato negli Appunti!
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4" />
                    Condividi questa storia
                  </>
                )}
              </button>
            </div>
          </main>
        </div>
      )}

      {/* Lightbox Visualizzatore Foto Ingrandita */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-[260] flex items-center justify-center bg-stone-950/95 backdrop-blur-md p-4 sm:p-8"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              className="absolute -top-12 right-0 p-2 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
              aria-label="Chiudi ingrandimento"
            >
              <X className="h-6 w-6" />
            </button>
            <img
              src={getOptimizedImageUrl(activePhoto.url, 1200)}
              alt={activePhoto.caption}
              className="max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />
            {activePhoto.caption && (
              <p className="mt-4 text-center text-sm md:text-base text-amber-100 bg-stone-900/80 px-5 py-2 rounded-full backdrop-blur-md">
                {activePhoto.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
