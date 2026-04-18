import Image from "next/image";

const PHOTOS = [
  {
    src: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAE_8h3ovidMPyKuSbgWZ64EqaWImvNYQN6cnGbgQKKG_V4zX6Su7I_A5IoIOLrTgzCjBfH91wq80i3VlpVZbHeWmYpl-FlFgsJraTvsWnCodPzTceer7IWRfIxww94y22-DB-flIhgNe7I1=w408-h544-k-no",
    alt: "Avalos Roofing completed job",
    width: 408,
    height: 544,
  },
  {
    src: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFw8aoJPbxi6DTXtGlpaulLWwccQEJQAfVlHfzJ99d3mUp13cOsc3WnIqXxWDF2ZGew-1pz83k01mpvA2WB2ZAk2xq-5g4kNHz-uJE_sMgIfimREqbOl36CZRvU3dZe8-I-Z9Nn0hvmd8Jc=w224-h298-k-no",
    alt: "Roof installation by Jay Avalos",
    width: 224,
    height: 298,
  },
  {
    src: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGjifD0BfIA7n9Op94RwaXcALE_HHh0MfMyMRjmgZ7zjTQdgfZnsXUE62EW2X-pNHOjSb9dNYavKVYG1ABj-75IjtbOMLpbHuxFWVYgKLeyse4U8TH7OBNmvEJ0nH9oJpRQE2Kfhke8HU5w=w224-h398-k-no",
    alt: "Completed roofing project Visalia",
    width: 224,
    height: 398,
  },
];

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <HeroSection />
        <TrustBar />
        <ServicesSection />
        <WhyJaySection />
        <GallerySection />
        <TestimonialsSection />
        <SocialProofSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}

function SiteNav() {
  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-sm border-b"
      style={{ backgroundColor: "oklch(0.98 0.010 70 / 0.93)", borderColor: "oklch(0.88 0.018 70)" }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <span
          className="font-display text-xl tracking-wider"
          style={{ color: "oklch(0.18 0.030 35)" }}
        >
          AVALOS ROOFING
        </span>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium" style={{ color: "oklch(0.48 0.020 35)" }}>
          <a href="#services" className="hover:opacity-70 transition-opacity">Services</a>
          <a href="#about" className="hover:opacity-70 transition-opacity">About</a>
          <a href="#gallery" className="hover:opacity-70 transition-opacity">Gallery</a>
          <a href="#contact" className="hover:opacity-70 transition-opacity">Contact</a>
        </nav>
        <a
          href="tel:5592878302"
          className="flex-shrink-0 px-5 py-2.5 rounded-md text-sm font-bold text-white transition-all active:scale-[0.97]"
          style={{ backgroundColor: "oklch(0.58 0.14 42)" }}
        >
          Call Jay
        </a>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="min-h-[100dvh] grid md:grid-cols-2 overflow-hidden">
      {/* Left: text panel */}
      <div
        className="flex flex-col justify-center px-8 md:px-14 py-20 relative overflow-hidden"
        style={{ backgroundColor: "oklch(0.18 0.030 35)" }}
      >
        <div
          className="absolute -left-8 top-1/2 -translate-y-1/2 font-display leading-none select-none pointer-events-none"
          style={{ fontSize: "55vw", color: "oklch(1 0 0 / 0.025)", maxWidth: "none" }}
          aria-hidden="true"
        >
          24
        </div>

        <div className="relative z-10 max-w-xl">
          <div className="flex flex-wrap gap-2.5 mb-10 anim-fade-up">
            <span
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold"
              style={{ backgroundColor: "oklch(1 0 0 / 0.10)", color: "oklch(0.90 0.010 70)" }}
            >
              <span style={{ color: "oklch(0.82 0.15 80)" }}>★★★★★</span> 4.8 Google
            </span>
            <span
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold"
              style={{ backgroundColor: "oklch(1 0 0 / 0.10)", color: "oklch(0.90 0.010 70)" }}
            >
              <span style={{ color: "oklch(0.82 0.15 80)" }}>★★★★★</span> 5.0 Yelp
            </span>
            <span
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold"
              style={{ backgroundColor: "oklch(0.58 0.14 42 / 0.30)", color: "oklch(0.90 0.050 42)" }}
            >
              24/7 Available
            </span>
          </div>

          <h1
            className="font-display text-[4.5rem] md:text-[5.5rem] leading-[0.95] text-white mb-8 anim-fade-up anim-delay-1"
          >
            VISALIA&apos;S 24/7 ROOFING CREW.
          </h1>

          <p
            className="text-base md:text-lg leading-relaxed mb-10 anim-fade-up anim-delay-2"
            style={{ color: "oklch(1 0 0 / 0.62)" }}
          >
            Jay Avalos and his crew complete full roof replacements in 3 days — including required inspections.
            Before and after photos documented on every single job.
          </p>

          <div className="flex flex-wrap gap-4 anim-fade-up anim-delay-3">
            <a
              href="tel:5592878302"
              className="flex items-center gap-2 px-7 py-4 rounded-md font-bold text-white text-sm transition-all active:scale-[0.97]"
              style={{ backgroundColor: "oklch(0.58 0.14 42)" }}
            >
              <PhoneIcon />
              Call (559) 287-8302
            </a>
            <a
              href="mailto:avalosroofing.jay@gmail.com"
              className="flex items-center gap-2 px-7 py-4 rounded-md font-bold text-white text-sm transition-all"
              style={{ border: "1.5px solid oklch(1 0 0 / 0.25)" }}
            >
              <EmailIcon />
              Email Jay
            </a>
          </div>
          <p className="text-xs mt-6 anim-fade-up anim-delay-4" style={{ color: "oklch(1 0 0 / 0.35)" }}>
            Visalia, CA · Serving the Central Valley · Open 24 hours, 7 days a week
          </p>
        </div>
      </div>

      {/* Right: photo collage */}
      <div className="hidden md:grid grid-rows-2 gap-0 overflow-hidden" style={{ backgroundColor: "oklch(0.14 0.025 35)" }}>
        <div className="relative overflow-hidden">
          <Image
            src={PHOTOS[0].src}
            alt={PHOTOS[0].alt}
            fill
            className="object-cover"
            priority
            sizes="50vw"
          />
        </div>
        <div className="grid grid-cols-2 gap-0">
          <div className="relative overflow-hidden">
            <Image
              src={PHOTOS[1].src}
              alt={PHOTOS[1].alt}
              fill
              className="object-cover"
              sizes="25vw"
            />
          </div>
          <div className="relative overflow-hidden">
            <Image
              src={PHOTOS[2].src}
              alt={PHOTOS[2].alt}
              fill
              className="object-cover"
              sizes="25vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const pillars = [
    { value: "4.8 ★", label: "Google Rating" },
    { value: "5.0 ★", label: "Yelp Rating" },
    { value: "24/7", label: "Emergency Service" },
    { value: "3-Day", label: "Full Replacement" },
    { value: "Solar", label: "Panel Reinstallation" },
  ];
  return (
    <div className="border-y" style={{ borderColor: "oklch(0.88 0.018 70)", backgroundColor: "oklch(0.99 0.005 70)" }}>
      <div className="max-w-6xl mx-auto px-6 py-5">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-0">
          {pillars.map((p) => (
            <div key={p.label} className="flex flex-col items-center text-center px-3 md:border-r last:border-0" style={{ borderColor: "oklch(0.88 0.018 70)" }}>
              <span className="font-bold text-lg leading-tight" style={{ color: "oklch(0.58 0.14 42)", fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
                {p.value}
              </span>
              <span className="text-xs mt-0.5 font-medium" style={{ color: "oklch(0.52 0.020 35)" }}>
                {p.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ServicesSection() {
  const services = [
    { icon: <RoofIcon />, name: "Roof Replacement", desc: "Full tear-off and installation completed in 3 days including required city inspections. Before/after documented." },
    { icon: <LeakIcon />, name: "Leak Repair", desc: "Emergency and scheduled leak diagnosis and repair. Same or next-day inspection response for active leaks." },
    { icon: <ShingleIcon />, name: "Shingle Installation", desc: "Presidential shingle installation for custom homes and standard residential properties throughout Visalia." },
    { icon: <GutterIcon />, name: "Gutter Installation", desc: "Seamless rain gutter installation for residential and commercial properties. Keeps water away from your foundation." },
    { icon: <WrenchIcon />, name: "Gutter Repair", desc: "Repair and realignment of existing gutter systems. Stop leaks, sags, and improper drainage." },
    { icon: <SolarIcon />, name: "Solar Panel Reinstallation", desc: "Specialized reinstallation of solar panels after new roof installation. Protecting your investment from start to finish." },
  ];

  return (
    <section id="services" className="py-20 md:py-28" style={{ backgroundColor: "oklch(0.98 0.010 70)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-xl mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.18em] mb-3 block" style={{ color: "oklch(0.58 0.14 42)" }}>
            Services
          </span>
          <h2 className="font-display text-5xl md:text-6xl leading-[1.0] mb-4" style={{ color: "oklch(0.18 0.030 35)" }}>
            EVERY JOB. DOCUMENTED.
          </h2>
          <p className="text-base leading-relaxed" style={{ color: "oklch(0.48 0.020 35)" }}>
            From emergency leak repairs to full replacements and solar panel reinstallation — Jay handles it all with his professional crew.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ icon, name, desc }) => (
            <div
              key={name}
              className="rounded-xl p-6 transition-all duration-200 hover:shadow-md"
              style={{ backgroundColor: "oklch(0.99 0.005 70)", border: "1.5px solid oklch(0.88 0.018 70)" }}
            >
              <div
                className="w-11 h-11 rounded-lg flex items-center justify-center mb-4"
                style={{ backgroundColor: "oklch(0.93 0.030 42)", color: "oklch(0.48 0.14 42)" }}
              >
                {icon}
              </div>
              <h3 className="font-bold text-base mb-2" style={{ color: "oklch(0.18 0.030 35)", fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em", fontSize: "1.1rem" }}>
                {name}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "oklch(0.50 0.020 35)" }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyJaySection() {
  return (
    <section id="about" className="py-20 md:py-28 border-t" style={{ backgroundColor: "oklch(0.18 0.030 35)", borderColor: "oklch(0.26 0.040 35)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-14 md:gap-20 items-start">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] mb-3 block" style={{ color: "oklch(0.58 0.14 42)" }}>
              About Jay
            </span>
            <h2 className="font-display text-5xl md:text-6xl leading-[1.0] text-white mb-6">
              THE CREW THAT SHOWS UP AND GETS IT DONE.
            </h2>
            <p className="text-base leading-relaxed mb-5" style={{ color: "oklch(1 0 0 / 0.62)" }}>
              Jay Avalos leads every job personally. He does a same or next-day inspection, walks you through the repair plan, and provides before-and-after photos so you can see exactly what was done.
            </p>
            <p className="text-base leading-relaxed" style={{ color: "oklch(1 0 0 / 0.62)" }}>
              Jay, Angel, and Junior are the crew. They work fast — full replacements are completed in 3 days including required city inspections — and they communicate clearly throughout the process.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { stat: "3 Days", label: "Full Roof Replacement", sub: "Including required inspections" },
              { stat: "24/7", label: "Emergency Response", sub: "Same or next-day on-site" },
              { stat: "100%", label: "Jobs Documented", sub: "Before & after photos on every job" },
              { stat: "2 Platforms", label: "5-Star Reviews", sub: "Google 4.8★ + Yelp 5.0★" },
            ].map(({ stat, label, sub }) => (
              <div
                key={label}
                className="rounded-xl p-5"
                style={{ backgroundColor: "oklch(0.23 0.038 35)" }}
              >
                <div
                  className="font-display text-4xl leading-none mb-1"
                  style={{ color: "oklch(0.72 0.13 75)" }}
                >
                  {stat}
                </div>
                <div className="text-sm font-semibold text-white mb-1">{label}</div>
                <div className="text-xs" style={{ color: "oklch(1 0 0 / 0.48)" }}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section id="gallery" className="py-20 md:py-28" style={{ backgroundColor: "oklch(0.98 0.010 70)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] mb-3 block" style={{ color: "oklch(0.58 0.14 42)" }}>
              Our Work
            </span>
            <h2 className="font-display text-5xl md:text-6xl leading-[1.0]" style={{ color: "oklch(0.18 0.030 35)" }}>
              REAL JOBS. REAL RESULTS.
            </h2>
          </div>
          <a
            href="https://www.instagram.com/avalosroofing"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-70"
            style={{ color: "oklch(0.58 0.14 42)" }}
          >
            <InstagramIcon />
            @avalosroofing on Instagram →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PHOTOS.map((photo) => (
            <div key={photo.src} className="relative overflow-hidden rounded-xl aspect-[4/5]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-300 hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      text: "Found a leak and called Avalos Roofing. Jay came out within a week for the estimate, and his crew completed a full roof replacement in just 3 days — including all required inspections. Jay and Angel walked me through everything step by step. The most knowledgeable roofer I've ever worked with.",
      author: "Visalia Homeowner",
      service: "Roof Replacement",
    },
    {
      text: "I had an active leak and called Jay. He arrived the next day, gave me a detailed estimate, explained exactly what he was going to do, and got the work scheduled before the weather made things worse. He provided before-and-after photos of everything. The most professional, responsive, and knowledgeable roofer I have ever used.",
      author: "Central Valley Customer",
      service: "Leak Repair",
    },
  ];

  return (
    <section className="py-20 md:py-28 border-t" style={{ backgroundColor: "oklch(0.97 0.012 70)", borderColor: "oklch(0.88 0.018 70)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-xl mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.18em] mb-3 block" style={{ color: "oklch(0.58 0.14 42)" }}>
            Customer Reviews
          </span>
          <h2 className="font-display text-5xl md:text-6xl leading-[1.0]" style={{ color: "oklch(0.18 0.030 35)" }}>
            WHAT CUSTOMERS SAY.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {testimonials.map(({ text, author, service }) => (
            <figure
              key={author}
              className="rounded-xl p-8"
              style={{ backgroundColor: "oklch(0.18 0.030 35)" }}
            >
              <div className="flex mb-5" aria-label="5 stars">
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ color: "oklch(0.72 0.13 75)" }}>★</span>
                ))}
              </div>
              <blockquote className="text-sm leading-relaxed mb-6" style={{ color: "oklch(1 0 0 / 0.72)" }}>
                &ldquo;{text}&rdquo;
              </blockquote>
              <figcaption className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">{author}</span>
                <span
                  className="text-xs px-2.5 py-1 rounded-full font-medium"
                  style={{ backgroundColor: "oklch(0.58 0.14 42 / 0.25)", color: "oklch(0.82 0.10 55)" }}
                >
                  {service}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialProofSection() {
  return (
    <section className="py-14 border-t" style={{ backgroundColor: "oklch(0.98 0.010 70)", borderColor: "oklch(0.88 0.018 70)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          <a
            href="https://www.instagram.com/avalosroofing"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 group"
            aria-label="Avalos Roofing on Instagram"
          >
            <span className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.93 0.030 42)" }}>
              <InstagramIcon />
            </span>
            <div>
              <div className="text-sm font-bold transition-opacity group-hover:opacity-70" style={{ color: "oklch(0.18 0.030 35)" }}>@avalosroofing</div>
              <div className="text-xs" style={{ color: "oklch(0.52 0.020 35)" }}>890+ followers on Instagram</div>
            </div>
          </a>

          <a
            href="https://www.facebook.com/avalosroofing"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 group"
            aria-label="Avalos Roofing on Facebook"
          >
            <span className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.93 0.030 42)" }}>
              <FacebookIcon />
            </span>
            <div>
              <div className="text-sm font-bold transition-opacity group-hover:opacity-70" style={{ color: "oklch(0.18 0.030 35)" }}>facebook.com/avalosroofing</div>
              <div className="text-xs" style={{ color: "oklch(0.52 0.020 35)" }}>130+ followers on Facebook</div>
            </div>
          </a>

          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.93 0.030 42)" }}>
              <YelpIcon />
            </span>
            <div>
              <div className="text-sm font-bold" style={{ color: "oklch(0.18 0.030 35)" }}>Yelp Reviews</div>
              <div className="text-xs" style={{ color: "oklch(0.52 0.020 35)" }}>★★★★★ 5.0 · 7 reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-28" style={{ backgroundColor: "oklch(0.22 0.038 35)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] mb-3 block" style={{ color: "oklch(0.58 0.14 42)" }}>
              Get in Touch
            </span>
            <h2 className="font-display text-5xl md:text-6xl leading-[1.0] text-white mb-6">
              READY TO FIX YOUR ROOF?
            </h2>
            <p className="text-base leading-relaxed mb-8" style={{ color: "oklch(1 0 0 / 0.60)" }}>
              Call or email Jay for a free estimate. Same or next-day inspections available. Available 24/7 for emergency leaks.
            </p>
            <div className="space-y-3">
              <a href="tel:5592878302" className="flex items-center gap-3 group">
                <PhoneIcon />
                <span className="font-semibold text-white group-hover:opacity-70 transition-opacity">(559) 287-8302</span>
              </a>
              <a href="tel:5596199900" className="flex items-center gap-3 group">
                <PhoneIcon />
                <span className="font-semibold text-white group-hover:opacity-70 transition-opacity">(559) 619-9900 — Jay&apos;s Direct Cell</span>
              </a>
              <a href="mailto:avalosroofing.jay@gmail.com" className="flex items-center gap-3 group">
                <EmailIcon />
                <span className="font-semibold text-white group-hover:opacity-70 transition-opacity">avalosroofing.jay@gmail.com</span>
              </a>
            </div>
          </div>

          <div
            className="rounded-xl p-8"
            style={{ backgroundColor: "oklch(0.16 0.028 35)" }}
          >
            <div className="text-xs font-bold uppercase tracking-[0.18em] mb-5" style={{ color: "oklch(0.58 0.14 42)" }}>
              Service Area & Hours
            </div>
            <div className="space-y-4">
              <div>
                <div className="text-xs font-medium uppercase tracking-wide mb-2" style={{ color: "oklch(1 0 0 / 0.40)" }}>We Serve</div>
                <div className="text-sm" style={{ color: "oklch(1 0 0 / 0.75)" }}>Visalia · Fresno Valley · Central California</div>
              </div>
              <div>
                <div className="text-xs font-medium uppercase tracking-wide mb-2" style={{ color: "oklch(1 0 0 / 0.40)" }}>Availability</div>
                <div className="text-sm" style={{ color: "oklch(1 0 0 / 0.75)" }}>Open 24 hours · 7 days a week</div>
              </div>
              <div>
                <div className="text-xs font-medium uppercase tracking-wide mb-2" style={{ color: "oklch(1 0 0 / 0.40)" }}>Emergency Response</div>
                <div className="text-sm" style={{ color: "oklch(1 0 0 / 0.75)" }}>Same or next-day inspection for active leaks</div>
              </div>
              <div>
                <div className="text-xs font-medium uppercase tracking-wide mb-2" style={{ color: "oklch(1 0 0 / 0.40)" }}>Address</div>
                <div className="text-sm" style={{ color: "oklch(1 0 0 / 0.75)" }}>617 E Oakridge Ct, Visalia, CA</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="py-8 border-t" style={{ backgroundColor: "oklch(0.13 0.020 35)", borderColor: "oklch(0.22 0.038 35)" }}>
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <span className="font-display text-lg tracking-wider" style={{ color: "oklch(1 0 0 / 0.50)" }}>
          AVALOS ROOFING
        </span>
        <div className="flex flex-wrap gap-6 text-center" style={{ color: "oklch(1 0 0 / 0.40)" }}>
          <a href="tel:5592878302" className="hover:opacity-80 transition-opacity">(559) 287-8302</a>
          <a href="mailto:avalosroofing.jay@gmail.com" className="hover:opacity-80 transition-opacity">avalosroofing.jay@gmail.com</a>
          <span>Visalia, CA</span>
        </div>
        <span style={{ color: "oklch(1 0 0 / 0.28)" }}>
          © {new Date().getFullYear()} Avalos Roofing
        </span>
      </div>
    </footer>
  );
}

/* SVG Icons */
function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16.5 12.9v2a1.33 1.33 0 01-1.45 1.33 13.18 13.18 0 01-5.75-2.05A13 13 0 013.8 8.7a13.18 13.18 0 01-2.05-5.78A1.33 1.33 0 013.08 1.5h2a1.33 1.33 0 011.33 1.14 8.57 8.57 0 00.47 1.88 1.33 1.33 0 01-.3 1.41l-.85.84a10.64 10.64 0 004.05 4.05l.84-.84a1.33 1.33 0 011.41-.3 8.57 8.57 0 001.88.47 1.33 1.33 0 011.09 1.35z"/>
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="1.5" y="3.5" width="15" height="11" rx="1.5"/>
      <path d="M16.5 4.5l-7.5 6-7.5-6"/>
    </svg>
  );
}

function RoofIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
      <path d="M9 22V12h6v10"/>
    </svg>
  );
}

function LeakIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/>
      <path d="M8 16l4 4 4-4"/>
    </svg>
  );
}

function ShingleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="14" width="9" height="8" rx="1"/>
      <rect x="13" y="14" width="9" height="8" rx="1"/>
      <rect x="7" y="8" width="9" height="8" rx="1"/>
      <rect x="2" y="2" width="9" height="8" rx="1"/>
      <rect x="13" y="2" width="9" height="8" rx="1"/>
    </svg>
  );
}

function GutterIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 8h20"/>
      <path d="M2 8 Q6 16 12 16 Q18 16 22 8"/>
      <path d="M18 16v4"/>
      <circle cx="18" cy="22" r="1.5"/>
    </svg>
  );
}

function WrenchIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
    </svg>
  );
}

function SolarIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2"/>
      <path d="M16 3l-4 4-4-4"/>
      <path d="M8 21v2"/><path d="M16 21v2"/>
      <path d="M12 7v14"/>
      <path d="M2 14h20"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="oklch(0.48 0.14 42)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1" fill="oklch(0.48 0.14 42)" stroke="none"/>
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="oklch(0.48 0.14 42)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
    </svg>
  );
}

function YelpIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="oklch(0.48 0.14 42)" stroke="none" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-5l4.5 2.5L11 16.5zm0-8V3.5l7 4-7 1z"/>
    </svg>
  );
}
