"use client";
import { useEffect, useRef, useState, useCallback, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LANDING_CSS } from "./landingStyles";
import { createLead } from "../../lib/api";

// ── Hero phone scripted chat ─────────────────────────────────────────
type HeroItem =
  | { type: "user" | "bot"; text: string }
  | { type: "typing" }
  | { type: "card"; emoji: string; t: string; d: string; p: string };

const HERO_SCRIPT: HeroItem[] = [
  { type: "user", text: "Hey! Something spicy and asian? 🌶️" },
  { type: "typing" },
  { type: "bot", text: "Great choice! Here are two crowd favourites 👇" },
  { type: "card", emoji: "🍜", t: "Sichuan Dan Dan Noodles", d: "Numbing chili, sesame, scallion", p: "$14" },
  { type: "card", emoji: "🍗", t: "Korean Fire Chicken", d: "Gochujang glaze, extra hot", p: "$16" },
  { type: "user", text: "Perfect — add the noodles 🙌" },
  { type: "bot", text: "Added to your order! Anything to drink? 🍹" },
];

// ── Interactive demo menu ────────────────────────────────────────────
type Dish = { emoji: string; name: string; tag: string; price: string };
type Craving = { prompt: string; dishes: Dish[] };

const MENU: Record<string, Craving> = {
  spicy: {
    prompt: "“Show me something spicy 🌶️”",
    dishes: [
      { emoji: "🌶️", name: "Nashville Hot Chicken", tag: "Extra spicy", price: "$15" },
      { emoji: "🍲", name: "Thai Red Curry", tag: "Spicy", price: "$13" },
      { emoji: "🌮", name: "Chili Beef Tacos", tag: "Spicy", price: "$12" },
      { emoji: "🍜", name: "Spicy Miso Ramen", tag: "Spicy", price: "$14" },
    ],
  },
  asian: {
    prompt: "“I'm in the mood for asian 🍜”",
    dishes: [
      { emoji: "🍱", name: "Bento Box Deluxe", tag: "Japanese", price: "$18" },
      { emoji: "🥟", name: "Pan-Fried Dumplings", tag: "Chinese", price: "$9" },
      { emoji: "🍛", name: "Chicken Katsu Curry", tag: "Japanese", price: "$15" },
      { emoji: "🍚", name: "Bibimbap Bowl", tag: "Korean", price: "$14" },
    ],
  },
  vegan: {
    prompt: "“Anything vegan & fresh 🥗”",
    dishes: [
      { emoji: "🥗", name: "Buddha Grain Bowl", tag: "Vegan", price: "$12" },
      { emoji: "🍆", name: "Miso Glazed Aubergine", tag: "Vegan", price: "$13" },
      { emoji: "🌱", name: "Beyond Burger", tag: "Vegan", price: "$14" },
      { emoji: "🥑", name: "Avocado Poke Bowl", tag: "Vegan", price: "$15" },
    ],
  },
  comfort: {
    prompt: "“Give me some comfort food 🧀”",
    dishes: [
      { emoji: "🧀", name: "Truffle Mac & Cheese", tag: "Comfort", price: "$13" },
      { emoji: "🍔", name: "Double Smash Burger", tag: "Comfort", price: "$15" },
      { emoji: "🍕", name: "Margherita Pizza", tag: "Comfort", price: "$14" },
      { emoji: "🍗", name: "Buttermilk Fried Chicken", tag: "Comfort", price: "$16" },
    ],
  },
  light: {
    prompt: "“Something light & healthy 🥒”",
    dishes: [
      { emoji: "🥙", name: "Grilled Chicken Wrap", tag: "Light", price: "$11" },
      { emoji: "🍣", name: "Salmon Sashimi", tag: "Light", price: "$16" },
      { emoji: "🥗", name: "Citrus Kale Salad", tag: "Light", price: "$10" },
      { emoji: "🍤", name: "Steamed Prawn Bowl", tag: "Light", price: "$15" },
    ],
  },
};

const CHIPS: { key: string; label: string }[] = [
  { key: "spicy", label: "🌶️ Spicy" },
  { key: "asian", label: "🍜 Asian" },
  { key: "vegan", label: "🥗 Vegan" },
  { key: "comfort", label: "🧀 Comfort food" },
  { key: "light", label: "🥒 Light & healthy" },
];

export default function Landing() {
  const router = useRouter();
  const [redirecting, setRedirecting] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [craving, setCraving] = useState<string>("spicy");
  const [added, setAdded] = useState<Record<string, boolean>>({});
  const [heroMsgs, setHeroMsgs] = useState<HeroItem[]>([]);

  const [form, setForm] = useState({ name: "", restaurant: "", phone: "", city: "", email: "" });
  const [note, setNote] = useState<{ msg: string; kind: "ok" | "err" | "" }>({ msg: "", kind: "" });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<string | null>(null);

  // ── Legacy QR codes ────────────────────────────────────────────────
  // Older table QR codes point at `/?table=<id>`. Send those straight to the
  // customer chat instead of showing the marketing page to a seated guest.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const table = params.get("table");
    if (!table) return;
    setRedirecting(true);
    // Carry the restaurant through when the QR has it. Older codes omit it and
    // the backend then resolves the restaurant from the table id instead.
    const qs = new URLSearchParams({ table });
    const restaurant = params.get("restaurant");
    if (restaurant) qs.set("restaurant", restaurant);
    router.replace(`/chat?${qs.toString()}`);
  }, [router]);

  // ── Sticky nav shadow ──────────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Reveal on scroll ───────────────────────────────────────────────
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // ── Hero phone chat loop ───────────────────────────────────────────
  const chatBodyRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    let i = 0;
    let started = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const next = () => {
      if (i >= HERO_SCRIPT.length) {
        timers.push(
          setTimeout(() => {
            setHeroMsgs([]);
            i = 0;
            next();
          }, 3500)
        );
        return;
      }
      const item = HERO_SCRIPT[i];
      if (item.type === "typing") {
        setHeroMsgs((prev) => [...prev, item]);
        timers.push(
          setTimeout(() => {
            setHeroMsgs((prev) => prev.filter((m) => m.type !== "typing"));
            i++;
            next();
          }, 1100)
        );
      } else {
        setHeroMsgs((prev) => [...prev, item]);
        i++;
        timers.push(setTimeout(next, item.type === "card" ? 700 : 1300));
      }
    };

    const el = chatBodyRef.current;
    if (el && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting && !started) {
              started = true;
              next();
            }
          });
        },
        { threshold: 0.3 }
      );
      io.observe(el);
      return () => {
        io.disconnect();
        timers.forEach(clearTimeout);
      };
    }
    next();
    return () => timers.forEach(clearTimeout);
  }, []);

  const onAddDish = useCallback((name: string) => {
    setAdded((prev) => ({ ...prev, [name]: true }));
    setTimeout(() => setAdded((prev) => ({ ...prev, [name]: false })), 1200);
  }, []);

  const closeNav = () => setNavOpen(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    const restaurant = form.restaurant.trim();
    const phone = form.phone.trim();
    const city = form.city.trim();
    const email = form.email.trim();
    if (!name || !restaurant || !phone || !city || !email) {
      setNote({ msg: "Please fill in all fields so we can reach you.", kind: "err" });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNote({ msg: "Hmm, that email doesn't look right.", kind: "err" });
      return;
    }
    setSubmitting(true);
    setNote({ msg: "", kind: "" });
    try {
      await createLead({ name, phone, email, restaurant_name: restaurant, city });
      setDone(name.split(" ")[0] || name);
    } catch (err: unknown) {
      const detail =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail;
      setNote({
        msg: detail || "Couldn't reach our servers — please try again.",
        kind: "err",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const active = MENU[craving];

  // Mid-redirect from a legacy `/?table=<id>` QR — don't flash the landing page.
  if (redirecting) return null;

  return (
    <div className="og-landing">
      <style>{LANDING_CSS}</style>

      {/* ===== Navbar ===== */}
      <header className={`nav${scrolled ? " scrolled" : ""}${navOpen ? " open" : ""}`}>
        <div className="container nav__inner">
          <Link href="/" className="brand" aria-label="OrderGenie home">
            <span className="brand__mark">🧞</span>
            <span className="brand__name">Order<span>Genie</span></span>
          </Link>

          <nav className="nav__links" aria-label="Primary">
            <a href="#how" onClick={closeNav}>How it works</a>
            <a href="#features" onClick={closeNav}>Features</a>
            <a href="#demo" onClick={closeNav}>Live demo</a>
            <a href="#pricing" onClick={closeNav}>Pricing</a>
          </nav>

          <div className="nav__cta">
            <Link href="/chat" className="btn btn--ghost" onClick={closeNav}>Try the demo</Link>
            <a href="#trial" className="btn btn--primary" onClick={closeNav}>Get started</a>
          </div>

          <button
            className="nav__toggle"
            aria-label="Toggle menu"
            aria-expanded={navOpen}
            onClick={() => setNavOpen((v) => !v)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>

      {/* ===== Hero ===== */}
      <section className="hero">
        <div className="hero__glow" aria-hidden="true"></div>
        <div className="container hero__grid">
          <div className="hero__copy">
            <span className="pill reveal">🍽️ The Smart AI waiter for modern restaurants</span>
            <h1 className="reveal"> Its time to fix <span className="grad"> QR Code Menu Ordering.</span></h1>
            <p className="lead reveal">
              OrderGenie is an AI waiter that lives behind the QR code on every table.
              Guests just describe what they&apos;re craving — <em>“something spicy”</em>, <em>“light &amp; asian”</em>,
              <em>“no dairy”</em> — and it serves up dishes from <strong>your</strong> menu, by text or voice.
            </p>
            <div className="hero__actions reveal">
              <a href="#trial" className="btn btn--primary btn--lg">Get started free</a>
              <Link href="/chat" className="btn btn--ghost btn--lg">See it in action ↓</Link>
            </div>
            <ul className="hero__stats reveal">
              <li><strong>+23%</strong><span>average check size</span></li>
              <li><strong>0</strong><span>app downloads</span></li>
              <li><strong>60s</strong><span>to first order</span></li>
            </ul>
          </div>

          {/* Phone mockup with live-ish chat */}
          <div className="hero__phone reveal">
            <div className="phone">
              <div className="phone__notch"></div>
              <div className="phone__screen">
                <div className="chat">
                  <div className="chat__head">
                    <span className="chat__avatar">🧞</span>
                    <div>
                      <p className="chat__name">OrderGenie</p>
                      <p className="chat__status"><i></i> Table 12 · online</p>
                    </div>
                  </div>
                  <div className="chat__body" ref={chatBodyRef} aria-live="polite">
                    {heroMsgs.map((m, idx) => {
                      if (m.type === "typing") {
                        return (
                          <div key={idx} className="bubble bubble--bot">
                            <span className="typing"><span></span><span></span><span></span></span>
                          </div>
                        );
                      }
                      if (m.type === "card") {
                        return (
                          <div key={idx} className="bubble bubble--card">
                            <div className="emoji">{m.emoji}</div>
                            <div className="t">{m.t}</div>
                            <div className="d">{m.d}</div>
                            <div className="p">{m.p}</div>
                          </div>
                        );
                      }
                      return (
                        <div key={idx} className={`bubble bubble--${m.type}`}>{m.text}</div>
                      );
                    })}
                  </div>
                  <div className="chat__input">
                    <span>Craving something spicy…</span>
                    <button aria-label="Voice">🎙️</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            <span>🌶️ Spicy</span><span>🥗 Vegan</span><span>🍜 Asian</span><span>🧀 No dairy</span>
            <span>🥩 High protein</span><span>🍷 Pairs with red wine</span><span>💸 Under $15</span>
            <span>👶 Kid friendly</span><span>🌶️ Spicy</span><span>🥗 Vegan</span><span>🍜 Asian</span>
            <span>🧀 No dairy</span><span>🥩 High protein</span><span>🍷 Pairs with red wine</span>
            <span>💸 Under $15</span><span>👶 Kid friendly</span>
          </div>
        </div>
      </section>

      {/* ===== How it works ===== */}
      <section className="section" id="how">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">How it works</span>
            <h2>From table to plate in three taps</h2>
            <p>No app, no waiting for a server. Just a QR code and a conversation.</p>
          </div>
          <div className="steps">
            <article className="step reveal">
              <div className="step__num">01</div>
              <div className="step__icon">📷</div>
              <h3>Scan the QR code</h3>
              <p>Every table gets a branded QR code. Guests scan it and OrderGenie opens instantly in their browser.</p>
            </article>
            <article className="step reveal">
              <div className="step__num">02</div>
              <div className="step__icon">💬</div>
              <h3>Chat your cravings</h3>
              <p>They type or speak — “spicy vegetarian under $20” — and the AI understands intent, allergies and mood.</p>
            </article>
            <article className="step reveal">
              <div className="step__num">03</div>
              <div className="step__icon">🍽️</div>
              <h3>Get matched dishes</h3>
              <p>OrderGenie presents real dishes from your live menu with photos, prices and one-tap ordering.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ===== Features ===== */}
      <section className="section section--alt" id="features">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">Why restaurants love it</span>
            <h2>A waiter that never gets tired</h2>
            <p>Built to boost your average check, delight guests, and give your staff superpowers.</p>
          </div>
          <div className="features">
            <article className="feature reveal">
              <div className="feature__icon">🗣️</div>
              <h3>Text &amp; voice chat</h3>
              <p>Natural-language ordering powered by an LLM. Guests can talk exactly like they would to a real waiter.</p>
            </article>
            <article className="feature reveal">
              <div className="feature__icon">🧠</div>
              <h3>Craving-aware search</h3>
              <p>Prompts like “spicy”, “asian”, or “something light” map straight to the right items on your menu.</p>
            </article>
            <article className="feature reveal">
              <div className="feature__icon">🌍</div>
              <h3>Speaks every language</h3>
              <p>Tourists and locals get the same smooth experience — the AI replies in the guest&apos;s own language.</p>
            </article>
            <article className="feature reveal">
              <div className="feature__icon">📈</div>
              <h3>Smart upsells</h3>
              <p>Suggests pairings, sides and desserts at the perfect moment — lifting average order value automatically.</p>
            </article>
            <article className="feature reveal">
              <div className="feature__icon">⚡</div>
              <h3>Live menu sync</h3>
              <p>Sold out of salmon? Update once and OrderGenie stops recommending it across every table instantly.</p>
            </article>
            <article className="feature reveal">
              <div className="feature__icon">📊</div>
              <h3>Guest insights</h3>
              <p>See what people ask for but you don&apos;t serve. Turn cravings into your next best-selling dish.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ===== Interactive demo ===== */}
      <section className="section" id="demo">
        <div className="container demo">
          <div className="demo__copy">
            <span className="eyebrow">Live demo</span>
            <h2>Try the AI waiter yourself</h2>
            <p>Tap a craving below and watch OrderGenie surface dishes — exactly what your guests will experience at the table.</p>
            <div className="chips">
              {CHIPS.map((c) => (
                <button
                  key={c.key}
                  className={`chip${craving === c.key ? " active" : ""}`}
                  onClick={() => setCraving(c.key)}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <Link href="/chat" className="btn btn--primary" style={{ marginBottom: "1rem" }}>
              Open the full AI waiter →
            </Link>
            <p className="demo__hint">✨ This is a simulation for the demo — the real thing runs on your own menu.</p>
          </div>

          <div className="demo__panel">
            <div className="demo__prompt">{active.prompt}</div>
            <div className="dishes">
              {active.dishes.map((dish, idx) => (
                <div className="dish" key={`${craving}-${dish.name}`} style={{ animationDelay: `${idx * 80}ms` }}>
                  <div className="dish__img">{dish.emoji}</div>
                  <div className="dish__body">
                    <div className="dish__name">{dish.name}</div>
                    <span className="dish__tag">{dish.tag}</span>
                    <div className="dish__foot">
                      <span className="dish__price">{dish.price}</span>
                      <button
                        className="dish__add"
                        aria-label={`Add ${dish.name}`}
                        onClick={() => onAddDish(dish.name)}
                        style={added[dish.name] ? { background: "var(--orange-500)", color: "#fff" } : undefined}
                      >
                        {added[dish.name] ? "✓" : "+"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Pricing ===== */}
      <section className="section section--alt" id="pricing">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">Pricing</span>
            <h2>Free for our first restaurants</h2>
            <p>We&apos;re just getting started — early partners get OrderGenie completely free. No hardware, no setup fees, no card required.</p>
          </div>
          <div className="plans plans--single">
            <article className="plan plan--featured reveal">
              <span className="plan__badge">Free while in beta</span>
              <h3>Early Access</h3>
              <p className="plan__desc">Everything OrderGenie has, for our first restaurants.</p>
              <p className="plan__price">Free<span>/for early partners</span></p>
              <ul>
                <li>✓ Unlimited tables</li>
                <li>✓ Text &amp; voice AI waiter</li>
                <li>✓ Live menu sync</li>
                <li>✓ Smart upsells &amp; pairings</li>
                <li>✓ Multi-language support</li>
                <li>✓ Full guest insights dashboard</li>
                <li>✓ Priority support</li>
              </ul>
              <a href="#trial" className="btn btn--primary btn--block">Get started free</a>
            </article>
          </div>
        </div>
      </section>

      {/* ===== Final CTA / trial form ===== */}
      <section className="cta" id="trial">
        <div className="container cta__inner">
          <div className="cta__glow" aria-hidden="true"></div>
          <div className="cta__copy">
            <h2>Give every table a genius waiter</h2>
            <p>Sign up today and we&apos;ll have OrderGenie live on your menu within 48 hours.</p>
            <ul className="cta__points">
              <li>✓ Free forever for early partners</li>
              <li>✓ No credit card required</li>
              <li>✓ We build your menu for you</li>
            </ul>
          </div>
          {done ? (
            <div className="cta__form cta__form--done">
              <div className="cta__success">
                <div className="cta__success-mark">🎉</div>
                <h3>Thanks, {done}!</h3>
                <p>
                  We&apos;ve got your details — our team will reach out to you soon to
                  set up your account and menu.
                </p>
              </div>
            </div>
          ) : (
            <form className="cta__form" onSubmit={onSubmit} noValidate>
              <div className="field">
                <label htmlFor="name">Your name</label>
                <input id="name" name="name" type="text" placeholder="Alex Rivera" autoComplete="name"
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="field">
                <label htmlFor="restaurant">Restaurant name</label>
                <input id="restaurant" name="restaurant" type="text" placeholder="Bistro 21"
                  value={form.restaurant} onChange={(e) => setForm({ ...form, restaurant: e.target.value })} required />
              </div>
              <div className="field field--split">
                <div>
                  <label htmlFor="phone">Phone</label>
                  <input id="phone" name="phone" type="tel" placeholder="+91 98765 43210" autoComplete="tel"
                    value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
                </div>
                <div>
                  <label htmlFor="city">City</label>
                  <input id="city" name="city" type="text" placeholder="Mumbai" autoComplete="address-level2"
                    value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required />
                </div>
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" placeholder="you@restaurant.com" autoComplete="email"
                  value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
              <button type="submit" className="btn btn--primary btn--block btn--lg" disabled={submitting}>
                {submitting ? "Sending…" : "Get started →"}
              </button>
              <p className={`cta__note ${note.kind}`} role="status">{note.msg}</p>
            </form>
          )}
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="section" id="faq">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">FAQ</span>
            <h2>Questions, answered</h2>
          </div>
          <div className="faq">
            <details className="faq__item">
              <summary>Do guests need to download an app?</summary>
              <p>No. OrderGenie runs entirely in the browser — guests scan the QR code and start chatting instantly.</p>
            </details>
            <details className="faq__item">
              <summary>How does it know my menu?</summary>
              <p>You upload your menu (or we do it for you). OrderGenie indexes every dish, ingredient and tag so the AI can match cravings accurately.</p>
            </details>
            <details className="faq__item">
              <summary>Can it handle allergies and dietary needs?</summary>
              <p>Yes. Guests can say “no nuts” or “gluten free” and the AI filters recommendations accordingly.</p>
            </details>
            <details className="faq__item">
              <summary>Does it replace my waitstaff?</summary>
              <p>It empowers them. OrderGenie handles discovery and ordering so your team can focus on hospitality and service.</p>
            </details>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="footer">
        <div className="container footer__grid">
          <div className="footer__brand">
            <Link href="/" className="brand">
              <span className="brand__mark">🧞</span>
              <span className="brand__name">Order<span>Genie</span></span>
            </Link>
            <p>The AI waiter for modern restaurants. Scan, chat, and discover the perfect dish.</p>
          </div>
          <div className="footer__col">
            <h4>Product</h4>
            <a href="#how">How it works</a>
            <a href="#features">Features</a>
            <a href="#demo">Live demo</a>
            <a href="#pricing">Pricing</a>
          </div>
          <div className="footer__col">
            <h4>Company</h4>
            <a href="#">About</a>
            <a href="#">Careers</a>
            <a href="#">Blog</a>
            <a href="#">Contact</a>
          </div>
          <div className="footer__col">
            <h4>Get started</h4>
            <a href="#trial" className="btn btn--primary btn--sm">Book a trial</a>
          </div>
        </div>
        <div className="container footer__bottom">
          <p>© {new Date().getFullYear()} OrderGenie. All rights reserved.</p>
          <p>Made with 🧡 for restaurants everywhere.</p>
        </div>
      </footer>
    </div>
  );
}
