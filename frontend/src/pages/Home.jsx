import { useState } from 'react';
import { Link } from 'react-router-dom';
import StarRating from '../components/StarRating';

const seedRatings = [5, 4, 5, 3, 4, 5];

function average(ratings) {
  return ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length;
}

const roles = [
  {
    number: '01',
    title: 'Customers',
    description: 'Discover stores and share experiences that help others decide.',
    points: [
      'Search by store name or address',
      'Rate stores from 1 to 5 stars',
      'Update your rating whenever you want',
    ],
  },
  {
    number: '02',
    title: 'Store Owners',
    description: 'Understand how customers see your store and track your reputation.',
    points: [
      'Monitor your average rating',
      'See customers who rated your store',
      'Manage your account securely',
    ],
  },
  {
    number: '03',
    title: 'Administrators',
    description: 'Manage the entire rating platform from one place.',
    points: [
      'Manage users and stores',
      'Monitor platform statistics',
      'Search, filter, and sort records',
    ],
  },
];

export default function Home() {
  const [demoRating, setDemoRating] = useState(null);

  const allRatings = demoRating
    ? [...seedRatings, demoRating]
    : seedRatings;

  const avg = average(allRatings);

  return (
    <main className="bg-[#f7f6f2] text-ink-950">

      {/* ───────────────────── HERO ───────────────────── */}
      <section className="relative overflow-hidden">
        {/* Decorative background */}
        <div
          aria-hidden="true"
          className="absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-amber-100/50 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-14 lg:gap-20 items-center">

            {/* Hero copy */}
            <div className="max-w-2xl">

              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                Roxiler Ratings
              </div>

              <h1 className="mt-7 text-5xl sm:text-6xl lg:text-[72px] font-semibold leading-[0.98] tracking-[-0.045em]">
                Real ratings.
                <br />
                Better decisions.
              </h1>

              <p className="mt-7 max-w-xl text-lg sm:text-xl leading-relaxed text-ink-500">
                Discover stores, share your experience, and see what
                customers really think before you decide where to shop.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center rounded-xl bg-ink-950 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-ink-900"
                >
                  Get started
                  <span className="ml-2">→</span>
                </Link>

                <Link
                  to="/login"
                  className="inline-flex items-center justify-center rounded-xl border border-ink-300 bg-white px-6 py-3.5 text-sm font-semibold text-ink-900 transition-colors hover:border-ink-400 hover:bg-ink-50"
                >
                  Sign in
                </Link>
              </div>

              {/* Small trust row */}
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-ink-500">
                <div className="flex items-center gap-2">
                  <span className="text-amber-500">★</span>
                  <span>1–5 star ratings</span>
                </div>

                <div className="h-4 w-px bg-ink-300 hidden sm:block" />

                <span>For customers & businesses</span>
              </div>
            </div>

            {/* Rating preview */}
            <div className="relative">
              {/* Background card */}
              <div
                aria-hidden="true"
                className="absolute -inset-5 rounded-[2rem] bg-amber-200/30 rotate-2"
              />

              <div className="relative rounded-[2rem] border border-ink-200 bg-white p-6 sm:p-8 shadow-[0_25px_70px_rgba(15,23,42,0.10)]">

                {/* Card header */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-600">
                      Store rating
                    </p>

                    <p className="mt-1 text-xs text-ink-400">
                      Customer experience
                    </p>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-lg">
                    ★
                  </div>
                </div>

                <div className="mt-8 flex items-start justify-between gap-5">
                  <div>
                    <h2 className="text-2xl font-semibold tracking-tight">
                      Riverside Hardware
                    </h2>

                    <p className="mt-1 text-sm text-ink-500">
                      12 Mill Street
                    </p>

                    <p className="mt-1 text-sm text-ink-400">
                      Pune, Maharashtra
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-4xl font-semibold tracking-tight tabular-nums">
                      {avg.toFixed(1)}
                    </p>

                    <div className="mt-1 flex items-center justify-end gap-1">
                      <span className="text-sm text-amber-500">★★★★★</span>
                    </div>

                    <p className="mt-1 text-xs text-ink-400">
                      {allRatings.length} ratings
                    </p>
                  </div>
                </div>

                <div className="my-7 h-px bg-ink-100" />

                {/* Interactive rating */}
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-ink-900">
                      Your rating
                    </p>

                    {demoRating && (
                      <span className="text-xs font-medium text-amber-600">
                        {demoRating}/5 selected
                      </span>
                    )}
                  </div>

                  <div className="mt-4">
                    <StarRating
                      value={demoRating}
                      onChange={setDemoRating}
                      interactive
                    />
                  </div>

                  <p className="mt-3 text-xs text-ink-400">
                    {demoRating
                      ? 'Choose another star if you want to change it.'
                      : 'Select a star to see how ratings work.'}
                  </p>
                </div>

                {/* Bottom mini stats */}
                <div className="mt-7 grid grid-cols-3 gap-2">
                  <div className="rounded-xl bg-ink-50 p-3">
                    <p className="text-xs text-ink-400">Rating</p>
                    <p className="mt-1 font-semibold">{avg.toFixed(1)}</p>
                  </div>

                  <div className="rounded-xl bg-ink-50 p-3">
                    <p className="text-xs text-ink-400">Reviews</p>
                    <p className="mt-1 font-semibold">{allRatings.length}</p>
                  </div>

                  <div className="rounded-xl bg-ink-50 p-3">
                    <p className="text-xs text-ink-400">Scale</p>
                    <p className="mt-1 font-semibold">1–5</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────── INTRO STRIP ───────────────────── */}
      <section className="border-y border-ink-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid sm:grid-cols-3 gap-8">

            <div>
              <p className="text-3xl font-semibold tracking-tight">1–5</p>
              <p className="mt-1 text-sm text-ink-500">
                Simple rating scale
              </p>
            </div>

            <div>
              <p className="text-3xl font-semibold tracking-tight">
                Real
              </p>
              <p className="mt-1 text-sm text-ink-500">
                Customer experiences
              </p>
            </div>

            <div>
              <p className="text-3xl font-semibold tracking-tight">
                3
              </p>
              <p className="mt-1 text-sm text-ink-500">
                Platform roles
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ───────────────────── ROLES ───────────────────── */}
      <section className="bg-[#f7f6f2]">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">

          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-600">
              One platform
            </p>

            <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-[-0.035em]">
              Built for everyone
              <br className="hidden sm:block" />
              involved in the experience.
            </h2>

            <p className="mt-5 text-lg leading-relaxed text-ink-500">
              Customers, store owners, and administrators each get the
              tools they need while staying connected through ratings.
            </p>
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-5">
            {roles.map((role) => (
              <article
                key={role.title}
                className="group rounded-2xl border border-ink-200 bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(15,23,42,0.08)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wider text-amber-600">
                    {role.number}
                  </span>

                  <span className="text-ink-300 transition-colors group-hover:text-amber-500">
                    →
                  </span>
                </div>

                <h3 className="mt-10 text-2xl font-semibold tracking-tight">
                  {role.title}
                </h3>

                <p className="mt-3 min-h-[72px] text-sm leading-relaxed text-ink-500">
                  {role.description}
                </p>

                <div className="mt-6 h-px bg-ink-100" />

                <ul className="mt-6 space-y-3">
                  {role.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-sm leading-relaxed text-ink-700"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────── HOW IT WORKS ───────────────────── */}
      <section className="bg-ink-950 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">

          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-14 lg:gap-24">

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-500">
                How it works
              </p>

              <h2 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-[-0.035em]">
                Simple from
                <br />
                start to finish.
              </h2>

              <p className="mt-5 text-ink-300 leading-relaxed max-w-md">
                Find a store, share your experience, and let your rating
                become part of its reputation.
              </p>
            </div>

            <div className="divide-y divide-white/10">
              {[
                {
                  number: '01',
                  title: 'Discover',
                  text: 'Search registered stores by name or address.',
                },
                {
                  number: '02',
                  title: 'Rate',
                  text: 'Share your experience with a simple 1–5 star rating.',
                },
                {
                  number: '03',
                  title: 'Improve',
                  text: 'Store owners see their reputation and customer feedback.',
                },
              ].map((step) => (
                <div
                  key={step.number}
                  className="flex gap-6 py-7 first:pt-0 last:pb-0"
                >
                  <span className="text-sm font-semibold text-amber-500">
                    {step.number}
                  </span>

                  <div>
                    <h3 className="text-xl font-semibold">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-ink-300 max-w-lg">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ───────────────────── CTA ───────────────────── */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
          <div className="rounded-[2rem] bg-[#f7f6f2] border border-ink-200 px-6 py-16 sm:px-12 text-center">

            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-600">
              Get started
            </p>

            <h2 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-[-0.04em]">
              Your next rating
              <br className="sm:hidden" /> starts here.
            </h2>

            <p className="mt-4 max-w-lg mx-auto text-ink-500">
              Create your account and start discovering stores today.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/signup"
                className="inline-flex items-center justify-center rounded-xl bg-ink-950 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-ink-900"
              >
                Create your account
                <span className="ml-2">→</span>
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-xl border border-ink-300 bg-white px-6 py-3.5 text-sm font-semibold text-ink-900 hover:bg-ink-50 transition-colors"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────── FOOTER ───────────────────── */}
      <footer className="border-t border-ink-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-ink-500">
          <span className="font-medium text-ink-900">
            Roxiler Ratings
          </span>

          <span>
            Real ratings. Better decisions.
          </span>
        </div>
      </footer>

    </main>
  );
}