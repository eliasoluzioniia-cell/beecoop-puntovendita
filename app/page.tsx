import { ShopDoorIntro } from "@/components/shop-door-intro"
import { SiteHeader } from "@/components/site-header"
import { CinemaHero } from "@/components/cinema-hero"
import { BeeBoxStory } from "@/components/bee-box-story"
import { ProductSection } from "@/components/product-section"
import { PartnerHive } from "@/components/partner-hive"
import { BlogSection } from "@/components/blog-section"
import { AboutSection } from "@/components/about-section"
import { CommunityGallery } from "@/components/community-gallery"
import { ContactSection } from "@/components/contact-section"
import { MusicToggle } from "@/components/music-toggle"
import { getGallery, getPhotoGallery, getAbout, getProducts, getBlogPosts } from "@/lib/notion"

// Forza il rendering dinamico per recuperare i dati in tempo reale ed evitare la scadenza degli URL delle immagini di Notion
export const dynamic = "force-dynamic"

export default async function Page() {
  // Eseguiamo il fetch in parallelo da Notion:
  // - getGallery()      -> Bee Coop — Partner (Alveare)
  // - getPhotoGallery() -> Bee Coop — Galleria Immagini
  // - getBlogPosts()    -> Bee Coop — Editoriale (solo Blog)
  // - getProducts()     -> Bee Coop — Shop: Prodotti
  const [partnerItems, galleryItems, productsData, aboutData, blogData] = await Promise.all([
    getGallery().catch((err) => {
      console.error("Errore nel recupero dei partner Notion:", err)
      return []
    }),
    getPhotoGallery().catch((err) => {
      console.error("Errore nel recupero della galleria immagini Notion:", err)
      return []
    }),
    getProducts().catch((err) => {
      console.error("Errore nel recupero dei prodotti Notion:", err)
      return []
    }),
    getAbout().catch((err) => {
      console.error("Errore nel recupero di about me Notion:", err)
      return null
    }),
    getBlogPosts().catch((err) => {
      console.error("Errore nel recupero del blog Notion:", err)
      return []
    }),
  ])

  return (
    <main id="top" className="relative min-h-screen bg-[#faf6ef] text-stone-900">
      {/* Interruttore Musica Inno Bee Coop (Attiva / Disattiva) */}
      <MusicToggle />

      {/* 1. L'Intro: La Porta della Bottega (solo prima visita della sessione) */}
      <ShopDoorIntro />

      {/* Navigation Bar */}
      <SiteHeader />

      {/* 2. La Hero Section: Schermo di Cinema con video */}
      <CinemaHero />

      {/* 3. La Sezione Narrativa: la Bee Box controllata dallo scorrimento */}
      <BeeBoxStory />

      {/* 4. Lo Shop e le Schede Prodotto + Box logistico rassicurante */}
      <ProductSection products={productsData} />

      {/* 5. Sezione Partner: L'Alveare della Rete (dinamico da Notion + ape animata) */}
      <PartnerHive partners={partnerItems} />

      {/* 6. Diario di Comunità / Blog (solo racconti autentici, senza duplicati catalogo) */}
      <BlogSection posts={blogData} />

      {/* Storia Cooperativa (Chi Siamo) */}
      <AboutSection data={aboutData} />

      {/* Galleria Fotografica da Notion (foto con opzione Galleria / non Partner) */}
      <CommunityGallery images={galleryItems} />

      {/* Contatti (info@beecoop.it + WhatsApp Business) e Footer */}
      <ContactSection />
    </main>
  )
}
