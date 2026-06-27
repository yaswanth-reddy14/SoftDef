import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  featuredPlants,
  navigationLinks,
  reviews,
  topSellingPlants,
  type Plant,
  type PlantImage,
  type Review,
} from "@/data/flora";

function PlantLogo({ compact = false }: { compact?: boolean }) {
  const iconSize = compact ? 38 : 44;
  return (
    <Link href="#home" className="group inline-flex items-center gap-3 rounded-md focus-brand">
      <div className="relative shrink-0" style={{ width: iconSize, height: iconSize }}>
        <Image
          src="/reference/icon.png"
          alt="FloraVision plant logo"
          fill
          sizes={`${iconSize}px`}
          className="object-contain"
        />
      </div>
      <span className={`font-black tracking-normal text-white transition group-hover:text-white/80 ${compact ? "text-2xl" : "text-3xl"}`}>
        FloraVision.
      </span>
    </Link>
  );
}

function IconButton({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-white active:scale-95 focus-brand"
    >
      {children}
    </button>
  );
}

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="11" cy="11" r="7" />
      <path d="m16.5 16.5 4 4" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M7 8h10l1 12H6L7 8Z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.2">
      <path d="M4 7h16" />
      <path d="M8 12h12" />
      <path d="M4 17h16" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="M8 5.5v13l11-6.5-11-6.5Z" />
    </svg>
  );
}

function CroppedImage({
  image,
  className = "",
  sizes = "360px",
}: {
  image: PlantImage;
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={`relative ${image.fit === "contain" ? "overflow-visible" : "overflow-hidden"} ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        className={`${image.fit === "contain" ? "object-contain" : "object-cover"} ${image.scale ?? ""}`}
        style={{ objectPosition: image.position ?? "center" }}
      />
    </div>
  );
}

function PrimaryLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 cursor-pointer items-center justify-center rounded-lg border-2 border-white/85 px-10 text-xl font-medium text-white/85 transition hover:bg-white hover:text-[#142114] active:scale-[0.98] focus-brand ${className}`}
    >
      {children}
    </Link>
  );
}

function SectionTitle({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="section-title mx-auto w-fit text-center text-4xl font-black text-white md:text-5xl">
      {children}
    </h2>
  );
}

function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-[1660px] items-center justify-between px-6 py-8 md:px-10">
      <PlantLogo compact />
      <nav aria-label="Primary navigation" className="hidden items-center gap-16 text-white/85 lg:flex" style={{ fontFamily: "var(--font-handwrite)" }}>
        {navigationLinks.map((item) => (
          <Link key={item.href} href={item.href} className="inline-flex cursor-pointer items-center gap-1 rounded-md text-xl transition hover:text-white focus-brand">
            {item.label}
            {item.label === "Plants Type" && (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
            )}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <IconButton label="Search plants">
          <SearchIcon />
        </IconButton>
        <IconButton label="Open cart">
          <BagIcon />
        </IconButton>
        <IconButton label="Open menu">
          <MenuIcon />
        </IconButton>
      </div>
    </header>
  );
}

function HeroPlantCard() {
  return (
    <article className="product-card mx-auto flex w-full max-w-[360px] flex-col overflow-visible rounded-[3.5rem] px-7 pb-8 pt-0">
      <CroppedImage
        image={{
          src: "/reference/aglaonema.png",
          alt: "Aglaonema plant in a white speckled pot",
          fit: "contain",
        }}
        className="-mt-16 h-[220px] w-full md:-mt-28 md:h-[300px]"
        sizes="360px"
      />
      <p className="mt-4 text-base text-white/60">Indoor Plant</p>
      <div className="mt-1.5 flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-white/90">Aglaonema plant</h2>
        <Link href="#shop" aria-label="View Aglaonema plant" className="cursor-pointer rounded-full p-2 text-3xl leading-none text-white/75 transition hover:bg-white/10 hover:text-white focus-brand">
          &rsaquo;
        </Link>
      </div>
      <PrimaryLink href="#shop" className="mt-4 w-full px-5">
        Buy Now
      </PrimaryLink>
      <div aria-label="Featured plant slide 1 of 3" className="mt-5 flex justify-center gap-2.5">
        <span className="h-1.5 w-5 rounded-full bg-white" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
      </div>
    </article>
  );
}

function StarRating({ rating, size = "text-lg" }: { rating: number; size?: string }) {
  return (
    <div aria-label={`${rating} out of 5 stars`} className={`flex items-center gap-px ${size}`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const fill = Math.min(1, Math.max(0, rating - star + 1));
        return (
          <span key={star} className="relative inline-block leading-none text-white/20">
            ★
            <span
              className="absolute inset-0 overflow-hidden leading-none text-[#f5c518]"
              style={{ width: `${fill * 100}%` }}
            >
              ★
            </span>
          </span>
        );
      })}
    </div>
  );
}

function MiniReview() {
  return (
    <aside aria-label="Featured customer review" className="glass-card hidden max-w-[410px] rounded-[3rem] px-7 py-8 text-white/80 shadow-2xl md:block">
      <div className="flex items-center gap-5">
        <CroppedImage
          image={{ src: "/reference/ronnie-hamill.png", alt: "Portrait of Ronnie Hamill", position: "50% 24%" }}
          className="h-16 w-16 rounded-full"
          sizes="64px"
        />
        <div>
          <p className="text-xl font-medium text-white">Ronnie Hamill</p>
          <StarRating rating={4.5} />
        </div>
      </div>
      <p className="mt-7 text-lg leading-tight">
        I can't express how thrilled I am with my new natural plants! They bring such a fresh and vibrant energy to my home.
      </p>
    </aside>
  );
}

function HeroSection() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-x-clip pb-16 md:pb-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_44%_65%,rgba(55,115,55,0.52),transparent_28rem),linear-gradient(180deg,#142114_0%,#172316_60%,#142114_100%)]" />
      <div className="mx-auto grid max-w-[1660px] items-start gap-10 px-5 pt-16 sm:px-6 md:gap-12 md:px-10 md:pt-24 xl:grid-cols-[1fr_520px]">
        <div className="relative min-h-[420px] md:min-h-[680px]">
          <div className="max-w-[850px]">
            <h1 id="hero-title" className="text-5xl font-black leading-none text-white/55 sm:text-6xl md:text-7xl xl:text-[5.7rem]">
              Earth's Exhale
            </h1>
            <p className="mt-4 text-base font-semibold leading-snug text-white/70 sm:text-lg md:mt-5 md:text-2xl">
              "Earth Exhale" symbolizes the purity and vitality of the Earth's natural environment and its essential role in sustaining life.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 md:mt-6 md:gap-5">
              <PrimaryLink href="#shop">Buy Now</PrimaryLink>
              <Link href="#plants" className="group inline-flex cursor-pointer items-center gap-3 rounded-full text-base text-white/90 transition hover:text-white focus-brand md:gap-4 md:text-lg">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/90 transition group-hover:bg-white group-hover:text-[#142114] md:h-16 md:w-16">
                  <PlayIcon />
                </span>
                <span style={{ fontFamily: "var(--font-handwrite)" }}>Live Demo...</span>
              </Link>
            </div>
          </div>
          <div className="absolute bottom-6 left-0 md:bottom-20">
            <MiniReview />
          </div>
        </div>
        <HeroPlantCard />
      </div>
    </section>
  );
}

function FeaturedPlantCard({ plant, reverse = false }: { plant: Plant; reverse?: boolean }) {
  return (
    <article className={`glass-card grid items-center gap-6 overflow-visible rounded-3xl p-6 md:gap-8 md:p-12 md:min-h-[420px] md:grid-cols-2 ${reverse ? "md:[&>*:first-child]:order-2" : ""}`}>
      <CroppedImage
        image={plant.image}
        className={`mx-auto w-full rounded-2xl ${
          reverse
            ? "h-[220px] max-w-[400px] -mb-8 -mt-12 sm:h-[300px] md:h-[420px] md:max-w-[580px] md:-mb-14 md:-mt-28 md:ml-auto md:-mr-20"
            : "h-[220px] max-w-[400px] -mb-8 -mt-12 sm:h-[300px] md:h-[460px] md:max-w-[660px] md:-mb-16 md:-mt-32 md:-ml-20"
        }`}
        sizes={reverse ? "580px" : "660px"}
      />
      <div className="max-w-[680px]">
        <h3 className="text-2xl font-black text-white md:text-3xl xl:text-4xl">{plant.name}</h3>
        <p className="mt-4 text-base font-bold leading-snug text-white/90 md:mt-8 md:text-xl">{plant.description}</p>
        <p className="mt-4 text-2xl font-black text-white md:mt-8 md:text-4xl">{plant.price}</p>
        <div className="mt-5 flex items-center gap-6 md:mt-7 md:gap-8">
          <PrimaryLink href="#shop" className="px-6 md:w-56">Explore</PrimaryLink>
          <IconButton label={`Add ${plant.name} to cart`}>
            <BagIcon />
          </IconButton>
        </div>
      </div>
    </article>
  );
}

function ProductCard({ plant }: { plant: Plant }) {
  return (
    <article className="product-card group flex min-h-[320px] cursor-pointer flex-col overflow-visible rounded-[2.5rem] px-6 pb-8 pt-0 transition hover:-translate-y-1 active:translate-y-0 md:min-h-[480px] md:rounded-[3.5rem] md:px-8 md:pb-10">
      <CroppedImage
        image={plant.image}
        className="-mt-10 h-52 w-full rounded-2xl md:-mt-14 md:h-72 md:rounded-[3rem]"
        sizes="400px"
      />
      <h3 className="mt-4 text-xl text-white/40 transition group-hover:text-white md:mt-5 md:text-3xl">{plant.name}</h3>
      <p className="mt-3 text-sm leading-tight text-white/70 md:mt-5 md:text-2xl">{plant.description}</p>
      <div className="mt-auto flex items-center justify-between gap-4 pt-5 md:pt-7">
        <p className="text-2xl text-white/80 md:text-4xl">{plant.price}</p>
        <span aria-hidden="true" className="inline-flex h-11 w-11 items-center justify-center rounded-lg border-2 border-white/70 text-white/75 transition group-hover:bg-white group-hover:text-[#142114] md:h-14 md:w-14 md:rounded-xl">
          <BagIcon />
        </span>
      </div>
    </article>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="review-card rounded-2xl p-8">
      <div className="flex items-center gap-5">
        <CroppedImage image={review.avatar} className="h-16 w-16 shrink-0 rounded-full" sizes="64px" />
        <div>
          <h3 className="text-xl font-semibold text-white">{review.name}</h3>
          <StarRating rating={review.stars} />
        </div>
      </div>
      <p className="mt-6 text-lg leading-snug text-white/70">{review.quote}</p>
    </article>
  );
}

function O2Feature() {
  return (
    <section id="more" aria-labelledby="o2-title" className="mx-auto max-w-[1660px] px-5 py-16 sm:px-6 md:px-10 md:py-28">
      <SectionTitle id="o2-title">Our Best o2</SectionTitle>
      <article className="o2-card mt-6 grid items-center gap-6 overflow-visible rounded-3xl p-6 md:grid-cols-[0.9fr_1fr] md:p-10">
        <CroppedImage
          image={{ src: "/reference/aglaonema.png", alt: "Large Aglaonema oxygen plant in a speckled pot", fit: "contain" }}
          className="h-[220px] rounded-2xl md:-mb-10 md:-ml-14 md:-mt-16 md:h-[360px]"
          sizes="500px"
        />
        <div>
          <h3 className="text-2xl font-bold leading-snug text-white">
            We Have Small And Best O2 Plants Collection's
          </h3>
          <p className="mt-9 text-base leading-relaxed text-white/70">
            Oxygen-producing plants, often referred to as "O2 plants," are those that release oxygen into the atmosphere through the process of photosynthesis.
          </p>
          <p className="mt-3 text-base leading-relaxed text-white/70">
            Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <PrimaryLink href="#shop" className="px-6">Explore</PrimaryLink>
            <div className="flex items-center gap-2">
              <button type="button" aria-label="Previous O2 plant" className="cursor-pointer rounded-full p-1.5 text-2xl leading-none text-white/50 transition hover:bg-white/10 hover:text-white focus-brand">&lsaquo;</button>
              <span className="text-sm font-semibold text-white/70">01/04</span>
              <button type="button" aria-label="Next O2 plant" className="cursor-pointer rounded-full p-1.5 text-2xl leading-none text-white/70 transition hover:bg-white/10 hover:text-white focus-brand">&rsaquo;</button>
            </div>
          </div>
        </div>
      </article>
      <div aria-label="O2 plant carousel slide 1 of 3" className="mt-24 flex justify-center gap-4">
        <span className="h-3 w-8 rounded-full bg-white/80" />
        <span className="h-3 w-3 rounded-full bg-white/80" />
        <span className="h-3 w-3 rounded-full bg-white/80" />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="mx-auto grid max-w-[1660px] gap-10 px-5 py-12 text-white sm:px-6 md:gap-16 md:grid-cols-[1.3fr_0.7fr_1.2fr] md:px-10 md:py-24">
      <section aria-label="About FloraVision">
        <PlantLogo />
        <p className="mt-8 max-w-[600px] text-xl font-medium leading-snug md:mt-12 md:text-3xl md:leading-tight">
          "From lush indoor greens to vibrant outdoor blooms, our plants are crafted to thrive and elevate your living environment."
        </p>
        <nav aria-label="Social links" className="mt-10 flex gap-10 text-xl font-black md:mt-24 md:gap-16 md:text-2xl">
          {["FB", "TW", "LI"].map((item) => (
            <Link key={item} href="#" className="cursor-pointer rounded-md transition hover:text-[#abd899] focus-brand">
              {item}
            </Link>
          ))}
        </nav>
      </section>
      <nav aria-labelledby="quick-links-title">
        <h2 id="quick-links-title" className="text-2xl font-black md:text-3xl">Quick Link's</h2>
        <ul className="mt-6 space-y-4 text-lg md:mt-12 md:space-y-5 md:text-2xl">
          {["Home", "Type's Of plant's", "Contact", "Privacy"].map((item) => (
            <li key={item}>
              <Link href={item === "Home" ? "#home" : "#contact"} className="cursor-pointer underline decoration-white/70 underline-offset-4 transition hover:text-[#abd899] focus-brand">
                {item}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <section aria-labelledby="updates-title">
        <h2 id="updates-title" className="text-2xl font-black md:text-3xl">For Every Update.</h2>
        <form className="mt-8 flex max-w-[560px] overflow-hidden rounded-lg border-2 border-white bg-transparent focus-within:ring-2 focus-within:ring-white focus-within:ring-offset-4 focus-within:ring-offset-[#142114] md:mt-14">
          <label htmlFor="footer-email" className="sr-only">Email address</label>
          <input
            id="footer-email"
            name="email"
            type="email"
            placeholder="Enter Email"
            className="min-w-0 flex-1 bg-transparent px-4 py-3 text-base text-white outline-none placeholder:text-white/70 md:px-7 md:py-5 md:text-2xl"
          />
          <button type="submit" className="cursor-pointer bg-white px-4 py-3 text-sm font-black text-[#1d261c] transition hover:bg-[#abd899] active:bg-[#91c57e] focus-brand md:px-7 md:py-5 md:text-xl">
            SUBSCRIBE
          </button>
        </form>
        <p className="mt-12 text-base md:mt-32 md:text-2xl">FloraVision &copy; all right reserve</p>
      </section>
    </footer>
  );
}

export function FloraVisionPage({ framed = false }: { framed?: boolean }) {
  return (
    <main className={`min-h-screen bg-[#142114] text-white ${framed ? "rounded-xl" : ""}`}>
      <SiteHeader />
      <HeroSection />
      <section id="plants" aria-labelledby="trendy-title" className="mx-auto max-w-[1660px] px-5 py-12 sm:px-6 md:px-10 md:py-16">
        <SectionTitle id="trendy-title">Our Trendy plants</SectionTitle>
        <div className="mt-12 space-y-16 md:mt-24 md:space-y-28">
          {featuredPlants.map((plant, index) => (
            <FeaturedPlantCard key={`${plant.name}-${plant.price}`} plant={plant} reverse={index % 2 === 1} />
          ))}
        </div>
      </section>
      <section id="shop" aria-labelledby="top-selling-title" className="mx-auto max-w-[1360px] px-5 py-12 sm:px-6 md:px-10 md:py-20">
        <SectionTitle id="top-selling-title">Our Top Selling Plants</SectionTitle>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 md:mt-24 md:gap-10 xl:grid-cols-3">
          {topSellingPlants.map((plant) => (
            <ProductCard key={plant.name} plant={plant} />
          ))}
        </div>
      </section>
      <section aria-labelledby="reviews-title" className="mx-auto max-w-[1660px] px-5 py-16 sm:px-6 md:px-10 md:py-28">
        <SectionTitle id="reviews-title">Customer Review</SectionTitle>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 md:mt-24 md:gap-10 lg:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
        </div>
      </section>
      <O2Feature />
      <Footer />
    </main>
  );
}
