'use client';
import Link from 'next/link';
import { motion } from 'motion/react';
import { BadgeCheck, CalendarCheck, ClipboardList, CreditCard, PartyPopper, Search, SlidersHorizontal, Tag } from 'lucide-react';
import { Empty, ErrorBox, SkeletonGrid } from '@/components/ui';
import { useApi } from '@/lib/api';
import { taka } from '@/lib/format';
import { img } from '@/lib/images';

const Reveal = ({ children, className }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }} transition={{ duration: 0.5 }}>{children}</motion.div>
);
const Title = ({ eyebrow, children }) => (
  <Reveal className="mb-10 text-center"><p className="heading-rule">{eyebrow}</p><h2 className="mt-2 text-3xl sm:text-4xl">{children}</h2></Reveal>
);

const STEPS = [
  [Search, 'Explore packages', 'Compare menus and per-person prices.'],
  [ClipboardList, 'Submit requirements', 'Share your date, venue and guest count.'],
  [CalendarCheck, 'Get confirmation', 'The caterer reviews and accepts your booking.'],
  [PartyPopper, 'Enjoy, then pay', 'Pay only after the service is completed.'],
];
const WHY = [
  [BadgeCheck, 'Verified Catering Partners'], [SlidersHorizontal, 'Flexible Catering Packages'],
  [Tag, 'Transparent Pricing'], [CalendarCheck, 'Easy Booking Management'], [CreditCard, 'Secure Online Payments'],
];

export default function Home() {
  const featured = useApi('/packages/featured');
  const categories = useApi('/categories');
  const reviews = useApi('/reviews');

  return (
    <>
      <section className="wrap grid items-center gap-8 py-14 font-display lg:grid-cols-[1fr_2fr_1fr]">
        <motion.img src={img.flowers} alt="Table flowers" className="hidden aspect-[3/4] w-full rounded-t-full object-cover lg:block" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} />
        <motion.div className="text-center" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="heading-rule">Your delight</p>
          <h1 className="mt-5 text-6xl leading-[0.95] sm:text-8xl">Delicious<br /><em className="text-secondary">moment</em></h1>
          <p className="mx-auto mt-6 max-w-sm opacity-80">Make your day great with food you trust. See the full menu, book online and pay after your event.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/packages" className="btn btn-primary h-11 rounded-full px-6 text-base font-bold">Explore Catering Services</Link>
            <Link href="/contact#partner" className="btn btn-outline h-11 rounded-full px-6 text-base font-bold">Become a Catering Partner</Link>
          </div>
        </motion.div>
        <motion.img src={img.dish} alt="Plated dish" className="hidden aspect-[3/4] w-full rounded-t-full object-cover lg:block" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} />
        <div className="relative h-[36rem] overflow-hidden rounded-3xl lg:col-span-3">
  <img src={img.hero} alt="" aria-hidden="true" className="absolute inset-0 size-full scale-110 object-cover blur-xl brightness-75" />
  <img src={img.hero} alt="Catering buffet" className="relative mx-auto h-full w-full object-contain" />
</div>
      </section>

      <section className="wrap py-16">
        <Title eyebrow="Our exceptional services">Creating unforgettable culinary experiences</Title>
        <div className="grid gap-6 md:grid-cols-3">
          {[['Weddings', 'Experience made edible', img.wedding], ['Corporate events', 'Taste meets schedule', img.corporate], ['Private parties', 'Curated with true care', img.birthday]].map(([name, line, src]) => (
            <Reveal key={name} className="bg-base-200 p-4 text-center">
              <img src={src} alt={name} className="aspect-[4/5] w-full rounded-t-full object-cover" />
              <h3 className="mt-4 text-2xl">{name}</h3>
              <p className="text-sm opacity-75">{line}</p>
              <Link href="/packages" className="link mt-2 inline-block text-xs font-bold uppercase tracking-widest">Learn more</Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap py-16">
        <Title eyebrow="From our kitchen">Featured catering packages</Title>
        {featured.loading ? <SkeletonGrid />
          : featured.error ? <ErrorBox message={featured.error} retry={featured.reload} />
          : !featured.data?.length ? <Empty title="No packages available yet" />
          : (
            <div className="grid gap-x-12 md:grid-cols-2">
              {featured.data.map((p) => (
                <Link key={p._id} href={`/packages/${p._id}`} className="group my-2 flex h-full items-center gap-4 border-b border-base-300 py-4 transition hover:bg-base-200">
                  <img src={p.images[0]} alt={p.name} className="size-24 shrink-0 rounded-full object-cover transition group-hover:scale-105" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-lg group-hover:text-secondary">{p.name}</h3>
                      <span className="flex-1 border-b border-dotted border-secondary" />
                      <span className="font-display text-xl">{taka(p.pricePerPerson)}</span>
                    </div>
                    <p className="line-clamp-1 text-sm opacity-70">{p.description}</p>
                    <p className="mt-1 text-xs">{p.categoryName} · per person · min {p.minGuests} guests · <span className="font-bold underline">View Details</span></p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        <div className="mt-10 text-center"><Link href="/packages" className="btn btn-primary">View All Packages</Link></div>
      </section>

      <section className="bg-neutral py-20 text-neutral-content">
        <Reveal className="wrap grid items-center gap-8 md:grid-cols-3">
          <img src={img.buffet} alt="Buffet service" className="aspect-[3/4] w-full object-cover" />
          <img src={img.hall} alt="Decorated venue" className="aspect-[3/4] w-full object-cover md:-translate-y-8" />
          <div className="space-y-4">
            <h2 className="text-4xl">Shaping timeless moments</h2>
            <p className="text-sm opacity-80">From the first request to the last plate, every step of your event stays visible in one place.</p>
            <Link href="/about" className="btn btn-outline border-neutral-content text-neutral-content">Discover More</Link>
          </div>
        </Reveal>
      </section>

      <section className="bg-base-200 py-20">
        <div className="wrap">
          <Title eyebrow="Four easy steps">How CaterPro works</Title>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([Icon, title, text], i) => (
              <li key={title}>
                <Reveal className="card-box h-full p-6">
                  <span className="grid size-12 place-items-center rounded-full bg-secondary text-secondary-content"><Icon /></span>
                  <h3 className="mt-4 text-lg">{i + 1}. {title}</h3>
                  <p className="mt-1 text-sm opacity-70">{text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap py-20">
        <Title eyebrow="For every occasion">Popular catering categories</Title>
        {categories.loading ? <SkeletonGrid /> : categories.error ? <ErrorBox message={categories.error} retry={categories.reload} />
          : !categories.data?.length ? <Empty title="No categories yet" /> : (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
              {categories.data.map((c) => (
                <Link key={c._id} href={`/packages?category=${c._id}`} className="relative overflow-hidden rounded-box shadow-md transition hover:-translate-y-1">
                  <img src={c.image} alt={c.name} className="aspect-[4/3] w-full object-cover" />
                  <p className="absolute inset-x-0 bottom-0 bg-primary/90 p-2 text-center font-display text-sm text-primary-content">{c.name}</p>
                </Link>
              ))}
            </div>
          )}
      </section>

      <section className="bg-base-200 py-20">
        <div className="wrap">
          <Title eyebrow="Our promise">Why choose CaterPro?</Title>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {WHY.map(([Icon, title]) => (
              <Reveal key={title} className="card-box flex flex-col items-center gap-3 p-6 text-center">
                <Icon className="text-accent" size={30} /><p className="font-semibold">{title}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {reviews.data?.length > 0 && (
        <section className="wrap max-w-3xl pt-20 text-center">
          <p className="heading-rule">What customers say</p>
          {reviews.data.slice(0, 1).map((r) => (
            <Reveal key={r._id}>
              <blockquote className="mt-6 font-display text-2xl leading-snug sm:text-3xl">“{r.comment}”</blockquote>
              <p className="mt-4 text-secondary" aria-label={`${r.rating} out of 5`}>{'★'.repeat(r.rating)}</p>
              <p className="font-semibold">{r.customerName}</p>
              <p className="text-xs opacity-60">{r.packageName}</p>
            </Reveal>
          ))}
        </section>
      )}

      <section className="wrap pt-20">
        <Reveal className="flex flex-col items-center justify-between gap-5 rounded-box bg-primary px-8 py-10 text-center text-primary-content md:flex-row md:text-left">
          <div>
            <h2 className="text-3xl">Ready to plan your next event?</h2>
            <p className="mt-1 text-sm opacity-80">Choose a package, or join as a catering partner and receive bookings.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/packages" className="btn btn-secondary">Book Your Event</Link>
            <Link href="/contact#partner" className="btn btn-outline border-secondary text-primary-content">Join as a Partner</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}