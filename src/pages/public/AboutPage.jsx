import { Link } from 'react-router-dom';
import { ShieldCheck, CalendarCheck, Users, Trophy } from 'lucide-react';
import MediaFrame from '../../components/MediaFrame';
import { MEDIA_ASSETS } from '../../utils/constants';

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Verified venues and honest listings',
    body: 'Every turf, court, and cricket net goes through owner approval so lighting, flooring, and pricing match what players see online.',
  },
  {
    icon: CalendarCheck,
    title: 'Clear hourly slot booking',
    body: 'Check date-by-date schedules, avoid phone-tag double bookings, and keep upcoming matches organized inside your player dashboard.',
  },
  {
    icon: Users,
    title: 'Team roster coordination',
    body: 'Build permanent squads, manage join requests, and keep captains and regulars connected before every match night.',
  },
  {
    icon: Trophy,
    title: 'Local tournament pipelines',
    body: 'Venue operators and admins publish knockout tournaments with structured entry deadlines, schedules, and score tracking.',
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid items-stretch gap-6 lg:grid-cols-2">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold text-[#16A36A]">About PlayArena</p>
          <h1 className="mt-2 font-display text-4xl font-bold leading-tight text-[#123D2A]">
            Built for players who play every week and owners who run serious venues.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#55635A]">
            PlayArena replaces scattered spreadsheets, unverified phone bookings, and last-minute cancellations with one dedicated platform connecting players, team captains, and sports facility owners.
          </p>
          <div className="mt-8 grid gap-6 border-t border-[#DCE3DA] pt-6 sm:grid-cols-2">
            <div>
              <h2 className="font-display text-lg font-bold text-[#123D2A]">Our Mission</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#55635A]">
                Make discovering and reserving quality local sports grounds as straightforward as inviting friends for a game.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#123D2A]">Our Vision</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#55635A]">
                Power active neighborhood sports ecosystems where every court stays utilized and every squad has a competitive calendar.
              </p>
            </div>
          </div>
        </div>

        <MediaFrame
          src={MEDIA_ASSETS.cricket}
          alt="PlayArena cricket oval and practice nets"
          fallbackTitle="PlayArena Venues"
          aspectClass="aspect-[4/3] lg:h-full"
          className="rounded-2xl border border-[#DCE3DA]"
        />
      </div>

      <section className="mt-10 border-t border-[#DCE3DA] pt-10">
        <h2 className="font-display text-2xl font-bold text-[#123D2A] sm:text-3xl">Why Choose PlayArena</h2>
        <div className="mt-5 grid gap-4 sm:gap-5 md:grid-cols-2">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#DCE3DA] bg-white p-5"
              >
                <Icon className="h-6 w-6 text-[#16A36A]" />
                <h3 className="mt-3 font-display text-xl font-bold text-[#123D2A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#55635A]">{item.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#EFF3ED] p-8">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#123D2A]">Ready to hit the pitch?</h3>
          <p className="mt-1 text-sm text-[#55635A]">Browse verified turfs, indoor halls, and weekend cups.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/grounds"
            className="rounded-lg bg-[#123D2A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#16A36A]"
          >
            Explore Grounds
          </Link>
          <Link
            to="/contact"
            className="rounded-lg border border-[#DCE3DA] bg-white px-5 py-2.5 text-sm font-semibold text-[#123D2A] hover:bg-[#F8FAF7]"
          >
            Contact Team
          </Link>
        </div>
      </div>
    </div>
  );
}
