import { useMemo, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Star, Clock, CheckCircle2 } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import MediaFrame from '../../components/MediaFrame';
import Modal from '../../components/Modal';
import { TIME_SLOTS } from '../../utils/constants';
import { formatCurrency, formatDate, getNextDays } from '../../utils/formatters';

export default function GroundDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const { grounds, bookings, reviews, blockedSlots, createBooking, addReview } = useAppData();

  const ground = grounds.find((g) => g.id === id);
  const nextDays = useMemo(() => getNextDays(7), []);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedDate, setSelectedDate] = useState(nextDays[0].iso);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  if (!ground) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-[#123D2A]">Ground not found</h1>
        <p className="mt-2 text-sm text-[#55635A]">The venue you requested is unavailable.</p>
        <Link
          to="/grounds"
          className="mt-6 inline-block rounded-lg bg-[#123D2A] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to Explore Grounds
        </Link>
      </div>
    );
  }

  const groundReviews = reviews.filter((r) => r.groundId === ground.id);
  const bookedByDate = new Set([
    ...(ground.bookedSlotsByDate?.default || []),
    ...(blockedSlots[`${ground.id}::${selectedDate}`] || []),
    ...bookings
      .filter(
        (b) =>
          b.groundId === ground.id &&
          b.date === selectedDate &&
          b.status !== 'CANCELLED' &&
          b.status !== 'REJECTED'
      )
      .map((b) => b.timeSlot),
  ]);

  const handleConfirmBooking = () => {
    if (!selectedSlot) {
      showToast('Select an available time slot first.', 'error');
      return;
    }
    const created = createBooking({
      ground,
      date: selectedDate,
      timeSlot: selectedSlot,
      player: user,
      notes,
    });
    setConfirmedBooking(created);
    setConfirmOpen(true);
    setSelectedSlot('');
    setNotes('');
    showToast('Booking request added in frontend preview mode.');
  };

  const handleSubmitReview = (event) => {
    event.preventDefault();
    if (!reviewText.trim()) {
      showToast('Please write a short comment before posting.', 'error');
      return;
    }
    addReview({
      groundId: ground.id,
      groundName: ground.name,
      author: user?.name || 'Guest Player',
      role: user ? `${user.role === 'PLAYER' ? 'Player' : user.role}` : 'Verified Visitor',
      rating: reviewRating,
      comment: reviewText.trim(),
    });
    setReviewText('');
    showToast('Review added to preview list.');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/grounds"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#55635A] hover:text-[#123D2A]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Explore Grounds
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_380px]">
        {/* Left Details Column */}
        <div>
          <MediaFrame
            src={ground.images?.[activeImage] || ground.images?.[0]}
            alt={ground.name}
            fallbackTitle={ground.name}
            aspectClass="aspect-[16/9]"
            className="rounded-2xl border border-[#DCE3DA]"
          />

          {ground.images?.length > 1 && (
            <div className="mt-3 flex gap-3">
              {ground.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`w-28 overflow-hidden rounded-lg border-2 transition-colors ${
                    activeImage === idx ? 'border-[#16A36A]' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <MediaFrame src={img} alt={`${ground.name} view ${idx + 1}`} aspectClass="aspect-[16/10]" />
                </button>
              ))}
            </div>
          )}

          <div className="mt-8 border-b border-[#DCE3DA] pb-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#55635A]">
              <span>{ground.sport}</span>
              <span aria-hidden="true">·</span>
              <span>{ground.size}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#123D2A] tabular-nums">
                <Star className="h-4 w-4 fill-[#FF8A36] text-[#FF8A36]" />
                {ground.rating.toFixed(1)} ({ground.reviewCount + Math.max(0, groundReviews.length - 1)} reviews)
              </span>
            </div>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#123D2A] sm:text-4xl">
              {ground.name}
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-[#55635A]">
              <MapPin className="h-4 w-4 shrink-0 text-[#16A36A]" />
              {ground.address}, {ground.city}, {ground.state} - {ground.pincode}
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-[#55635A] tabular-nums">
              <Clock className="h-4 w-4 shrink-0 text-[#16A36A]" />
              Open daily {ground.openingTime} – {ground.closingTime} · Surface: {ground.surface}
            </p>
          </div>

          <div className="mt-6">
            <h2 className="font-display text-xl font-bold text-[#123D2A]">About this ground</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#55635A]">{ground.description}</p>
          </div>

          <div className="mt-8">
            <h2 className="font-display text-xl font-bold text-[#123D2A]">Facilities</h2>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {ground.facilities.map((facility) => (
                <div
                  key={facility}
                  className="flex items-center gap-2 rounded-lg border border-[#DCE3DA] bg-white px-3.5 py-2.5 text-sm text-[#202923]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A36A]" />
                  <span>{facility}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="mt-10 border-t border-[#DCE3DA] pt-8">
            <h2 className="font-display text-xl font-bold text-[#123D2A]">
              Player Reviews ({groundReviews.length})
            </h2>

            <div className="mt-5 space-y-4">
              {groundReviews.length === 0 ? (
                <p className="text-sm text-[#55635A]">No reviews posted yet. Share your match experience below.</p>
              ) : (
                groundReviews.map((review) => (
                  <div key={review.id} className="rounded-xl border border-[#DCE3DA] bg-white p-5">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#123D2A]">{review.author}</p>
                        <p className="text-xs text-[#55635A]">
                          {review.role} · {formatDate(review.date)}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#123D2A] tabular-nums">
                        <Star className="h-4 w-4 fill-[#FF8A36] text-[#FF8A36]" />
                        {review.rating}.0
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#202923]">{review.comment}</p>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={handleSubmitReview}
              className="mt-6 rounded-xl border border-[#DCE3DA] bg-[#EFF3ED]/50 p-5"
            >
              <h3 className="font-display text-base font-bold text-[#123D2A]">Write a Review</h3>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-xs font-medium text-[#55635A]">Rating:</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReviewRating(star)}
                    className="p-0.5"
                    aria-label={`Rate ${star} stars`}
                  >
                    <Star
                      className={`h-5 w-5 ${
                        star <= reviewRating ? 'fill-[#FF8A36] text-[#FF8A36]' : 'text-[#9CA3AF]'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <textarea
                rows={3}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Share notes about lighting, turf quality, or parking..."
                className="mt-3 w-full rounded-lg border border-[#DCE3DA] bg-white p-3 text-sm focus:border-[#16A36A] focus:outline-none"
              />
              <button
                type="submit"
                className="mt-3 rounded-lg bg-[#123D2A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#16A36A]"
              >
                Post Review
              </button>
            </form>
          </div>
        </div>

        {/* Right Interactive Booking Panel */}
        <aside className="h-fit lg:sticky lg:top-24">
          <div className="rounded-2xl border border-[#DCE3DA] bg-white p-6 shadow-sm">
            <div className="flex items-baseline justify-between border-b border-[#EFF3ED] pb-4">
              <div className="tabular-nums">
                <span className="font-display text-3xl font-bold text-[#123D2A]">
                  {formatCurrency(ground.pricePerHour)}
                </span>
                <span className="text-sm text-[#55635A]"> / hour</span>
              </div>
              <span className="text-xs font-medium text-[#16A36A]">Preview booking</span>
            </div>

            <div className="mt-5">
              <p className="text-xs font-semibold text-[#202923]">1. Select Date</p>
              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {nextDays.slice(0, 4).map((day) => {
                  const active = selectedDate === day.iso;
                  return (
                    <button
                      key={day.iso}
                      type="button"
                      onClick={() => {
                        setSelectedDate(day.iso);
                        setSelectedSlot('');
                      }}
                      className={`rounded-lg border px-2 py-2 text-center transition-colors ${
                        active
                          ? 'border-[#123D2A] bg-[#123D2A] text-white'
                          : 'border-[#DCE3DA] bg-[#F8FAF7] text-[#202923] hover:border-[#16A36A]'
                      }`}
                    >
                      <span className={`block text-[11px] ${active ? 'text-white/80' : 'text-[#55635A]'}`}>
                        {day.dayName}
                      </span>
                      <span className="block font-display text-sm font-bold tabular-nums">
                        {day.dayNum} {day.month}
                      </span>
                    </button>
                  );
                })}
              </div>
              <input
                type="date"
                value={selectedDate}
                min={nextDays[0].iso}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  setSelectedSlot('');
                }}
                aria-label="Pick booking date"
                className="mt-2.5 w-full rounded-lg border border-[#DCE3DA] bg-[#F8FAF7] px-3 py-2 text-sm focus:border-[#16A36A] focus:outline-none"
              />
            </div>

            <div className="mt-5">
              <p className="text-xs font-semibold text-[#202923]">2. Available Time Slots</p>
              <div className="mt-2.5 grid grid-cols-1 gap-2 max-h-56 overflow-y-auto pr-1">
                {TIME_SLOTS.map((slot) => {
                  const isBooked = bookedByDate.has(slot);
                  const isSelected = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isBooked}
                      onClick={() => setSelectedSlot(slot)}
                      className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm font-medium tabular-nums transition-colors ${
                        isBooked
                          ? 'cursor-not-allowed border-[#EFF3ED] bg-[#F8FAF7] text-[#9CA3AF] line-through'
                          : isSelected
                            ? 'border-[#16A36A] bg-[#16A36A] text-white'
                            : 'border-[#DCE3DA] bg-white text-[#202923] hover:border-[#16A36A]'
                      }`}
                    >
                      <span>{slot}</span>
                      <span className="text-xs">
                        {isBooked ? 'Booked' : isSelected ? 'Selected' : 'Open'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <label className="text-xs font-semibold text-[#202923]">Optional Match Note</label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Need bibs or extra shuttle tube"
                className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm focus:border-[#16A36A] focus:outline-none"
              />
            </div>

            <div className="mt-5 space-y-2 border-t border-[#EFF3ED] pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[#55635A]">Venue</span>
                <span className="font-medium text-[#202923] truncate max-w-[200px]">{ground.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#55635A]">Date</span>
                <span className="font-medium text-[#202923] tabular-nums">{formatDate(selectedDate)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#55635A]">Slot</span>
                <span className="font-medium text-[#202923] tabular-nums">{selectedSlot || 'Not selected'}</span>
              </div>
              <div className="flex justify-between border-t border-[#EFF3ED] pt-2 text-base font-bold text-[#123D2A] tabular-nums">
                <span>Total Amount</span>
                <span>{formatCurrency(ground.pricePerHour)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleConfirmBooking}
              className="mt-5 w-full rounded-lg bg-[#FF8A36] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#EB7623]"
            >
              Confirm Booking
            </button>
            <p className="mt-3 text-center text-[11px] leading-snug text-[#55635A]">
              Frontend preview only: bookings are not yet saved to a backend database.
            </p>
          </div>
        </aside>
      </div>

      <Modal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Booking Request Recorded (Preview)"
        subtitle="Backend API integration will persist this booking once connected."
      >
        {confirmedBooking && (
          <div className="space-y-4">
            <div className="rounded-lg bg-[#EFF3ED] p-4 text-sm space-y-2 tabular-nums">
              <div className="flex justify-between">
                <span className="text-[#55635A]">Reference</span>
                <span className="font-mono font-semibold text-[#123D2A]">{confirmedBooking.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#55635A]">Ground</span>
                <span className="font-semibold text-[#202923]">{confirmedBooking.groundName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#55635A]">Date</span>
                <span>{formatDate(confirmedBooking.date)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#55635A]">Time</span>
                <span>{confirmedBooking.timeSlot}</span>
              </div>
              <div className="flex justify-between font-bold text-[#123D2A]">
                <span>Amount</span>
                <span>{formatCurrency(confirmedBooking.amount)}</span>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="rounded-lg border border-[#DCE3DA] px-4 py-2 text-sm font-semibold text-[#123D2A]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmOpen(false);
                  navigate(user?.role === 'PLAYER' ? '/player/bookings' : '/login');
                }}
                className="rounded-lg bg-[#123D2A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#16A36A]"
              >
                {user?.role === 'PLAYER' ? 'View My Bookings' : 'Sign In to Track'}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
