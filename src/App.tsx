import { Reveal, Wordmark, BottleCard, Stars, shopProps } from "./lib";
import { IconBolt, IconMuscle, IconClock, IconLeaf, IconHeart, IconCheck, IconTruck } from "./components/Icons";
import Faq from "./components/Faq";
import StickyBar from "./components/StickyBar";

const reasons = [
  { Icon: IconBolt, title: "Speeds up recovery", body: "Magnesium supports healthy muscle function and CBD supports repair — so you bounce back faster between sessions." },
  { Icon: IconMuscle, title: "Relieves sore & tight muscles", body: "Soothe the post-workout ache and wake up feeling noticeably looser the next day." },
  { Icon: IconClock, title: "Zero extra time", body: "It's already built into your shower routine. No ice baths, no foam rolling, no faff." },
  { Icon: IconLeaf, title: "Scientifically formulated", body: "Natural, skin-kind ingredients in a precise, purpose-built recovery formulation." },
  { Icon: IconHeart, title: "Loved by thousands", body: "Rated 4.8★ across 1,126 verified reviews from runners, lifters and everyday athletes." },
];

const reviews = [
  { name: "Susan", text: "The CBD moisturiser really does help with recovery. My muscles aren't so tight, so I can keep training 6 days a week." },
  { name: "Barry", text: "I use this after a run. It really helps my legs recover more quickly, without the aches. Improves my next run." },
  { name: "Sarah", text: "I bought the shower kit and love every item. The smell is gorgeous and post-exercise aches are no longer an issue." },
];

const bundles = [
  { name: "Ultimate Fit Kit", was: "£62.94", now: "£47.21", save: "25%", blurb: "Everything to recover, head to toe.", tone: "teal" as const, featured: true },
  { name: "Post Exercise Recovery Kit", was: "£48.95", now: "£39.16", save: "20%", blurb: "The core post-workout ritual.", tone: "mint" as const, featured: false },
  { name: "Power Shower Kit", was: "£34.97", now: "£29.72", save: "15%", blurb: "Cooling shower gels + recovery wash.", tone: "coral" as const, featured: false },
];

const faqs = [
  { q: "Will it actually help my recovery?", a: "It's designed to. Magnesium supports healthy muscle function and topical CBD supports repair, worked into toiletries you'd use anyway. Thousands of customers tell us their muscles feel looser and less achy — but everyone's body is different, so think of it as support for your routine rather than a cure." },
  { q: "Is it greasy or heavy on skin?", a: "No — the formulas are lightweight, absorb fast and are kind to skin, so you can towel off and get dressed as normal." },
  { q: "What does it smell like?", a: "Fresh, clean scents — cooling muscle, citrus and mint — nothing overpowering. Most people say it smells gorgeous without being perfume-heavy." },
  { q: "Is the CBD legal in the UK?", a: "Yes. Fit Kit uses topical, UK-compliant CBD applied to the skin as part of a normal bodycare routine." },
  { q: "How soon will I notice a difference?", a: "Many people feel looser the very next morning. Like any recovery habit, the benefits compound — the more consistently you use it, the more you'll feel it." },
  { q: "What if it's not for me?", a: "Reach out to the Fit Kit team and they'll happily help. Thousands of customers keep reordering for a reason — but if it's not your thing, the team is easy to talk to." },
];

export default function App() {
  return (
    <div className="overflow-x-hidden pb-20 md:pb-0">
      {/* 1. Sticky slim top trust bar */}
      <div className="sticky top-0 z-40 bg-teal text-white">
        <div className="band-wrap flex items-center justify-center gap-3 py-2 text-center text-[11px] font-semibold uppercase tracking-[0.12em] sm:text-[12px]">
          <span className="hidden sm:inline-flex items-center gap-1.5">
            <IconTruck className="h-4 w-4" /> Free UK delivery on orders £40+
          </span>
          <span className="sm:inline hidden text-white/50">·</span>
          <span className="flex items-center gap-1.5">
            <span className="text-gold">★</span> 4.8 from 1,126 reviews
          </span>
          <span className="sm:hidden text-white/50">·</span>
          <span className="sm:hidden">Free UK delivery £40+</span>
        </div>
      </div>

      {/* 2. Header */}
      <header className="border-b border-ink/5 bg-white">
        <div className="band-wrap flex items-center justify-between py-4">
          <Wordmark className="text-[20px]" />
          <a
            {...shopProps()}
            className="font-display text-[13px] font-bold uppercase tracking-wide text-ink transition-colors hover:text-teal-dark"
          >
            Shop Now →
          </a>
        </div>
      </header>

      {/* 3. Advertorial hero */}
      <section className="bg-white">
        <div className="article-wrap pt-10 pb-12 sm:pt-14">
          <Reveal>
            <p className="eyebrow">Recovery · Sponsored Editorial</p>
          </Reveal>
          <Reveal delay={60}>
            <h1 className="h-display mt-3 text-[30px] sm:text-[40px]">
              Why UK Runners Are Quietly Ditching Ice Baths For A 2-Ingredient Shower Routine
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-5 text-[18px] leading-relaxed text-ink/70">
              A simple way to ease sore, tight muscles using the toiletries you already use —
              so you never miss a run.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-4 text-[13px] font-medium uppercase tracking-wide text-ink/40">
              By the Fit Kit Editorial Team · Updated June 2026 · 4 min read
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-7 overflow-hidden rounded-3xl shadow-card">
              <div
                className="relative flex aspect-[16/11] items-center justify-center p-6"
                style={{ background: "linear-gradient(135deg,#E5F1EF 0%,#C7E4DD 55%,#A9D5CC 100%)" }}
              >
                <div className="absolute left-5 top-5 rounded-full bg-white/85 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-dark backdrop-blur">
                  Recovery built into your shower
                </div>
                <div className="grid w-full max-w-sm grid-cols-2 gap-3">
                  <BottleCard name="Recovery Wash" tone="cream" />
                  <BottleCard name="CBD Moisturiser" tone="mint" />
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={260}>
            <div className="mt-7">
              <a {...shopProps()} className="btn-primary w-full sm:w-auto">Show Me How →</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. The hook */}
      <section className="bg-cream">
        <div className="article-wrap py-12">
          <Reveal>
            <div className="space-y-5 text-[17.5px] leading-[1.75] text-ink/85">
              <p>
                You set the alarm. You laid out your kit the night before. And then you swing
                your legs out of bed and… <strong>they're wrecked.</strong> Calves like
                concrete, quads that scream on the stairs. So the run gets pushed to "tomorrow."
                Again.
              </p>
              <p>
                Here's the frustrating part: it's never one missed session that hurts. It's the
                way one becomes three, momentum quietly slips, and the progress you worked for
                starts to fade. Ice baths and foam rolling are supposed to fix it — but let's be
                honest, they're a faff, and most people quit them within a fortnight.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. The problem */}
      <section className="bg-white">
        <div className="article-wrap py-12">
          <Reveal>
            <h2 className="h-display text-[24px] sm:text-[28px]">The Real Reason People Fall Off</h2>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-5 space-y-4 text-[17px] leading-[1.7] text-ink/80">
              <p>
                That next-day stiffness has a name: <strong>DOMS</strong> — delayed-onset muscle
                soreness. It's the tightness and ache that shows up a day or two after you push
                a little harder than usual. Completely normal. Also completely demoralising.
              </p>
              <p>
                Because the thing that actually drives fitness results isn't any single heroic
                workout — it's <strong>consistency</strong>. And soreness is the number one
                reason people fall off their programme. Recover better, train more often, and the
                results take care of themselves.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Discovery / mechanism */}
      <section className="bg-cream">
        <div className="article-wrap py-12">
          <Reveal>
            <p className="eyebrow">The Discovery</p>
            <h2 className="h-display mt-3 text-[24px] sm:text-[28px]">
              Two Ingredients, Built Into Your Routine
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-5 text-[17px] leading-[1.7] text-ink/80">
              Fit Kit's proprietary formulation process combines two functional ingredients —{" "}
              <strong>magnesium</strong> and <strong>CBD</strong> — working synergistically to
              maximise recovery. The clever bit? They're built straight into everyday toiletries
              like shower gel and body moisturiser, so recovery happens during your normal
              routine, with zero extra time.
            </p>
          </Reveal>
          <Reveal delay={140}>
            <blockquote className="mt-8 rounded-2xl border-l-4 border-teal bg-white p-6 shadow-soft">
              <p className="font-display text-[20px] font-bold leading-snug text-ink sm:text-[22px]">
                "You're not adding a recovery step. You're upgrading the one you already do
                every single day."
              </p>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* 7. Listicle */}
      <section className="bg-white">
        <div className="article-wrap py-12">
          <Reveal>
            <h2 className="h-display text-[24px] sm:text-[30px]">
              5 Reasons Fitness Enthusiasts Are Switching To Fit Kit
            </h2>
          </Reveal>
          <ol className="mt-8 space-y-4">
            {reasons.map(({ Icon, title, body }, i) => (
              <Reveal as="li" key={title} delay={i * 70}>
                <div className="flex gap-4 rounded-2xl border border-ink/5 bg-cream p-5 shadow-soft">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-light">
                    <span className="font-display text-[18px] font-black text-teal-dark">{i + 1}</span>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Icon className="h-5 w-5" />
                      <h3 className="font-display text-[17px] font-bold uppercase tracking-tight text-ink">
                        {title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-[15.5px] leading-relaxed text-ink/70">{body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={120}>
            <div className="mt-8 text-center">
              <a {...shopProps()} className="btn-primary w-full sm:w-auto">Shop The Kit →</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Social proof */}
      <section className="bg-cream">
        <div className="band-wrap py-12">
          <Reveal>
            <div className="mx-auto flex max-w-article flex-col items-center text-center">
              <Stars size={22} />
              <p className="mt-3 font-display text-[20px] font-extrabold uppercase tracking-tight text-ink">
                4.8 · 1,126 Verified Reviews
              </p>
              <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-teal px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                <IconCheck className="h-3.5 w-3.5 text-white" /> Certified
              </span>
            </div>
          </Reveal>
          <div className="mx-auto mt-8 grid max-w-band gap-4 sm:grid-cols-3">
            {reviews.map((r, i) => (
              <Reveal key={r.name} delay={i * 90}>
                <figure className="flex h-full flex-col rounded-2xl bg-white p-5 shadow-soft">
                  <div className="flex items-center justify-between">
                    <Stars size={15} />
                    <span className="rounded-full bg-teal-light px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-teal-dark">
                      Verified
                    </span>
                  </div>
                  <blockquote className="mt-3 grow text-[15px] leading-relaxed text-ink/80">
                    "{r.text}"
                  </blockquote>
                  <figcaption className="mt-4 font-display text-[13px] font-bold uppercase tracking-wide text-ink">
                    {r.name}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. The offer */}
      <section className="bg-white">
        <div className="band-wrap py-12">
          <Reveal>
            <div className="text-center">
              <p className="eyebrow">The Offer</p>
              <h2 className="h-display mt-3 text-[26px] sm:text-[32px]">Bestselling Recovery Bundles</h2>
              <p className="mx-auto mt-3 max-w-md text-[15.5px] text-ink/60">
                Save when you build the routine into a kit. Free UK delivery on orders £40+.
              </p>
            </div>
          </Reveal>
          <div className="mt-9 grid gap-5 sm:grid-cols-3">
            {bundles.map((b, i) => (
              <Reveal key={b.name} delay={i * 90}>
                <div
                  className={`relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white p-5 shadow-soft transition-shadow hover:shadow-card ${
                    b.featured ? "border-teal ring-2 ring-teal/30" : "border-ink/10"
                  }`}
                >
                  {b.featured && (
                    <span className="absolute right-4 top-4 z-10 rounded-full bg-teal px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      Bestseller
                    </span>
                  )}
                  <span className="absolute left-4 top-4 z-10 rounded-full bg-coral px-3 py-1 text-[11px] font-black uppercase tracking-wide text-white shadow-soft">
                    Save {b.save}
                  </span>
                  <BottleCard name={b.name} tone={b.tone} />
                  <div className="mt-4 flex grow flex-col">
                    <h3 className="font-display text-[18px] font-extrabold uppercase tracking-tight text-ink">
                      {b.name}
                    </h3>
                    <p className="mt-1 grow text-[14px] leading-relaxed text-ink/65">{b.blurb}</p>
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="font-display text-[24px] font-black text-teal-dark">{b.now}</span>
                      <span className="text-[15px] text-ink/40 line-through">{b.was}</span>
                    </div>
                    <a {...shopProps()} className="btn-primary mt-4 w-full">Shop The Kit →</a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="bg-cream">
        <div className="article-wrap py-12">
          <Reveal>
            <h2 className="h-display text-[24px] sm:text-[30px]">Your Questions, Answered</h2>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-6 rounded-2xl bg-white px-5 shadow-soft">
              <Faq items={faqs} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11. Founder story */}
      <section className="bg-white">
        <div className="article-wrap py-12">
          <div className="rounded-3xl border border-ink/5 bg-cream p-6 sm:p-8">
            <Reveal>
              <p className="eyebrow">Our Story</p>
              <h2 className="h-display mt-3 text-[22px] sm:text-[26px]">It Started With An Arthritis Diagnosis</h2>
            </Reveal>
            <Reveal delay={80}>
              <div className="mt-5 space-y-4 text-[16.5px] leading-[1.75] text-ink/80">
                <p>
                  "Our story begins in 2010 — not as you'd expect. I didn't set out to start a
                  business; I set out to keep myself mobile after an arthritis diagnosis."
                </p>
                <p>
                  "I started blending nutrients like magnesium, CBD and peppermint oil into
                  everyday toiletries — and Fit Kit was born."
                </p>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-5 font-display text-[13px] font-bold uppercase tracking-wide text-teal-dark">
                — Fit Kit Founder
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 12. Final CTA band */}
      <section className="bg-teal text-white">
        <div className="band-wrap py-14 text-center">
          <Reveal>
            <h2 className="font-display text-[30px] font-black uppercase leading-[1.05] tracking-tight sm:text-[42px]">
              Recover Faster.<br className="sm:hidden" /> Never Miss A Run.
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <div className="mt-7">
              <a
                {...shopProps()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-9 py-4 font-display text-[16px] font-bold uppercase tracking-wide text-teal-dark shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:bg-cream focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
              >
                Shop Now →
              </a>
            </div>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 text-[13.5px] font-medium uppercase tracking-wide text-white/80">
              Free UK delivery on orders £40+ · 4.8★ from 1,126 reviews
            </p>
          </Reveal>
        </div>
      </section>

      {/* 13. Footer */}
      <footer className="bg-ink text-white/70">
        <div className="band-wrap py-10 text-center">
          <Wordmark className="text-[20px]" light />
          <p className="mt-3 text-[13px] font-medium uppercase tracking-wide text-white/60">
            Fit Kit Bodycare · London, UK · @fitkitbodycare
          </p>
          <p className="mx-auto mt-5 max-w-lg text-[11.5px] leading-relaxed text-white/35">
            Independent advertorial design concept created for Fit Kit Bodycare by Tobias Brown.
            Not affiliated. Prices and reviews shown for demonstration.
          </p>
        </div>
      </footer>

      {/* 14. Sticky bottom mobile CTA */}
      <StickyBar />
    </div>
  );
}
