// OrderGenie landing-page styles, scoped under `.og-landing` so nothing
// leaks into the dashboard / chat routes. Ported 1:1 from the standalone
// smartorderwebsite/styles.css, wrapped in native CSS nesting.
export const LANDING_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Sora:wght@600;700;800&display=swap');

html { scroll-behavior: smooth; scroll-padding-top: 90px; }

@keyframes og-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
@keyframes og-ping { 0% { box-shadow: 0 0 0 0 rgba(53, 208, 127, 0.5); } 100% { box-shadow: 0 0 0 8px rgba(53, 208, 127, 0); } }
@keyframes og-bubbleIn { to { opacity: 1; transform: translateY(0); } }
@keyframes og-blink { 0%, 60%, 100% { opacity: 0.25; } 30% { opacity: 1; } }
@keyframes og-scroll { to { transform: translateX(-50%); } }
@keyframes og-dishIn { to { opacity: 1; transform: translateY(0) scale(1); } }

.og-landing {
  /* Brand — deep orange */
  --orange-500: #ff5a1f;
  --orange-600: #f2470c;
  --orange-400: #ff7a45;
  --orange-300: #ffab7d;
  --amber: #ffb020;

  /* Surfaces — warm charcoal */
  --bg: #0f0b09;
  --bg-2: #17110d;
  --surface: #1e1712;
  --surface-2: #261d16;
  --line: rgba(255, 255, 255, 0.08);

  /* Text */
  --text: #fdf6f1;
  --muted: #c8b6ab;
  --dim: #9a897f;

  --radius: 18px;
  --radius-sm: 12px;
  --shadow: 0 24px 60px -20px rgba(0, 0, 0, 0.6);
  --shadow-orange: 0 18px 50px -14px rgba(255, 90, 31, 0.5);
  --container: 1160px;
  --ease: cubic-bezier(0.4, 0, 0.2, 1);

  font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
  min-height: 100vh;

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  h1, h2, h3, h4 { font-family: "Sora", "Plus Jakarta Sans", sans-serif; line-height: 1.1; letter-spacing: -0.02em; }

  a { color: inherit; text-decoration: none; }
  img { max-width: 100%; display: block; }

  .container { width: min(var(--container), 100% - 2.5rem); margin-inline: auto; }

  .grad {
    background: linear-gradient(100deg, var(--orange-400), var(--amber));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  .eyebrow {
    display: inline-block;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--orange-400);
    margin-bottom: 0.75rem;
  }

  /* ---------- Buttons ---------- */
  .btn {
    --pad-y: 0.7rem; --pad-x: 1.25rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: var(--pad-y) var(--pad-x);
    border-radius: 999px;
    font-weight: 700;
    font-size: 0.95rem;
    cursor: pointer;
    border: 1px solid transparent;
    transition: transform 0.15s var(--ease), box-shadow 0.2s var(--ease), background 0.2s var(--ease), border-color 0.2s var(--ease);
    white-space: nowrap;
  }
  .btn:active { transform: translateY(1px) scale(0.99); }

  .btn--primary {
    background: linear-gradient(180deg, var(--orange-400), var(--orange-600));
    color: #fff;
    box-shadow: var(--shadow-orange);
  }
  .btn--primary:hover { transform: translateY(-2px); box-shadow: 0 22px 55px -12px rgba(255, 90, 31, 0.65); }

  .btn--ghost {
    background: rgba(255, 255, 255, 0.04);
    border-color: var(--line);
    color: var(--text);
  }
  .btn--ghost:hover { background: rgba(255, 255, 255, 0.09); border-color: rgba(255, 122, 69, 0.5); transform: translateY(-2px); }

  .btn--lg { --pad-y: 0.95rem; --pad-x: 1.75rem; font-size: 1.02rem; }
  .btn--sm { --pad-y: 0.5rem; --pad-x: 1rem; font-size: 0.85rem; }
  .btn--block { width: 100%; }
  .btn[disabled] { opacity: 0.6; cursor: default; }

  /* ---------- Navbar ---------- */
  .nav {
    position: sticky;
    top: 0;
    z-index: 50;
    backdrop-filter: blur(14px);
    background: rgba(15, 11, 9, 0.6);
    border-bottom: 1px solid transparent;
    transition: background 0.3s var(--ease), border-color 0.3s var(--ease);
  }
  .nav.scrolled { background: rgba(15, 11, 9, 0.9); border-color: var(--line); }
  .nav__inner { display: flex; align-items: center; justify-content: space-between; height: 72px; }

  .brand { display: inline-flex; align-items: center; gap: 0.55rem; font-family: "Sora", sans-serif; font-weight: 800; font-size: 1.25rem; }
  .brand__mark { font-size: 1.4rem; filter: drop-shadow(0 4px 10px rgba(255, 90, 31, 0.5)); }
  .brand__name span { color: var(--orange-400); }

  .nav__links { display: flex; gap: 2rem; }
  .nav__links a { color: var(--muted); font-weight: 600; font-size: 0.95rem; transition: color 0.2s; }
  .nav__links a:hover { color: var(--text); }

  .nav__cta { display: flex; gap: 0.6rem; }

  .nav__toggle { display: none; flex-direction: column; gap: 5px; background: none; border: 0; cursor: pointer; padding: 8px; }
  .nav__toggle span { width: 24px; height: 2px; background: var(--text); border-radius: 2px; transition: 0.3s var(--ease); }

  /* ---------- Hero ---------- */
  .hero { position: relative; padding: 4.5rem 0 0; overflow: hidden; }
  .hero__glow {
    position: absolute; inset: -20% 0 auto 0; height: 620px; z-index: 0;
    background:
      radial-gradient(600px 340px at 78% 18%, rgba(255, 90, 31, 0.32), transparent 70%),
      radial-gradient(520px 320px at 12% 8%, rgba(255, 176, 32, 0.14), transparent 70%);
    pointer-events: none;
  }
  .hero__grid {
    position: relative; z-index: 1;
    display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 3rem; align-items: center;
  }
  .hero__copy { max-width: 620px; }

  .pill {
    display: inline-flex; align-items: center; gap: 0.5rem;
    padding: 0.45rem 0.9rem; border-radius: 999px;
    background: rgba(255, 90, 31, 0.12);
    border: 1px solid rgba(255, 122, 69, 0.3);
    color: var(--orange-300);
    font-size: 0.85rem; font-weight: 600; margin-bottom: 1.4rem;
  }

  .hero h1 { font-size: clamp(2.4rem, 5.5vw, 4rem); font-weight: 800; margin-bottom: 1.2rem; }
  .lead { font-size: clamp(1.05rem, 1.6vw, 1.2rem); color: var(--muted); margin-bottom: 2rem; }
  .lead em { color: var(--orange-300); font-style: normal; font-weight: 600; }
  .lead strong { color: var(--text); }

  .hero__actions { display: flex; flex-wrap: wrap; gap: 0.9rem; margin-bottom: 2.5rem; }

  .hero__stats { list-style: none; display: flex; gap: 2.2rem; flex-wrap: wrap; }
  .hero__stats li { display: flex; flex-direction: column; }
  .hero__stats strong { font-family: "Sora", sans-serif; font-size: 1.7rem; color: var(--text); }
  .hero__stats span { font-size: 0.85rem; color: var(--dim); }

  /* Phone mockup */
  .hero__phone { display: flex; justify-content: center; }
  .phone {
    position: relative; width: 320px; max-width: 100%; height: 640px;
    background: linear-gradient(160deg, #241a14, #14100c);
    border-radius: 44px; padding: 14px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: var(--shadow), 0 0 0 8px rgba(255, 90, 31, 0.05);
    animation: og-float 6s ease-in-out infinite;
  }
  .phone__notch { position: absolute; top: 22px; left: 50%; transform: translateX(-50%); width: 120px; height: 26px; background: #0a0705; border-radius: 999px; z-index: 3; }
  .phone__screen { height: 100%; border-radius: 32px; overflow: hidden; background: radial-gradient(120% 90% at 50% 0%, #1c140f, #0e0a08); }

  .chat { display: flex; flex-direction: column; height: 100%; }
  .chat__head { display: flex; align-items: center; gap: 0.65rem; padding: 2.6rem 1rem 0.9rem; border-bottom: 1px solid var(--line); }
  .chat__avatar { width: 40px; height: 40px; display: grid; place-items: center; font-size: 1.2rem; border-radius: 50%; background: linear-gradient(150deg, var(--orange-400), var(--orange-600)); box-shadow: var(--shadow-orange); }
  .chat__name { font-weight: 700; font-size: 0.95rem; }
  .chat__status { font-size: 0.72rem; color: var(--dim); display: flex; align-items: center; gap: 0.35rem; }
  .chat__status i { width: 7px; height: 7px; border-radius: 50%; background: #35d07f; box-shadow: 0 0 0 0 rgba(53, 208, 127, 0.6); animation: og-ping 1.8s infinite; }

  .chat__body { flex: 1; padding: 1rem; display: flex; flex-direction: column; gap: 0.7rem; overflow: hidden; }
  .bubble {
    max-width: 82%; padding: 0.65rem 0.9rem; border-radius: 16px; font-size: 0.85rem; line-height: 1.4;
    opacity: 0; transform: translateY(8px); animation: og-bubbleIn 0.4s var(--ease) forwards;
  }
  .bubble--user { align-self: flex-end; background: linear-gradient(180deg, var(--orange-400), var(--orange-600)); color: #fff; border-bottom-right-radius: 5px; }
  .bubble--bot { align-self: flex-start; background: var(--surface-2); border: 1px solid var(--line); border-bottom-left-radius: 5px; }
  .bubble--card { align-self: flex-start; width: 82%; background: var(--surface-2); border: 1px solid var(--line); border-radius: 16px; padding: 0; overflow: hidden; }
  .bubble--card .emoji { font-size: 1.8rem; padding: 0.6rem 0.9rem 0; }
  .bubble--card .t { font-weight: 700; padding: 0.1rem 0.9rem; font-size: 0.85rem; }
  .bubble--card .d { color: var(--dim); font-size: 0.72rem; padding: 0 0.9rem 0.2rem; }
  .bubble--card .p { color: var(--orange-300); font-weight: 700; padding: 0 0.9rem 0.7rem; font-size: 0.8rem; }
  .typing { display: inline-flex; gap: 4px; }
  .typing span { width: 6px; height: 6px; border-radius: 50%; background: var(--dim); animation: og-blink 1.2s infinite; }
  .typing span:nth-child(2) { animation-delay: 0.2s; }
  .typing span:nth-child(3) { animation-delay: 0.4s; }

  .chat__input { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; margin: 0.6rem; padding: 0.7rem 1rem; border-radius: 999px; background: var(--surface); border: 1px solid var(--line); color: var(--dim); font-size: 0.82rem; }
  .chat__input button { background: linear-gradient(180deg, var(--orange-400), var(--orange-600)); border: 0; width: 32px; height: 32px; border-radius: 50%; cursor: pointer; font-size: 0.9rem; }

  /* Marquee */
  .marquee { margin-top: 4rem; padding: 1rem 0; border-block: 1px solid var(--line); background: var(--bg-2); overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
  .marquee__track { display: flex; gap: 2.5rem; width: max-content; animation: og-scroll 26s linear infinite; }
  .marquee__track span { color: var(--muted); font-weight: 600; font-size: 1rem; white-space: nowrap; }

  /* ---------- Trust ---------- */
  .trust { padding: 3rem 0; }
  .trust__label { text-align: center; color: var(--dim); font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 1.5rem; }
  .trust__row { display: flex; flex-wrap: wrap; justify-content: center; gap: 2.5rem; opacity: 0.7; }
  .trust__row span { font-family: "Sora", sans-serif; font-weight: 700; font-size: 1.15rem; color: var(--muted); }

  /* ---------- Sections ---------- */
  .section { padding: 5.5rem 0; }
  .section--alt { background: var(--bg-2); border-block: 1px solid var(--line); }
  .section__head { text-align: center; max-width: 640px; margin: 0 auto 3.2rem; }
  .section__head h2 { font-size: clamp(1.9rem, 3.6vw, 2.8rem); font-weight: 800; margin-bottom: 0.9rem; }
  .section__head p { color: var(--muted); font-size: 1.08rem; }

  /* Steps */
  .steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
  .step {
    position: relative; background: var(--surface); border: 1px solid var(--line);
    border-radius: var(--radius); padding: 2.2rem 1.6rem 1.8rem;
    transition: transform 0.25s var(--ease), border-color 0.25s var(--ease);
  }
  .step:hover { transform: translateY(-6px); border-color: rgba(255, 122, 69, 0.35); }
  .step__num { position: absolute; top: 1.4rem; right: 1.6rem; font-family: "Sora", sans-serif; font-weight: 800; font-size: 1.4rem; color: rgba(255, 122, 69, 0.25); }
  .step__icon { font-size: 2rem; width: 58px; height: 58px; display: grid; place-items: center; border-radius: 16px; background: rgba(255, 90, 31, 0.12); border: 1px solid rgba(255, 122, 69, 0.25); margin-bottom: 1.2rem; }
  .step h3 { font-size: 1.25rem; margin-bottom: 0.5rem; }
  .step p { color: var(--muted); font-size: 0.98rem; }

  /* Features */
  .features { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.3rem; }
  .feature {
    background: linear-gradient(180deg, var(--surface), var(--bg-2));
    border: 1px solid var(--line); border-radius: var(--radius); padding: 1.8rem 1.6rem;
    transition: transform 0.25s var(--ease), box-shadow 0.25s var(--ease), border-color 0.25s var(--ease);
  }
  .feature:hover { transform: translateY(-6px); border-color: rgba(255, 122, 69, 0.4); box-shadow: var(--shadow); }
  .feature__icon { font-size: 1.8rem; margin-bottom: 1rem; }
  .feature h3 { font-size: 1.15rem; margin-bottom: 0.5rem; }
  .feature p { color: var(--muted); font-size: 0.95rem; }

  /* Demo */
  .demo { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 3rem; align-items: center; }
  .demo__copy h2 { font-size: clamp(1.9rem, 3.4vw, 2.6rem); margin-bottom: 1rem; }
  .demo__copy > p { color: var(--muted); margin-bottom: 1.6rem; }
  .chips { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 1.2rem; }
  .chip {
    padding: 0.6rem 1.05rem; border-radius: 999px; cursor: pointer;
    background: rgba(255, 255, 255, 0.04); border: 1px solid var(--line);
    color: var(--text); font-weight: 600; font-size: 0.9rem; font-family: inherit;
    transition: 0.2s var(--ease);
  }
  .chip:hover { border-color: rgba(255, 122, 69, 0.5); transform: translateY(-2px); }
  .chip.active { background: linear-gradient(180deg, var(--orange-400), var(--orange-600)); border-color: transparent; color: #fff; box-shadow: var(--shadow-orange); }
  .demo__hint { color: var(--dim); font-size: 0.85rem; margin-top: 0.4rem; }

  .demo__panel { background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); padding: 1.6rem; min-height: 340px; box-shadow: var(--shadow); }
  .demo__prompt { font-family: "Sora", sans-serif; font-weight: 600; color: var(--orange-300); margin-bottom: 1.2rem; font-size: 1.05rem; min-height: 1.4em; }
  .dishes { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }
  .dish {
    background: var(--bg-2); border: 1px solid var(--line); border-radius: var(--radius-sm); overflow: hidden;
    opacity: 0; transform: translateY(12px) scale(0.98); animation: og-dishIn 0.4s var(--ease) forwards;
  }
  .dish__img { height: 90px; display: grid; place-items: center; font-size: 2.6rem; background: radial-gradient(120% 120% at 50% 0%, rgba(255, 90, 31, 0.18), transparent); }
  .dish__body { padding: 0.7rem 0.9rem 1rem; }
  .dish__name { font-weight: 700; font-size: 0.95rem; }
  .dish__tag { display: inline-block; font-size: 0.68rem; color: var(--orange-300); background: rgba(255, 90, 31, 0.12); padding: 0.1rem 0.5rem; border-radius: 999px; margin: 0.3rem 0; }
  .dish__foot { display: flex; align-items: center; justify-content: space-between; margin-top: 0.3rem; }
  .dish__price { font-weight: 800; color: var(--text); }
  .dish__add { background: rgba(255, 90, 31, 0.14); border: 1px solid rgba(255, 122, 69, 0.35); color: var(--orange-300); border-radius: 999px; width: 26px; height: 26px; cursor: pointer; font-size: 1rem; line-height: 1; }
  .dish__add:hover { background: var(--orange-500); color: #fff; }

  /* Pricing */
  .plans { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; align-items: start; }
  .plans--single { grid-template-columns: 1fr; max-width: 420px; margin: 0 auto; }
  .plan { position: relative; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); padding: 2rem 1.7rem; transition: transform 0.25s var(--ease); }
  .plan:hover { transform: translateY(-6px); }
  .plan--featured { border-color: rgba(255, 122, 69, 0.5); background: linear-gradient(180deg, rgba(255, 90, 31, 0.08), var(--surface)); box-shadow: var(--shadow-orange); }
  .plan__badge { position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: linear-gradient(180deg, var(--orange-400), var(--orange-600)); color: #fff; font-size: 0.72rem; font-weight: 700; padding: 0.3rem 0.9rem; border-radius: 999px; white-space: nowrap; }
  .plan h3 { font-size: 1.35rem; margin-bottom: 0.3rem; }
  .plan__desc { color: var(--dim); font-size: 0.9rem; margin-bottom: 1.2rem; min-height: 2.6em; }
  .plan__price { font-family: "Sora", sans-serif; font-size: 2.6rem; font-weight: 800; margin-bottom: 1.3rem; }
  .plan__price span { font-size: 1rem; color: var(--dim); font-weight: 500; }
  .plan ul { list-style: none; margin-bottom: 1.6rem; display: flex; flex-direction: column; gap: 0.6rem; }
  .plan ul li { color: var(--muted); font-size: 0.95rem; }

  /* CTA */
  .cta { padding: 5rem 0; }
  .cta__inner { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center; background: linear-gradient(150deg, var(--surface-2), var(--bg-2)); border: 1px solid rgba(255, 122, 69, 0.25); border-radius: 28px; padding: 3rem; overflow: hidden; }
  .cta__glow { position: absolute; inset: auto -10% -60% auto; width: 480px; height: 480px; background: radial-gradient(circle, rgba(255, 90, 31, 0.35), transparent 65%); pointer-events: none; }
  .cta__copy { position: relative; z-index: 1; }
  .cta__copy h2 { font-size: clamp(1.8rem, 3.2vw, 2.5rem); margin-bottom: 0.8rem; }
  .cta__copy > p { color: var(--muted); margin-bottom: 1.4rem; }
  .cta__points { list-style: none; display: flex; flex-direction: column; gap: 0.6rem; }
  .cta__points li { color: var(--text); font-weight: 600; }

  .cta__form { position: relative; z-index: 1; background: rgba(15, 11, 9, 0.55); border: 1px solid var(--line); border-radius: var(--radius); padding: 1.8rem; display: grid; gap: 1rem; backdrop-filter: blur(6px); }
  .field { display: flex; flex-direction: column; gap: 0.35rem; }
  .field label { font-size: 0.82rem; font-weight: 600; color: var(--muted); }
  .field input, .field select {
    font-family: inherit; font-size: 0.95rem; color: var(--text);
    background: var(--surface); border: 1px solid var(--line); border-radius: 10px; padding: 0.7rem 0.9rem;
    transition: border-color 0.2s;
  }
  .field input:focus, .field select:focus { outline: none; border-color: var(--orange-400); box-shadow: 0 0 0 3px rgba(255, 90, 31, 0.15); }
  .field input::placeholder { color: var(--dim); }
  .cta__note { font-size: 0.9rem; text-align: center; min-height: 1.2em; }
  .cta__note.ok { color: #35d07f; }
  .cta__note.err { color: #ff6b5a; }

  /* Phone + city side by side */
  .field--split { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  .field--split > div { display: flex; flex-direction: column; gap: 0.35rem; }
  .field--split label { font-size: 0.82rem; font-weight: 600; color: var(--muted); }
  .field--split input {
    font-family: inherit; font-size: 0.95rem; color: var(--text);
    background: var(--surface); border: 1px solid var(--line); border-radius: 10px; padding: 0.7rem 0.9rem;
    transition: border-color 0.2s; width: 100%;
  }
  .field--split input:focus { outline: none; border-color: var(--orange-400); box-shadow: 0 0 0 3px rgba(255, 90, 31, 0.15); }
  .field--split input::placeholder { color: var(--dim); }
  @media (max-width: 420px) { .field--split { grid-template-columns: 1fr; } }

  /* Success state — gentle fade + rise once the lead is registered */
  .cta__form--done { place-items: center; animation: leadDone 0.5s var(--ease) both; }
  .cta__success { text-align: center; padding: 1rem 0; }
  .cta__success-mark { font-size: 2.6rem; line-height: 1; animation: leadPop 0.6s var(--ease) both; }
  .cta__success h3 { font-family: "Sora", sans-serif; font-size: 1.35rem; margin: 0.6rem 0 0.4rem; }
  .cta__success p { color: var(--muted); font-size: 0.95rem; max-width: 32ch; margin: 0 auto; }
  @keyframes leadDone { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
  @keyframes leadPop { 0% { transform: scale(0.4); opacity: 0; } 60% { transform: scale(1.15); } 100% { transform: scale(1); opacity: 1; } }

  /* FAQ */
  .faq { max-width: 760px; margin: 0 auto; display: flex; flex-direction: column; gap: 0.8rem; }
  .faq__item { background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-sm); padding: 0.4rem 1.3rem; transition: border-color 0.2s; }
  .faq__item[open] { border-color: rgba(255, 122, 69, 0.4); }
  .faq__item summary { cursor: pointer; font-weight: 700; padding: 1rem 0; list-style: none; display: flex; justify-content: space-between; align-items: center; font-size: 1.02rem; }
  .faq__item summary::-webkit-details-marker { display: none; }
  .faq__item summary::after { content: "+"; color: var(--orange-400); font-size: 1.5rem; font-weight: 400; transition: transform 0.2s; }
  .faq__item[open] summary::after { transform: rotate(45deg); }
  .faq__item p { color: var(--muted); padding-bottom: 1rem; }

  /* Footer */
  .footer { background: var(--bg-2); border-top: 1px solid var(--line); padding: 3.5rem 0 2rem; }
  .footer__grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 2rem; margin-bottom: 2.5rem; }
  .footer__brand p { color: var(--muted); font-size: 0.95rem; margin-top: 0.9rem; max-width: 300px; }
  .footer__col h4 { font-size: 0.95rem; margin-bottom: 1rem; }
  .footer__col a { display: block; color: var(--muted); font-size: 0.92rem; margin-bottom: 0.6rem; transition: color 0.2s; }
  .footer__col a:hover { color: var(--orange-300); }
  .footer__bottom { display: flex; justify-content: space-between; gap: 1rem; padding-top: 1.6rem; border-top: 1px solid var(--line); color: var(--dim); font-size: 0.88rem; flex-wrap: wrap; }

  /* ---------- Reveal on scroll ---------- */
  .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.6s var(--ease), transform 0.6s var(--ease); }
  .reveal.in { opacity: 1; transform: none; }

  /* ---------- Responsive ---------- */
  @media (max-width: 940px) {
    .nav__links, .nav__cta { display: none; }
    .nav__toggle { display: flex; }
    .nav.open .nav__links {
      display: flex; flex-direction: column; position: absolute; top: 72px; left: 0; right: 0;
      background: rgba(15, 11, 9, 0.98); border-bottom: 1px solid var(--line); padding: 1.2rem 1.5rem; gap: 1rem;
    }
    .nav.open .nav__cta { display: flex; position: absolute; top: 200px; left: 0; right: 0; padding: 0 1.5rem 1.2rem; background: rgba(15, 11, 9, 0.98); }
    .hero__grid { grid-template-columns: 1fr; }
    .hero__phone { order: -1; }
    .demo { grid-template-columns: 1fr; }
    .steps, .features, .plans { grid-template-columns: 1fr; }
    .cta__inner { grid-template-columns: 1fr; padding: 2rem; }
    .footer__grid { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 560px) {
    .features, .plans { grid-template-columns: 1fr; }
    .dishes { grid-template-columns: 1fr; }
    .footer__grid { grid-template-columns: 1fr; }
    .hero__stats { gap: 1.4rem; }
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
  }
}
`;
