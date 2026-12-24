import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import MediaFrame from '../../components/MediaFrame';
import { MEDIA_ASSETS, SPORTS_CATEGORIES } from '../../utils/constants';

const SPORT_META = {
  Football: { image: MEDIA_ASSETS.heroFootball, desc: '5-a-side, 7-a-side, and full synthetic turf pitches under LED floodlights.' },
  Cricket: { image: MEDIA_ASSETS.cricket, desc: 'Natural grass ovals and covered practice net lanes for leather or tennis ball play.' },
  Badminton: { image: MEDIA_ASSETS.badminton, desc: 'Sprung indoor wooden and synthetic courts with glare-free high-bay lighting.' },
  Basketball: { image: MEDIA_ASSETS.basketball, desc: 'Shaded and outdoor acrylic courts built for fast-paced 3x3 and 5v5 games.' },
  Tennis: { image: MEDIA_ASSETS.tennis, desc: 'Medium-pace tournament hardcourts with windscreens and evening lighting.' },
  Volleyball: { image: MEDIA_ASSETS.basketball, desc: 'Regulation outdoor sand and matte synthetic courts with adjustable nets.' },
  'Box Cricket': { image: MEDIA_ASSETS.tournament, desc: 'High-netted enclosed astro cages tailored for corporate and night matches.' },
};

export default function SportsCategoriesPage() {
  const { grounds } = useAppData();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold text-[#123D2A]">Sports Categories</h1>
      <p className="mt-1 max-w-2xl text-sm text-[#55635A]">
        Browse dedicated venues across all seven core sports supported on PlayArena.
      </p>

      <div className="mt-6 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SPORTS_CATEGORIES.map((sport) => {
          const count = grounds.filter(
            (g) => g.sport === sport && g.approvalStatus === 'APPROVED' && g.isActive
          ).length;
          const meta = SPORT_META[sport] || SPORT_META.Football;

          return (
            <Link
              key={sport}
              to={`/grounds?sport=${encodeURIComponent(sport)}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#DCE3DA] bg-white transition-all hover:border-[#16A36A] hover:shadow-md"
            >
              <MediaFrame
                src={meta.image}
                alt={sport}
                fallbackTitle={sport}
                aspectClass="aspect-[16/10]"
                imgClassName="group-hover:scale-[1.03]"
              />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-2xl font-bold text-[#123D2A]">{sport}</h2>
                  <span className="text-xs font-semibold text-[#16A36A] tabular-nums">
                    {count} venue{count === 1 ? '' : 's'}
                  </span>
                </div>
                <p className="mt-2 flex-1 text-sm text-[#55635A]">{meta.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#123D2A] group-hover:text-[#16A36A]">
                  Browse {sport} grounds
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
