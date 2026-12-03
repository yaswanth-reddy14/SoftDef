"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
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
  onClick,
  expanded,
}: {
  label: string;
  children: ReactNode;
  onClick?: () => void;
  expanded?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-expanded={expanded}
      onClick={onClick}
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

type CartItem = { plant: Plant; quantity: number };

function SiteHeader({
  cart,
  removePlant,
  searchPlants,
}: {
  cart: CartItem[];
  removePlant: (plant: Plant) => void;
  searchPlants: (query: string) => void;
}) {
  const [panel, setPanel] = useState<"search" | "cart" | "menu" | null>(null);
  const toggle = (next: "search" | "cart" | "menu") =>
    setPanel((open) => open === next ? null : next);
  return (
    <header className="relative z-10 mx-auto flex w-full max-w-[1660px] items-center justify-between px-6 py-8 md:px-10">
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
        <IconButton label="Search plants" expanded={panel === "search"} onClick={() => toggle("search")}>
          <SearchIcon />
        </IconButton>
        <IconButton label="Open cart" expanded={panel === "cart"} onClick={() => toggle("cart")}>
          <BagIcon />
        </IconButton>
        <IconButton label="Open menu" expanded={panel === "menu"} onClick={() => toggle("menu")}>
          <MenuIcon />
        </IconButton>
      </div>
      {panel && (
        <div className="absolute right-6 top-full w-[calc(100%_-_3rem)] max-w-[320px] rounded-xl border border-white/30 bg-[#142114] p-5 text-white shadow-xl">
          {panel === "menu" && (
            <nav aria-label="Quick navigation" className="grid gap-3">
              {navigationLinks.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setPanel(null)}>{item.label}</Link>
              ))}
            </nav>
          )}
          {panel === "search" && (
            <form onSubmit={(event) => {
              event.preventDefault();
              searchPlants(String(new FormData(event.currentTarget).get("query") || ""));
              setPanel(null);
              document.getElementById("shop")?.scrollIntoView();
            }}>
              <label htmlFor="plant-search">Search the catalogue</label>
              <input id="plant-search" name="query" className="my-2 w-full rounded bg-white p-2 text-black" />
              <button className="underline" type="submit">Show results</button>
            </form>
          )}
          {panel === "cart" && (
            <section aria-label="Cart">
              <h2 className="font-bold">Cart</h2>
              {cart.length === 0 ? <p>Your cart is empty.</p> : (
                <ul className="my-3 space-y-3">
                  {cart.map(({ plant, quantity }) => (
                    <li key={`${plant.name}-${plant.price}`}>
                      {plant.name} × {quantity} · {plant.price}{" "}
                      <button className="underline" onClick={() => removePlant(plant)}>Remove</button>
                    </li>
                  ))}
                </ul>
              )}
              <button className="underline" onClick={() => setPanel(null)}>Close cart</button>
            </section>
          )}
        </div>
      )}
    </header>
  );
}

function HeroPlantCard() {
  const [slide, setSlide] = useState(0);
  const plants = topSellingPlants.slice(0, 3);
  const plant = plants[slide];
  return (
    <article className="product-card mx-auto flex w-full max-w-[360px] flex-col overflow-visible rounded-[3.5rem] px-7 pb-8 pt-0">
      <CroppedImage
        image={{ ...plant.image, fit: "contain" }}
        className="-mt-16 h-[220px] w-full md:-mt-28 md:h-[300px]"
        sizes="360px"
      />
      <p className="mt-4 text-base text-white/60">Indoor Plant</p>
      <div className="mt-1.5 flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-white/90">{plant.name}</h2>
        <Link href="#shop" aria-label={`View ${plant.name}`} className="cursor-pointer rounded-full p-2 text-3xl leading-none text-white/75 transition hover:bg-white/10 hover:text-white focus-brand">
          &rsaquo;
        </Link>
      </div>
      <PrimaryLink href="#shop" className="mt-4 w-full px-5">
        Buy Now
      </PrimaryLink>
      <div aria-label="Featured plants" className="mt-5 flex justify-center gap-2.5">
        {plants.map((item, index) => (
          <button key={item.name} type="button" aria-label={`Show ${item.name}`} aria-pressed={slide === index}
            className="focus-brand grid size-6 place-items-center" onClick={() => setSlide(index)}>
            <span className={`h-1.5 rounded-full ${slide === index ? "w-5 bg-white" : "w-1.5 bg-white/60"}`} />
          </button>
        ))}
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
        I can&apos;t express how thrilled I am with my new natural plants! They bring such a fresh and vibrant energy to my home.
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
              Earth&apos;s Exhale
            </h1>
            <p className="mt-4 text-base font-semibold leading-snug text-white/70 sm:text-lg md:mt-5 md:text-2xl">
              &quot;Earth Exhale&quot; symbolizes the purity and vitality of the Earth&apos;s natural environment and its essential role in sustaining life.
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

function FeaturedPlantCard({ plant, addPlant, reverse = false }: {
  plant: Plant;
  addPlant: (plant: Plant) => void;
  reverse?: boolean;
}) {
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
          <IconButton label={`Add ${plant.name} to cart`} onClick={() => addPlant(plant)}>
            <BagIcon />
          </IconButton>
        </div>
      </div>
    </article>
  );
}

function ProductCard({ plant, addPlant }: { plant: Plant; addPlant: (plant: Plant) => void }) {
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
        <button type="button" aria-label={`Add ${plant.name} to cart`} onClick={() => addPlant(plant)} className="focus-brand inline-flex h-11 w-11 items-center justify-center rounded-lg border-2 border-white/70 text-white/75 transition group-hover:bg-white group-hover:text-[#142114] md:h-14 md:w-14 md:rounded-xl">
          <BagIcon />
        </button>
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
  const [slide, setSlide] = useState(0);
  const slides = topSellingPlants.slice(0, 4);
  const current = slides[slide];
  const step = (direction: number) =>
    setSlide((index) => (index + direction + slides.length) % slides.length);
  return (
    <section id="more" aria-labelledby="o2-title" className="mx-auto max-w-[1660px] px-5 py-16 sm:px-6 md:px-10 md:py-28">
      <SectionTitle id="o2-title">Our Best o2</SectionTitle>
      <article className="o2-card mt-6 grid items-center gap-6 overflow-visible rounded-3xl p-6 md:grid-cols-[0.9fr_1fr] md:p-10">
        <CroppedImage
          image={{ ...current.image, fit: "contain" }}
          className="h-[220px] rounded-2xl md:-mb-10 md:-ml-14 md:-mt-16 md:h-[360px]"
          sizes="500px"
        />
        <div>
          <h3 className="text-2xl font-bold leading-snug text-white">
            We Have Small And Best O2 Plants Collection&apos;s
          </h3>
          <p className="mt-9 text-base leading-relaxed text-white/70">
            Oxygen-producing plants, often referred to as &quot;O2 plants,&quot; are those that release oxygen into the atmosphere through the process of photosynthesis.
          </p>
          <p className="mt-3 text-base leading-relaxed text-white/70">
            Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <PrimaryLink href="#shop" className="px-6">Explore</PrimaryLink>
            <div className="flex items-center gap-2">
              <button type="button" aria-label="Previous O2 plant" onClick={() => step(-1)} className="cursor-pointer rounded-full p-1.5 text-2xl leading-none text-white/50 transition hover:bg-white/10 hover:text-white focus-brand">&lsaquo;</button>
              <span aria-live="polite" className="text-sm font-semibold text-white/70">{String(slide + 1).padStart(2, "0")}/{String(slides.length).padStart(2, "0")}</span>
              <button type="button" aria-label="Next O2 plant" onClick={() => step(1)} className="cursor-pointer rounded-full p-1.5 text-2xl leading-none text-white/70 transition hover:bg-white/10 hover:text-white focus-brand">&rsaquo;</button>
            </div>
          </div>
        </div>
      </article>
      <div aria-label="O2 plant slides" className="mt-24 flex justify-center gap-4">
        {slides.map((plant, index) => (
          <button key={plant.name} type="button" aria-label={`Show O2 plant ${plant.name}`} aria-pressed={slide === index}
            className="focus-brand grid size-8 place-items-center" onClick={() => setSlide(index)}>
            <span className={`h-3 rounded-full bg-white/80 ${slide === index ? "w-8" : "w-3"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  const [subscribeStatus, setSubscribeStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const socialLinks = [
    ["Facebook", "FB", process.env.NEXT_PUBLIC_FACEBOOK_URL],
    ["X", "TW", process.env.NEXT_PUBLIC_X_URL],
    ["LinkedIn", "LI", process.env.NEXT_PUBLIC_LINKEDIN_URL],
  ];
  const subscribe = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const endpoint = process.env.NEXT_PUBLIC_SUBSCRIBE_URL;
    if (!endpoint) {
      setSubscribeStatus("Newsletter signup is currently unavailable.");
      return;
    }
    setSubmitting(true);
    setSubscribeStatus("");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: new FormData(form).get("email") }),
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) throw new Error("Signup failed");
      form.reset();
      setSubscribeStatus("Thanks for subscribing.");
    } catch {
      setSubscribeStatus("Signup failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <footer id="contact" className="mx-auto grid max-w-[1660px] gap-10 px-5 py-12 text-white sm:px-6 md:gap-16 md:grid-cols-[1.3fr_0.7fr_1.2fr] md:px-10 md:py-24">
      <section aria-label="About FloraVision">
        <PlantLogo />
        <p className="mt-8 max-w-[600px] text-xl font-medium leading-snug md:mt-12 md:text-3xl md:leading-tight">
          &quot;From lush indoor greens to vibrant outdoor blooms, our plants are crafted to thrive and elevate your living environment.&quot;
        </p>
        {socialLinks.some(([, , href]) => href) && (
          <nav aria-label="Social links" className="mt-10 flex gap-10 text-xl font-black md:mt-24 md:gap-16 md:text-2xl">
            {socialLinks.map(([label, initials, href]) => href && (
              <Link key={label} href={href} aria-label={label} className="cursor-pointer rounded-md transition hover:text-[#abd899] focus-brand">
                {initials}
              </Link>
            ))}
          </nav>
        )}
      </section>
      <nav aria-labelledby="quick-links-title">
        <h2 id="quick-links-title" className="text-2xl font-black md:text-3xl">Quick Links</h2>
        <ul className="mt-6 space-y-4 text-lg md:mt-12 md:space-y-5 md:text-2xl">
          {[["Home", "#home"], ["Types of plants", "#plants"], ["Contact", "#contact"]].map(([label, href]) => (
            <li key={href}>
              <Link href={href} className="cursor-pointer underline decoration-white/70 underline-offset-4 transition hover:text-[#abd899] focus-brand">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <section aria-labelledby="updates-title">
        <h2 id="updates-title" className="text-2xl font-black md:text-3xl">For Every Update.</h2>
        <form onSubmit={subscribe} className="mt-8 flex max-w-[560px] overflow-hidden rounded-lg border-2 border-white bg-transparent focus-within:ring-2 focus-within:ring-white focus-within:ring-offset-4 focus-within:ring-offset-[#142114] md:mt-14">
          <label htmlFor="footer-email" className="sr-only">Email address</label>
          <input
            id="footer-email"
            name="email"
            type="email"
            required
            placeholder="Enter Email"
            className="min-w-0 flex-1 bg-transparent px-4 py-3 text-base text-white outline-none placeholder:text-white/70 md:px-7 md:py-5 md:text-2xl"
          />
          <button type="submit" disabled={submitting} className="cursor-pointer bg-white px-4 py-3 text-sm font-black text-[#1d261c] transition hover:bg-[#abd899] active:bg-[#91c57e] focus-brand md:px-7 md:py-5 md:text-xl">
            SUBSCRIBE
          </button>
        </form>
        {subscribeStatus && <p role="status" className="mt-3">{subscribeStatus}</p>}
        <p className="mt-12 text-base md:mt-32 md:text-2xl">FloraVision &copy; all right reserve</p>
      </section>
    </footer>
  );
}

export function FloraVisionPage({ framed = false }: { framed?: boolean }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [addedPlant, setAddedPlant] = useState("");
  const [query, setQuery] = useState("");
  const plants = topSellingPlants.filter((plant) =>
    `${plant.name} ${plant.description}`.toLowerCase().includes(query.trim().toLowerCase()));
  const addPlant = (plant: Plant) => {
    setCart((items) => items.some((item) => item.plant === plant)
      ? items.map((item) => item.plant === plant ? { ...item, quantity: item.quantity + 1 } : item)
      : [...items, { plant, quantity: 1 }]);
    setAddedPlant(plant.name);
  };
  const removePlant = (plant: Plant) => {
    setCart((items) => items.filter((item) => item.plant !== plant));
    setAddedPlant("");
  };
  return (
    <main className={`min-h-screen bg-[#142114] text-white ${framed ? "rounded-xl" : ""}`}>
      <SiteHeader cart={cart} removePlant={removePlant} searchPlants={setQuery} />
      <p role="status" className="sr-only">{addedPlant ? `Added ${addedPlant} to cart.` : ""}</p>
      <HeroSection />
      <section id="plants" aria-labelledby="trendy-title" className="mx-auto max-w-[1660px] px-5 py-12 sm:px-6 md:px-10 md:py-16">
        <SectionTitle id="trendy-title">Our Trendy plants</SectionTitle>
        <div className="mt-12 space-y-16 md:mt-24 md:space-y-28">
          {featuredPlants.map((plant, index) => (
            <FeaturedPlantCard key={`${plant.name}-${plant.price}`} plant={plant} addPlant={addPlant} reverse={index % 2 === 1} />
          ))}
        </div>
      </section>
      <section id="shop" aria-labelledby="top-selling-title" className="mx-auto max-w-[1360px] px-5 py-12 sm:px-6 md:px-10 md:py-20">
        <SectionTitle id="top-selling-title">Our Top Selling Plants</SectionTitle>
        {query && <button type="button" className="mt-5 underline focus-brand" onClick={() => setQuery("")}>Clear search</button>}
        {plants.length === 0 && <p className="mt-5">No plants match your search.</p>}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 md:mt-24 md:gap-10 xl:grid-cols-3">
          {plants.map((plant) => (
            <ProductCard key={plant.name} plant={plant} addPlant={addPlant} />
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
