import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { Upload } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import StatBlock from '../../components/StatBlock';
import StatusText from '../../components/StatusText';
import MediaFrame from '../../components/MediaFrame';
import { REVENUE_SERIES } from '../../data/mockData';
import { FACILITIES, SPORTS_CATEGORIES, TIME_SLOTS } from '../../utils/constants';
import { formatCurrency, formatDate, getTodayISO } from '../../utils/formatters';

export function OwnerOverview() {
  const { user } = useAuth();
  const { grounds, bookings } = useAppData();

  const myGrounds = grounds.filter((g) => g.ownerId === user?.id);
  const myBookings = bookings.filter((b) => b.ownerId === user?.id);
  const pending = myBookings.filter((b) => b.status === 'PENDING');
  const confirmed = myBookings.filter((b) => b.status === 'CONFIRMED' || b.status === 'COMPLETED');
  const revenue = confirmed.reduce((sum, b) => sum + b.amount, 0) + 128000;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#123D2A] sm:text-3xl">Ground Owner Overview</h1>
        <p className="mt-1 text-sm text-[#55635A]">Monitor listings, incoming slot requests, and monthly income.</p>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
        <StatBlock label="Total Grounds" value={myGrounds.length} />
        <StatBlock label="Total Bookings" value={myBookings.length} />
        <StatBlock label="Pending Requests" value={pending.length} />
        <StatBlock label="Confirmed Bookings" value={confirmed.length} accent />
        <StatBlock label="Revenue" value={formatCurrency(revenue)} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-[#DCE3DA] bg-white p-5">
          <h2 className="font-display text-lg font-bold text-[#123D2A]">Monthly Revenue Trend</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_SERIES}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EFF3ED" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#55635A' }} />
                <YAxis tick={{ fontSize: 12, fill: '#55635A' }} tickFormatter={(v) => `₹${v / 1000}k`} />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Area type="monotone" dataKey="revenue" stroke="#16A36A" strokeWidth={2} fill="#16A36A" fillOpacity={0.14} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-[#DCE3DA] bg-white p-6">
          <h2 className="font-display text-lg font-bold text-[#123D2A]">Monthly Bookings Volume</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REVENUE_SERIES}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EFF3ED" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#55635A' }} />
                <YAxis tick={{ fontSize: 12, fill: '#55635A' }} />
                <Tooltip />
                <Bar dataKey="bookings" fill="#123D2A" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OwnerGrounds() {
  const { user } = useAuth();
  const { grounds, toggleGroundActive } = useAppData();
  const { showToast } = useToast();

  const myGrounds = grounds.filter((g) => g.ownerId === user?.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#123D2A]">My Grounds</h1>
          <p className="mt-1 text-sm text-[#55635A]">Manage pricing, visibility, and verification status.</p>
        </div>
        <Link
          to="/owner/add-ground"
          className="rounded-lg bg-[#123D2A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#16A36A]"
        >
          Add Ground
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {myGrounds.map((ground) => (
          <div key={ground.id} className="overflow-hidden rounded-xl border border-[#DCE3DA] bg-white">
            <MediaFrame src={ground.images?.[0]} alt={ground.name} aspectClass="aspect-[16/9]" />
            <div className="p-5">
              <div className="flex items-center justify-between text-xs text-[#55635A]">
                <span>{ground.sport} · {ground.city}</span>
                <StatusText status={ground.approvalStatus} />
              </div>
              <h2 className="mt-2 font-display text-xl font-bold text-[#123D2A]">{ground.name}</h2>
              <p className="mt-1 font-mono text-sm font-semibold text-[#123D2A] tabular-nums">
                {formatCurrency(ground.pricePerHour)} / hour
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFF3ED] pt-4">
                <StatusText status={ground.isActive ? 'ACTIVE' : 'INACTIVE'} />
                <div className="flex gap-2">
                  <Link
                    to={`/grounds/${ground.id}`}
                    className="rounded-lg border border-[#DCE3DA] px-3 py-1.5 text-xs font-semibold text-[#123D2A]"
                  >
                    View Details
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      toggleGroundActive(ground.id);
                      showToast(`${ground.name} marked ${ground.isActive ? 'inactive' : 'active'}.`);
                    }}
                    className="rounded-lg bg-[#EFF3ED] px-3 py-1.5 text-xs font-semibold text-[#123D2A] hover:bg-[#16A36A] hover:text-white"
                  >
                    {ground.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function OwnerAddGround() {
  const { user } = useAuth();
  const { addGround } = useAppData();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: '',
    description: '',
    sport: 'Football',
    address: '',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '',
    pricePerHour: '1500',
    openingTime: '06:00',
    closingTime: '22:00',
    facilities: ['Floodlights', 'Parking'],
    images: [],
  });
  const [previewUrl, setPreviewUrl] = useState('');

  const toggleFacility = (facility) => {
    setForm((prev) => ({
      ...prev,
      facilities: prev.facilities.includes(facility)
        ? prev.facilities.filter((f) => f !== facility)
        : [...prev.facilities, facility],
    }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setForm((prev) => ({ ...prev, images: [url] }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.address.trim() || !form.pincode.trim()) {
      showToast('Complete required venue fields.', 'error');
      return;
    }
    addGround(form, user);
    showToast('Ground submitted for admin approval (preview mode).');
    setForm({
      name: '',
      description: '',
      sport: 'Football',
      address: '',
      city: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '',
      pricePerHour: '1500',
      openingTime: '06:00',
      closingTime: '22:00',
      facilities: ['Floodlights', 'Parking'],
      images: [],
    });
    setPreviewUrl('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#123D2A]">Add Ground</h1>
        <p className="mt-1 text-sm text-[#55635A]">New listings enter the admin approval queue before going live.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 rounded-xl border border-[#DCE3DA] bg-white p-6 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-[#202923]">Ground Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#202923]">Sport Category</label>
            <select
              value={form.sport}
              onChange={(e) => setForm({ ...form, sport: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            >
              {SPORTS_CATEGORIES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-[#202923]">Description</label>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold text-[#202923]">Address</label>
            <input
              type="text"
              required
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#202923]">City</label>
            <input
              type="text"
              required
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#202923]">Pincode</label>
            <input
              type="text"
              required
              value={form.pincode}
              onChange={(e) => setForm({ ...form, pincode: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-4">
          <div>
            <label className="text-xs font-semibold text-[#202923]">State</label>
            <input
              type="text"
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#202923]">Hourly Price (INR)</label>
            <input
              type="number"
              min="200"
              value={form.pricePerHour}
              onChange={(e) => setForm({ ...form, pricePerHour: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#202923]">Opening Time</label>
            <input
              type="time"
              value={form.openingTime}
              onChange={(e) => setForm({ ...form, openingTime: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#202923]">Closing Time</label>
            <input
              type="time"
              value={form.closingTime}
              onChange={(e) => setForm({ ...form, closingTime: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-[#202923]">Facilities</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {FACILITIES.map((facility) => {
              const active = form.facilities.includes(facility);
              return (
                <button
                  key={facility}
                  type="button"
                  onClick={() => toggleFacility(facility)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#123D2A] bg-[#123D2A] text-white'
                      : 'border-[#DCE3DA] bg-[#F8FAF7] text-[#55635A]'
                  }`}
                >
                  {facility}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-[#202923]">Ground Photo Preview</p>
          <label className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#16A36A] bg-[#F8FAF7] px-4 py-6 text-sm text-[#123D2A] hover:bg-[#EFF3ED]">
            <Upload className="h-4 w-4 text-[#16A36A]" />
            <span>Choose venue photograph</span>
            <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
          </label>
          {previewUrl && (
            <img
              src={previewUrl}
              alt="Ground preview"
              className="mt-3 h-48 w-full max-w-md rounded-xl border border-[#DCE3DA] object-cover"
            />
          )}
        </div>

        <button
          type="submit"
          className="rounded-lg bg-[#FF8A36] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#EB7623]"
        >
          Submit Ground for Approval
        </button>
      </form>
    </div>
  );
}

export function OwnerAvailability() {
  const { user } = useAuth();
  const { grounds, blockedSlots, toggleBlockedSlot } = useAppData();
  const { showToast } = useToast();

  const myGrounds = grounds.filter((g) => g.ownerId === user?.id);
  const [groundId, setGroundId] = useState(myGrounds[0]?.id || grounds[0]?.id || '');
  const [date, setDate] = useState(getTodayISO());

  const key = `${groundId}::${date}`;
  const blocked = blockedSlots[key] || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#123D2A]">Availability Management</h1>
        <p className="mt-1 text-sm text-[#55635A]">Block or reopen hourly slots for maintenance and private events.</p>
      </div>

      <div className="rounded-xl border border-[#DCE3DA] bg-white p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-[#202923]">Select Ground</label>
            <select
              value={groundId}
              onChange={(e) => setGroundId(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            >
              {(myGrounds.length ? myGrounds : grounds).map((g) => (
                <option key={g.id} value={g.id}>{g.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-[#202923]">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TIME_SLOTS.map((slot) => {
            const isBlocked = blocked.includes(slot);
            return (
              <button
                key={slot}
                type="button"
                onClick={() => {
                  toggleBlockedSlot(groundId, date, slot);
                  showToast(`${slot} ${isBlocked ? 'reopened' : 'blocked'} for ${formatDate(date)}.`);
                }}
                className={`flex items-center justify-between rounded-lg border px-4 py-3 text-sm font-medium tabular-nums transition-colors ${
                  isBlocked
                    ? 'border-[#DC2626]/30 bg-[#FEF2F2] text-[#991B1B]'
                    : 'border-[#DCE3DA] bg-[#F8FAF7] text-[#123D2A] hover:border-[#16A36A]'
                }`}
              >
                <span>{slot}</span>
                <span className="text-xs font-semibold">{isBlocked ? 'Blocked' : 'Available'}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function OwnerBookings({ mode = 'requests' }) {
  const { user } = useAuth();
  const { bookings, updateBookingStatus } = useAppData();
  const { showToast } = useToast();

  const rows = bookings
    .filter((b) => b.ownerId === user?.id)
    .filter((b) => (mode === 'requests' ? b.status === 'PENDING' : true));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#123D2A]">
          {mode === 'requests' ? 'Booking Requests' : 'Booking History'}
        </h1>
        <p className="mt-1 text-sm text-[#55635A]">
          {mode === 'requests'
            ? 'Approve or reject incoming reservations.'
            : 'Complete log of past and active bookings across your venues.'}
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#DCE3DA] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#EFF3ED] text-xs text-[#55635A]">
              <tr>
                <th className="px-5 py-3 font-medium">Player</th>
                <th className="px-5 py-3 font-medium">Ground</th>
                <th className="px-5 py-3 font-medium">Date &amp; Time</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Amount</th>
                {mode === 'requests' && <th className="px-5 py-3 text-right font-medium">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFF3ED]">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-[#55635A]">
                    No pending booking requests right now.
                  </td>
                </tr>
              ) : (
                rows.map((booking) => (
                  <tr key={booking.id} className="hover:bg-[#F8FAF7]">
                    <td className="px-5 py-3.5 font-medium text-[#202923]">{booking.playerName}</td>
                    <td className="px-5 py-3.5 text-[#123D2A]">{booking.groundName}</td>
                    <td className="px-5 py-3.5 text-[#55635A] tabular-nums">
                      {formatDate(booking.date)} · {booking.timeSlot}
                    </td>
                    <td className="px-5 py-3.5"><StatusText status={booking.status} /></td>
                    <td className="px-5 py-3.5 text-right font-mono font-medium tabular-nums">
                      {formatCurrency(booking.amount)}
                    </td>
                    {mode === 'requests' && (
                      <td className="px-5 py-3.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => {
                            updateBookingStatus(booking.id, 'CONFIRMED');
                            showToast(`Approved booking ${booking.id}.`);
                          }}
                          className="rounded-md bg-[#16A36A] px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            updateBookingStatus(booking.id, 'REJECTED');
                            showToast(`Rejected booking ${booking.id}.`, 'info');
                          }}
                          className="ml-2 rounded-md border border-[#DCE3DA] px-3 py-1.5 text-xs font-semibold text-[#B91C1C]"
                        >
                          Reject
                        </button>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function OwnerRevenue() {
  const { user } = useAuth();
  const { bookings } = useAppData();

  const confirmed = bookings.filter(
    (b) => b.ownerId === user?.id && (b.status === 'CONFIRMED' || b.status === 'COMPLETED')
  );
  const totalRevenue = REVENUE_SERIES.reduce((sum, item) => sum + item.revenue, 0);
  const currentMonth = REVENUE_SERIES[REVENUE_SERIES.length - 1].revenue;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#123D2A]">Revenue</h1>
        <p className="mt-1 text-sm text-[#55635A]">Preview earnings trend and recent confirmed transactions.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatBlock label="6-Month Total Revenue" value={formatCurrency(totalRevenue)} />
        <StatBlock label="December Revenue" value={formatCurrency(currentMonth)} accent />
        <StatBlock label="Confirmed Slots" value={confirmed.length} />
      </div>

      <div className="rounded-xl border border-[#DCE3DA] bg-white p-6">
        <h2 className="font-display text-lg font-bold text-[#123D2A]">Monthly Revenue Chart</h2>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={REVENUE_SERIES}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EFF3ED" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#55635A' }} />
              <YAxis tick={{ fontSize: 12, fill: '#55635A' }} tickFormatter={(v) => `₹${v / 1000}k`} />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Bar dataKey="revenue" fill="#16A36A" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#DCE3DA] bg-white">
        <div className="border-b border-[#EFF3ED] px-5 py-4">
          <h2 className="font-display text-lg font-bold text-[#123D2A]">Recent Transactions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#EFF3ED] text-xs text-[#55635A]">
              <tr>
                <th className="px-5 py-3 font-medium">Reference</th>
                <th className="px-5 py-3 font-medium">Player</th>
                <th className="px-5 py-3 font-medium">Ground</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 text-right font-medium">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFF3ED]">
              {confirmed.map((tx) => (
                <tr key={tx.id}>
                  <td className="px-5 py-3 font-mono text-xs text-[#55635A]">{tx.id}</td>
                  <td className="px-5 py-3">{tx.playerName}</td>
                  <td className="px-5 py-3 text-[#123D2A]">{tx.groundName}</td>
                  <td className="px-5 py-3 tabular-nums">{formatDate(tx.date)}</td>
                  <td className="px-5 py-3 text-right font-mono font-semibold text-[#123D2A] tabular-nums">
                    {formatCurrency(tx.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
