import { Link } from 'react-router-dom';
import { MapPin, Star, ArrowRight } from 'lucide-react';
import MediaFrame from './MediaFrame';
import { formatCurrency } from '../utils/formatters';

export default function GroundCard({ ground }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#DCE3DA] bg-white transition-all duration-200 hover:border-[#16A36A]/50 hover:shadow-md">
      <Link to={`/grounds/${ground.id}`} className="block overflow-hidden">
        <MediaFrame
          src={ground.images?.[0]}
          alt={ground.name}
          fallbackTitle={ground.name}
          aspectClass="aspect-[16/10]"
          imgClassName="group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-[#55635A]">
          <span className="truncate">
            {ground.sport} <span aria-hidden="true">·</span> {ground.city}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#123D2A] tabular-nums shrink-0">
            <Star className="h-3.5 w-3.5 fill-[#FF8A36] text-[#FF8A36]" />
            {ground.rating.toFixed(1)}
            {ground.reviewCount > 0 && (
              <span className="font-normal text-[#55635A]">({ground.reviewCount})</span>
            )}
          </span>
        </div>

        <Link to={`/grounds/${ground.id}`} className="mt-1.5 block">
          <h3 className="font-display text-lg font-bold leading-snug text-[#123D2A] transition-colors group-hover:text-[#16A36A] line-clamp-1">
            {ground.name}
          </h3>
        </Link>

        <p className="mt-1 mb-3 flex items-center gap-1.5 text-xs text-[#55635A]">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#16A36A]" />
          <span className="truncate">{ground.address}</span>
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-[#EFF3ED] pt-3">
          <div className="tabular-nums">
            <span className="font-display text-base font-bold text-[#123D2A]">
              {formatCurrency(ground.pricePerHour)}
            </span>
            <span className="text-xs text-[#55635A]"> / hr</span>
          </div>
          <Link
            to={`/grounds/${ground.id}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#16A36A] transition-colors hover:text-[#123D2A] whitespace-nowrap shrink-0"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
