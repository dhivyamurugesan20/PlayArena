import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import GroundCard from '../../components/GroundCard';
import { CITIES, FACILITIES, SPORTS_CATEGORIES } from '../../utils/constants';
import { formatCurrency } from '../../utils/formatters';

const PAGE_SIZE = 6;

export default function ExploreGroundsPage() {
  const { grounds } = useAppData();
  const [searchParams] = useSearchParams();

  const [query, setQuery] = useState('');
  const [sport, setSport] = useState(searchParams.get('sport') || '');
  const [city, setCity] = useState(searchParams.get('location') || '');
  const [maxPrice, setMaxPrice] = useState(3000);
  const [minRating, setMinRating] = useState(0);
  const [selectedFacilities, setSelectedFacilities] = useState([]);
  const [sortBy, setSortBy] = useState('rating-desc');
  const [page, setPage] = useState(1);
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  const toggleFacility = (facility) => {
    setPage(1);
    setSelectedFacilities((prev) =>
      prev.includes(facility) ? prev.filter((f) => f !== facility) : [...prev, facility]
    );
  };

  const resetFilters = () => {
    setQuery('');
    setSport('');
    setCity('');
    setMaxPrice(3000);
    setMinRating(0);
    setSelectedFacilities([]);
    setSortBy('rating-desc');
    setPage(1);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = grounds
      .filter((g) => g.approvalStatus === 'APPROVED' && g.isActive)
      .filter((g) => {
        if (q && !`${g.name} ${g.address} ${g.city} ${g.sport}`.toLowerCase().includes(q)) {
          return false;
        }
        if (sport && g.sport !== sport) return false;
        if (city && !g.city.toLowerCase().includes(city.toLowerCase())) return false;
        if (g.pricePerHour > maxPrice) return false;
        if (g.rating < minRating) return false;
        if (selectedFacilities.length > 0) {
          const hasAll = selectedFacilities.every((f) => g.facilities.includes(f));
          if (!hasAll) return false;
        }
        return true;
      });

    return list.sort((a, b) => {
      if (sortBy === 'price-asc') return a.pricePerHour - b.pricePerHour;
      if (sortBy === 'price-desc') return b.pricePerHour - a.pricePerHour;
      return b.rating - a.rating;
    });
  }, [grounds, query, sport, city, maxPrice, minRating, selectedFacilities, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#123D2A]">Explore Grounds</h1>
          <p className="mt-1 text-sm text-[#55635A] tabular-nums">
            Showing {filtered.length} verified sports venue{filtered.length === 1 ? '' : 's'}.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowFiltersMobile((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg border border-[#DCE3DA] bg-white px-3.5 py-2 text-sm font-medium text-[#123D2A] lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort venues"
            className="rounded-lg border border-[#DCE3DA] bg-white px-3 py-2 text-sm text-[#202923] focus:border-[#16A36A] focus:outline-none"
          >
            <option value="rating-desc">Highest Rated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[260px_1fr]">
        {/* Sidebar Filters */}
        <aside
          className={`${
            showFiltersMobile ? 'block' : 'hidden'
          } h-fit rounded-xl border border-[#DCE3DA] bg-white p-4 lg:block`}
        >
          <div className="flex items-center justify-between border-b border-[#EFF3ED] pb-3">
            <h2 className="font-display text-base font-bold text-[#123D2A]">Filters</h2>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#16A36A] hover:text-[#123D2A]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>

          <div className="mt-4 space-y-5">
            <div>
              <label className="text-xs font-semibold text-[#202923]">Search</label>
              <div className="relative mt-1.5">
                <Search className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-[#55635A]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Ground or area"
                  className="w-full rounded-lg border border-[#DCE3DA] py-2 pr-3 pl-9 text-sm focus:border-[#16A36A] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#202923]">Sport</label>
              <select
                value={sport}
                onChange={(e) => {
                  setSport(e.target.value);
                  setPage(1);
                }}
                className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm focus:border-[#16A36A] focus:outline-none"
              >
                <option value="">All Sports</option>
                {SPORTS_CATEGORIES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#202923]">Location</label>
              <select
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  setPage(1);
                }}
                className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm focus:border-[#16A36A] focus:outline-none"
              >
                <option value="">All Cities</option>
                {CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#202923]">Max Hourly Price</span>
                <span className="font-mono font-medium text-[#123D2A] tabular-nums">
                  {formatCurrency(maxPrice)}
                </span>
              </div>
              <input
                type="range"
                min="500"
                max="3000"
                step="100"
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(Number(e.target.value));
                  setPage(1);
                }}
                className="mt-2 w-full accent-[#16A36A]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[#202923]">Minimum Rating</label>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {[0, 4.5, 4.8].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => {
                      setMinRating(val);
                      setPage(1);
                    }}
                    className={`rounded-lg border px-2 py-1.5 text-xs font-semibold transition-colors tabular-nums ${
                      minRating === val
                        ? 'border-[#123D2A] bg-[#123D2A] text-white'
                        : 'border-[#DCE3DA] bg-[#F8FAF7] text-[#55635A] hover:text-[#123D2A]'
                    }`}
                  >
                    {val === 0 ? 'Any' : `${val}+`}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#202923]">Facilities</p>
              <div className="mt-2 space-y-2">
                {FACILITIES.slice(0, 7).map((facility) => (
                  <label
                    key={facility}
                    className="flex cursor-pointer items-center gap-2 text-sm text-[#55635A]"
                  >
                    <input
                      type="checkbox"
                      checked={selectedFacilities.includes(facility)}
                      onChange={() => toggleFacility(facility)}
                      className="h-4 w-4 rounded border-[#DCE3DA] accent-[#16A36A]"
                    />
                    <span>{facility}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Ground Grid */}
        <div>
          {visible.length === 0 ? (
            <div className="rounded-xl border border-[#DCE3DA] bg-white p-12 text-center">
              <h3 className="font-display text-xl font-bold text-[#123D2A]">No matching grounds</h3>
              <p className="mt-2 text-sm text-[#55635A]">
                Try clearing a facility filter or widening your hourly price range.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-lg bg-[#123D2A] px-5 py-2 text-sm font-semibold text-white hover:bg-[#16A36A]"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
              {visible.map((ground) => (
                <GroundCard key={ground.id} ground={ground} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={`h-9 w-9 rounded-lg border text-sm font-semibold tabular-nums transition-colors ${
                    num === currentPage
                      ? 'border-[#123D2A] bg-[#123D2A] text-white'
                      : 'border-[#DCE3DA] bg-white text-[#55635A] hover:border-[#16A36A]'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
