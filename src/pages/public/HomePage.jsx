import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, Search, CalendarDays, Users } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import GroundCard from '../../components/GroundCard';
import MediaFrame from '../../components/MediaFrame';
import { CITIES, MEDIA_ASSETS, SPORTS_CATEGORIES } from '../../utils/constants';
import { formatCurrency, formatDate } from '../../utils/formatters';

const SPORT_CARDS = [
  { name: 'Football', image: MEDIA_ASSETS.heroFootball, caption: '5v5 & 7v7 floodlit turfs' },
  { name: 'Cricket', image: MEDIA_ASSETS.cricket, caption: 'Full ovals & practice nets' },
  { name: 'Badminton', image: MEDIA_ASSETS.badminton, caption: 'Air-conditioned synthetic courts' },
  { name: 'Basketball', image: MEDIA_ASSETS.basketball, caption: 'Cushioned full & half courts' },
  { name: 'Tennis', image: MEDIA_ASSETS.tennis, caption: 'Acrylic hardcourt complexes' },
  { name: 'Box Cricket', image: MEDIA_ASSETS.tournament, caption: 'Enclosed night match cages' },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Discover a verified venue',
    body: 'Filter arenas by sport, city, hourly rate, rating, and lighting or changing-room facilities.',
  },
  {
    step: '02',
    title: 'Lock in your date and slot',
    body: 'Check real-time hourly availability, review transparent pricing, and submit your booking request.',
  },
  {
    step: '03',
    title: 'Rally your team and play',
    body: 'Create a squad roster, invite teammates, and register directly for weekend knockout cups.',
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const { grounds, tournaments, reviews } = useAppData();
  const [location, setLocation] = useState('');
  const [sport, setSport] = useState('');

  const featuredGrounds = grounds
    .filter((g) => g.approvalStatus === 'APPROVED' && g.isActive)
    .slice(0, 6);

  const upcomingTournaments = tournaments.slice(0, 3);
  const featuredTestimonials = reviews.slice(0, 3);

  const handleSearch = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (location.trim()) params.set('location', location.trim());
    if (sport) params.set('sport', sport);
    navigate(`/grounds${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#123D2A]">
        <img
          src={MEDIA_ASSETS.heroFootball}
          alt="Floodlit PlayArena football turf at dusk"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#123D2A] via-[#123D2A]/70 to-[#123D2A]/45" />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#FF8A36]">
              Book Your Ground. Build Your Team. Play Your Game.
            </p>
            <h1 className="mt-2.5 font-display text-[clamp(2.2rem,4.6vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white">
              Find Your Game. Book Your Ground.
            </h1>
            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              Reserve floodlit football turfs, indoor badminton halls, cricket ovals, and court arenas across India with clear hourly pricing and instant slot schedules.
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="mt-7 grid max-w-4xl gap-2.5 rounded-xl border border-white/15 bg-white p-2.5 shadow-2xl sm:grid-cols-[1fr_210px_auto]"
          >
            <label className="relative flex items-center">
              <MapPin className="pointer-events-none absolute left-3 h-4 w-4 text-[#55635A]" />
              <input
                type="text"
                list="home-city-list"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City or area (e.g. Chennai)"
                className="h-11 w-full rounded-lg border border-[#DCE3DA] bg-[#F8FAF7] pr-3 pl-9 text-sm text-[#202923] placeholder:text-[#55635A]/80 focus:border-[#16A36A] focus:bg-white focus:outline-none"
              />
              <datalist id="home-city-list">
                {CITIES.map((city) => (
                  <option key={city} value={city} />
                ))}
              </datalist>
            </label>

            <select
              value={sport}
              onChange={(e) => setSport(e.target.value)}
              aria-label="Select sport category"
              className="h-11 w-full rounded-lg border border-[#DCE3DA] bg-[#F8FAF7] px-3 text-sm text-[#202923] focus:border-[#16A36A] focus:bg-white focus:outline-none"
            >
              <option value="">All Sports</option>
              {SPORTS_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#FF8A36] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#EB7623] whitespace-nowrap shrink-0"
            >
              <Search className="h-4 w-4" />
              Search Grounds
            </button>
          </form>

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-white/80 tabular-nums sm:text-sm">
            <span>240+ verified courts &amp; turfs</span>
            <span>6 major metro cities</span>
            <span>7 competitive sport categories</span>
          </div>
        </div>
      </section>

      {/* Popular Sports */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#123D2A] sm:text-3xl">Popular Sports</h2>
            <p className="mt-1 text-sm text-[#55635A]">
              Jump straight to venues built for your match format.
            </p>
          </div>
          <Link
            to="/sports"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16A36A] hover:text-[#123D2A]"
          >
            All categories
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SPORT_CARDS.map((item) => (
            <Link
              key={item.name}
              to={`/grounds?sport=${encodeURIComponent(item.name)}`}
              className="group relative overflow-hidden rounded-xl border border-[#DCE3DA] bg-[#123D2A]"
            >
              <MediaFrame
                src={item.image}
                alt={`${item.name} venues`}
                fallbackTitle={item.name}
                aspectClass="aspect-[16/10]"
                imgClassName="opacity-85 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#123D2A]/90 via-[#123D2A]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
                <div>
                  <h3 className="font-display text-xl font-bold">{item.name}</h3>
                  <p className="text-xs text-white/80">{item.caption}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-[#FF8A36] transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Grounds */}
      <section className="border-y border-[#DCE3DA] bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#123D2A] sm:text-3xl">Featured Grounds</h2>
              <p className="mt-1 text-sm text-[#55635A]">
                Top-rated pitches and indoor courts ready for booking this week.
              </p>
            </div>
            <Link
              to="/grounds"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16A36A] hover:text-[#123D2A]"
            >
              Explore all grounds
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-5 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredGrounds.map((ground) => (
              <GroundCard key={ground.id} ground={ground} />
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Tournaments */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#123D2A] sm:text-3xl">Upcoming Tournaments</h2>
            <p className="mt-1 text-sm text-[#55635A]">
              Enter your squad in verified weekend knockout and league cups.
            </p>
          </div>
          <Link
            to="/tournaments"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16A36A] hover:text-[#123D2A]"
          >
            View all tournaments
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-5 grid items-stretch gap-4 sm:gap-5 lg:grid-cols-12">
          {upcomingTournaments[0] && (
            <div className="flex flex-col overflow-hidden rounded-xl border border-[#DCE3DA] bg-white lg:col-span-7">
              <MediaFrame
                src={upcomingTournaments[0].image}
                alt={upcomingTournaments[0].name}
                fallbackTitle={upcomingTournaments[0].name}
                aspectClass="aspect-[16/9]"
              />
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs text-[#55635A]">
                  {upcomingTournaments[0].sport} · {upcomingTournaments[0].city} · {formatDate(upcomingTournaments[0].date)}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#123D2A] sm:text-2xl">
                  {upcomingTournaments[0].name}
                </h3>
                <p className="mt-1.5 mb-4 text-sm leading-relaxed text-[#55635A]">
                  {upcomingTournaments[0].description}
                </p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#EFF3ED] pt-4">
                  <div className="text-sm tabular-nums text-[#202923]">
                    <span className="font-semibold text-[#123D2A]">
                      {formatCurrency(upcomingTournaments[0].prizePool)}
                    </span>{' '}
                    prize pool · {upcomingTournaments[0].registeredTeams}/{upcomingTournaments[0].maxTeams} teams
                  </div>
                  <Link
                    to="/tournaments"
                    className="rounded-lg bg-[#123D2A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#16A36A]"
                  >
                    Register Team
                  </Link>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col divide-y divide-[#DCE3DA] rounded-xl border border-[#DCE3DA] bg-white lg:col-span-5">
            {upcomingTournaments.slice(1).map((item) => (
              <div key={item.id} className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs text-[#55635A]">
                    {item.sport} · {item.city}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#123D2A]">
                    {item.name}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#55635A] tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5 text-[#16A36A]" />
                      {formatDate(item.date)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#16A36A]" />
                      {item.registeredTeams}/{item.maxTeams} teams
                    </span>
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <span className="font-display text-base font-bold text-[#123D2A] tabular-nums">
                    Entry {formatCurrency(item.entryFee)}
                  </span>
                  <Link
                    to="/tournaments"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#16A36A] hover:text-[#123D2A]"
                  >
                    Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y border-[#DCE3DA] bg-[#EFF3ED]/60 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#123D2A] sm:text-3xl">How It Works</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.step} className="border-t border-[#123D2A]/20 pt-4">
                <span className="font-mono text-xs font-semibold text-[#FF8A36] tabular-nums">
                  {item.step}.
                </span>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#123D2A]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#55635A]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-[#123D2A] sm:text-3xl">Trusted by Regular Squads</h2>
        <div className="mt-5 grid gap-4 sm:gap-5 md:grid-cols-3">
          {featuredTestimonials.map((review) => (
            <figure
              key={review.id}
              className="flex h-full flex-col rounded-xl border border-[#DCE3DA] bg-white p-5"
            >
              <blockquote className="flex-1 text-sm leading-relaxed text-[#202923]">
                "{review.comment}"
              </blockquote>
              <figcaption className="mt-4 border-t border-[#EFF3ED] pt-3">
                <p className="text-sm font-semibold text-[#123D2A]">{review.author}</p>
                <p className="text-xs text-[#55635A]">
                  {review.role} · {review.groundName}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#123D2A] p-6 text-white sm:p-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold">
              Manage a turf or indoor sports complex?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
              List your ground on PlayArena to handle hourly availability, approve booking requests, and track revenue from one dashboard.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/register"
              className="rounded-lg bg-[#FF8A36] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#EB7623] whitespace-nowrap"
            >
              List Your Ground
            </Link>
            <Link
              to="/grounds"
              className="rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap"
            >
              Book a Slot
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
