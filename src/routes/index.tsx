import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Conveyor } from "@/components/site/Conveyor";
import {
  dishes, facilities, dishPhotos, faqs, gallery, heroVideoUrl, logoUrl, restaurant as R, services, testimonials,
} from "@/lib/restaurant";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Good Food Restaurant — North Indian Restaurant in Kanpur" },
      { name: "description", content: "North Indian & vegetarian favourites in Juhi Kalan, Kanpur. Rated 4.8 from 7,784 Google reviews. Dine-in, takeaway, delivery. Open 11 AM – 12 AM." },
      { property: "og:title", content: "Good Food Restaurant, Kanpur" },
      { property: "og:description", content: "Good Food. Great Moments. Unforgettable Flavours. North Indian restaurant in Damodar Nagar, Kanpur." },
      { property: "og:type", content: "restaurant" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  ["About", "#about"], ["Menu", "#menu"], ["Gallery", "#gallery"],
  ["Reviews", "#reviews"], ["Celebrations", "#celebrations"], ["Visit", "#visit"], ["FAQ", "#faq"],
] as const;

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${scrolled || open ? "border-b bg-background/90 backdrop-blur" : ""}`}>
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 lg:flex lg:justify-between">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <img src={logoUrl} alt="Good Food Restaurant logo" className="h-11 w-11 shrink-0 rounded-full bg-cream object-contain" width={44} height={44} />
          <span className="truncate font-display text-xl text-cream">Good Food <span className="text-gold">Restaurant</span></span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {nav.map(([l, h]) => <a key={h} href={h} className="text-sm text-muted-foreground transition-colors hover:text-gold">{l}</a>)}
          <a href={R.phoneHref} className="btn-gold py-2.5">Call Now</a>
        </nav>
        <button className="btn-line px-3 py-2 lg:hidden" aria-expanded={open} aria-controls="mnav" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="mnav" className="border-t px-5 pb-6 lg:hidden" aria-label="Mobile">
          {nav.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="block border-b py-3 font-display text-2xl text-cream">{l}</a>
          ))}
          <a href={R.phoneHref} className="btn-gold mt-5 w-full justify-center">Call {R.phoneDisplay}</a>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden px-5 pb-16 pt-28 md:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[85vh] min-h-[560px]">
        <video
          className="h-full w-full object-cover opacity-60"
          src={heroVideoUrl}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/75 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-transparent to-background" />
      </div>
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="eyebrow">North Indian Restaurant · Kanpur</p>
          <h1 className="mt-4 text-5xl leading-[0.95] text-cream sm:text-6xl lg:text-7xl">
            Good Food. Great Moments. <em className="text-gold">Unforgettable Flavours.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Discover delicious flavours, freshly prepared favourites, and a welcoming dining experience at Good Food Restaurant, Kanpur.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#menu" className="btn-gold">Explore Our Menu</a>
            <a href="#visit" className="btn-line">Visit Our Restaurant</a>
          </div>
        </div>
        <div className="mt-12"><Conveyor /></div>
      </div>
    </section>
  );
}

function Proof() {
  const items = [
    [`${R.rating}★`, "Google rating"],
    [R.reviews, "Google reviews"],
    ["₹200–1,000", "Per person"],
    ["11 AM – 12 AM", "Open daily"],
  ];
  return (
    <section className="cream-band px-5 py-10" aria-label="Ratings">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 md:grid-cols-4">
        {items.map(([v, l]) => (
          <div key={l} className="text-center md:border-r md:border-ink/15 md:last:border-0">
            <p className="font-display text-4xl md:text-5xl">{v}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.25em] text-ink/60">{l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-4xl leading-tight sm:text-5xl">{title}</h2>
      {children && <p className="mt-4 opacity-75">{children}</p>}
    </div>
  );
}

function About() {
  const highlights = ["Delicious food", "Good food quality", "Pleasant ambiance", "Friendly staff", "Family-friendly", "Celebrations & small parties", "Vegetarian & North Indian"];
  return (
    <section id="about" className="section">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div className="frame overflow-hidden">
          <img src={dishes[6]!.img} alt="Kadhai Paneer at Good Food Restaurant" loading="lazy" className="aspect-[4/5] w-full object-cover" width={752} height={1000} />
        </div>
        <div>
          <SectionHead eyebrow="About us" title="A welcoming table in the heart of Juhi Kalan.">
            Good Food Restaurant serves North Indian and vegetarian favourites in a pleasant, family-friendly setting in Damodar Nagar, Kanpur — loved by guests for its food quality, friendly staff and easy-going ambiance.
          </SectionHead>
          <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 border-b pb-3 text-cream"><span className="text-gold">✦</span>{h}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Menu() {
  return (
    <section id="menu" className="section cream-band">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Signature dishes" title="Our most-loved plates." />
          <a href="#gallery" className="btn-line border-ink text-ink hover:bg-ink hover:text-cream">See full menu cards</a>
        </div>
        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {dishes.map((d, i) => (
            <article key={d.name} className="group">
              <div className="overflow-hidden rounded-full border border-ink/10 bg-ink p-2">
                <img src={d.img} alt={d.name} loading="lazy" width={400} height={400} className="aspect-square w-full rounded-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:rotate-3" />
              </div>
              <p className="mt-5 text-xs tracking-[0.3em] text-ember">{String(i + 1).padStart(2, "0")} · {d.tag}</p>
              <h3 className="mt-1 text-3xl">{d.name}</h3>
              <p className="mt-2 text-sm text-ink/70">{d.note}</p>
            </article>
          ))}
        </div>
        <p className="mt-12 text-sm text-ink/60">For current prices, see our menu cards in the gallery or call us.</p>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="section">
      <div className="mx-auto max-w-7xl">
        <SectionHead eyebrow="Why choose us" title="Everything you need for an easy, happy meal." />
        <div className="mt-14 grid gap-px overflow-hidden border bg-border md:grid-cols-2">
          <div className="bg-background p-8">
            <h3 className="text-3xl text-gold">Ways to enjoy</h3>
            <ul className="mt-6 grid grid-cols-2 gap-3 text-cream">{services.map((s) => <li key={s}>— {s}</li>)}</ul>
          </div>
          <div className="bg-background p-8">
            <h3 className="text-3xl text-gold">Facilities</h3>
            <ul className="mt-6 grid gap-3 text-cream sm:grid-cols-2">{facilities.map((s) => <li key={s}>— {s}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const all = [...gallery, ...dishPhotos];
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % all.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + all.length) % all.length));
    };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open]);
  return (
    <section id="gallery" className="section border-t">
      <div className="mx-auto max-w-7xl">
        <SectionHead eyebrow="Gallery" title="Menu cards & offers.">Tap any image to view it full size.</SectionHead>
        <div className="mt-12 columns-2 gap-4 md:columns-3 lg:columns-4">
          {gallery.map((g, i) => (
            <button key={g.src} onClick={() => setOpen(i)} className="frame mb-4 block w-full overflow-hidden" aria-label={`Open ${g.alt}`}>
              <img src={g.src} alt={g.alt} loading="lazy" className="w-full transition-transform duration-500 hover:scale-105" />
            </button>
          ))}
        </div>
        <h3 className="mt-20 text-4xl text-cream md:text-5xl">Our dishes</h3>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {dishPhotos.map((g, i) => (
            <button key={g.src} onClick={() => setOpen(gallery.length + i)} className="frame group block aspect-square overflow-hidden" aria-label={`Open ${g.alt}`}>
              <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </button>
          ))}
        </div>
      </div>
      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={all[open]!.alt} className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 p-4" onClick={() => setOpen(null)}>
          <img src={all[open]!.src} alt={all[open]!.alt} className="max-h-[85vh] max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
          <button className="btn-line absolute right-4 top-4" onClick={() => setOpen(null)}>Close</button>
          <button className="btn-line absolute left-4 top-1/2 px-3" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + all.length) % all.length); }}>←</button>
          <button className="btn-line absolute right-4 top-1/2 px-3" aria-label="Next image" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % all.length); }}>→</button>
        </div>
      )}
    </section>
  );
}

function Reviews() {
  const loop = [...testimonials, ...testimonials];
  return (
    <section id="reviews" className="section overflow-hidden border-t">
      <div className="mx-auto max-w-7xl">
        <SectionHead eyebrow="Guest words" title={`${R.rating} stars from ${R.reviews} Google reviews.`}>Shared by guests on Google.</SectionHead>
      </div>
      <div className="mt-12 flex w-max gap-5 marquee hover:[animation-play-state:paused]">
        {loop.map((t, i) => (
          <figure key={i} className="frame w-[300px] shrink-0 bg-card p-7 sm:w-[380px]" aria-hidden={i >= testimonials.length}>
            <p className="text-gold">★★★★★</p>
            <blockquote className="mt-4 font-display text-2xl leading-snug text-cream">“{t}”</blockquote>
            <figcaption className="mt-5 text-xs uppercase tracking-[0.25em] text-muted-foreground">Google review</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Celebrations() {
  return (
    <section id="celebrations" className="section cream-band">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <SectionHead eyebrow="Celebrations & group dining" title="Birthdays, family get-togethers and small parties.">
            With private dining, table service and a family-friendly space, Good Food Restaurant is a lovely place to gather. Call us to talk through your plans.
          </SectionHead>
          <a href={R.phoneHref} className="btn-gold mt-8 bg-ink text-cream">Call to plan · {R.phoneDisplay}</a>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {([dishes[4], dishes[1], dishes[2], dishes[5]] as typeof dishes).map((d, i) => (
            <img key={d.name} src={d.img} alt={d.name} loading="lazy" width={400} height={400} className={`aspect-square w-full rounded-full object-cover ${i % 2 ? "translate-y-8" : ""}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="section">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div>
          <SectionHead eyebrow="Location & contact" title="Come and visit us." />
          <dl className="mt-10 space-y-6">
            <div><dt className="eyebrow">Address</dt><dd className="mt-2 text-lg text-cream">{R.address}</dd></div>
            <div><dt className="eyebrow">Phone</dt><dd className="mt-2 text-lg"><a href={R.phoneHref} className="text-cream underline decoration-gold underline-offset-4">{R.phoneDisplay}</a></dd></div>
            <div><dt className="eyebrow">Hours</dt><dd className="mt-2 text-lg text-cream">{R.hours}, every day</dd></div>
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={R.directions} target="_blank" rel="noreferrer" className="btn-gold">Get Directions</a>
            <a href={R.phoneHref} className="btn-line">Call Now</a>
          </div>
        </div>
        <div className="frame min-h-[360px] overflow-hidden">
          <iframe title="Map to Good Food Restaurant" src={R.mapEmbed} loading="lazy" className="h-full min-h-[360px] w-full grayscale-[60%]" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="section border-t">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.5fr]">
        <SectionHead eyebrow="FAQ" title="Good to know." />
        <div>
          {faqs.map((f) => (
            <details key={f.q} className="group border-b py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-2xl text-cream">
                {f.q}<span className="shrink-0 text-gold transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="section stage-glow border-t text-center">
      <p className="eyebrow">Open today · {R.hours}</p>
      <h2 className="mx-auto mt-4 max-w-3xl text-5xl text-cream sm:text-6xl">Your table at Good Food is waiting.</h2>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={R.phoneHref} className="btn-gold">Call {R.phoneDisplay}</a>
        <a href={R.directions} target="_blank" rel="noreferrer" className="btn-line">Get Directions</a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t px-5 py-12">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        <div className="flex items-center gap-3">
          <img src={logoUrl} alt="" className="h-14 w-14 rounded-full bg-cream object-contain" width={56} height={56} />
          <div><p className="font-display text-2xl text-cream">Good Food Restaurant</p><p className="text-sm text-muted-foreground">North Indian Restaurant · Kanpur</p></div>
        </div>
        <p className="text-sm text-muted-foreground">{R.address}<br /><a href={R.phoneHref} className="hover:text-gold">{R.phoneDisplay}</a> · {R.hours}</p>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm md:justify-end" aria-label="Footer">
          {nav.map(([l, h]) => <a key={h} href={h} className="text-muted-foreground hover:text-gold">{l}</a>)}
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-7xl text-xs text-muted-foreground">© {new Date().getFullYear()} Good Food Restaurant. All rights reserved.</p>
    </footer>
  );
}

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero /><Proof /><About /><Menu /><Why /><Gallery /><Reviews /><Celebrations /><Visit /><Faq /><FinalCta />
      </main>
      <Footer />
    </>
  );
}
