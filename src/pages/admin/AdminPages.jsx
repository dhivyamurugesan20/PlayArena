import { useState } from 'react';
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
import { Trash2, Plus, Star } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../hooks/useToast';
import StatBlock from '../../components/StatBlock';
import StatusText from '../../components/StatusText';
import MediaFrame from '../../components/MediaFrame';
import Modal from '../../components/Modal';
import { REVENUE_SERIES, SPORT_DEMAND_SERIES } from '../../data/mockData';
import { SPORTS_CATEGORIES } from '../../utils/constants';
import { formatCurrency, formatDate } from '../../utils/formatters';

export function AdminOverview() {
  const { users, grounds, bookings, tournaments, activities } = useAppData();
  const ownersCount = users.filter((u) => u.role === 'OWNER').length;
  const pendingGrounds = grounds.filter((g) => g.approvalStatus === 'PENDING');

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#123D2A] sm:text-3xl">Admin Overview</h1>
        <p className="mt-1 text-sm text-[#55635A]">Platform health, pending approvals, bookings, and growth analytics.</p>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatBlock label="Total Users" value={users.length} />
        <StatBlock label="Ground Owners" value={ownersCount} />
        <StatBlock label="Total Grounds" value={grounds.length} />
        <StatBlock label="Pending Approvals" value={pendingGrounds.length} accent />
        <StatBlock label="Total Bookings" value={bookings.length} />
        <StatBlock label="Tournaments" value={tournaments.length} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-[#DCE3DA] bg-white p-5">
          <h2 className="font-display text-lg font-bold text-[#123D2A]">Platform Revenue</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_SERIES}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EFF3ED" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#55635A' }} />
                <YAxis tick={{ fontSize: 12, fill: '#55635A' }} tickFormatter={(v) => `₹${v / 1000}k`} />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Area type="monotone" dataKey="revenue" stroke="#123D2A" strokeWidth={2} fill="#16A36A" fillOpacity={0.16} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-[#DCE3DA] bg-white p-6">
          <h2 className="font-display text-lg font-bold text-[#123D2A]">Bookings by Sport</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SPORT_DEMAND_SERIES}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EFF3ED" />
                <XAxis dataKey="sport" tick={{ fontSize: 11, fill: '#55635A' }} />
                <YAxis tick={{ fontSize: 12, fill: '#55635A' }} />
                <Tooltip />
                <Bar dataKey="bookings" fill="#FF8A36" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-[#DCE3DA] bg-white p-5">
          <h2 className="font-display text-lg font-bold text-[#123D2A]">Pending Ground Approvals</h2>
          <div className="mt-4 divide-y divide-[#EFF3ED] text-sm">
            {pendingGrounds.length === 0 ? (
              <p className="py-4 text-[#55635A]">All submitted venues have been reviewed.</p>
            ) : (
              pendingGrounds.map((g) => (
                <div key={g.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="font-semibold text-[#123D2A]">{g.name}</p>
                    <p className="text-xs text-[#55635A]">{g.sport} · {g.city} · {g.ownerName}</p>
                  </div>
                  <StatusText status={g.approvalStatus} />
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-xl border border-[#DCE3DA] bg-white p-5">
          <h2 className="font-display text-lg font-bold text-[#123D2A]">Recent Activities</h2>
          <ul className="mt-4 divide-y divide-[#EFF3ED] text-sm">
            {activities.slice(0, 5).map((item) => (
              <li key={item.id} className="py-3">
                <p className="text-[#202923]">{item.text}</p>
                <p className="text-xs text-[#55635A]">{item.time}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function AdminUsers({ roleFilterDefault = 'ALL', title = 'User Management' }) {
  const { users, toggleUserStatus } = useAppData();
  const { showToast } = useToast();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState(roleFilterDefault);

  const visible = users.filter((u) => {
    if (roleFilter !== 'ALL' && u.role !== roleFilter) return false;
    if (search.trim() && !`${u.name} ${u.email} ${u.city}`.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#123D2A]">{title}</h1>
          <p className="mt-1 text-sm text-[#55635A] tabular-nums">{visible.length} account{visible.length === 1 ? '' : 's'} shown.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Search name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border border-[#DCE3DA] bg-white px-3 py-2 text-sm"
          />
          {roleFilterDefault === 'ALL' && (
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="rounded-lg border border-[#DCE3DA] bg-white px-3 py-2 text-sm"
            >
              <option value="ALL">All Roles</option>
              <option value="PLAYER">Players</option>
              <option value="OWNER">Ground Owners</option>
              <option value="ADMIN">Admins</option>
            </select>
          )}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#DCE3DA] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#EFF3ED] text-xs text-[#55635A]">
              <tr>
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Email</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">City</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFF3ED]">
              {visible.map((account) => (
                <tr key={account.id} className="hover:bg-[#F8FAF7]">
                  <td className="px-5 py-3.5 font-medium text-[#123D2A]">{account.name}</td>
                  <td className="px-5 py-3.5 text-[#55635A]">{account.email}</td>
                  <td className="px-5 py-3.5 text-xs font-semibold text-[#55635A]">{account.role}</td>
                  <td className="px-5 py-3.5">{account.city}</td>
                  <td className="px-5 py-3.5"><StatusText status={account.status} /></td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        toggleUserStatus(account.id);
                        showToast(`${account.name} status updated.`);
                      }}
                      className="rounded-md border border-[#DCE3DA] px-3 py-1.5 text-xs font-semibold text-[#123D2A] hover:bg-[#EFF3ED]"
                    >
                      {account.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                    </button>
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

export function AdminGroundApprovals({ showAll = false }) {
  const { grounds, reviewGroundApproval } = useAppData();
  const { showToast } = useToast();

  const rows = showAll
    ? grounds
    : grounds.filter((g) => g.approvalStatus === 'PENDING');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#123D2A]">
          {showAll ? 'All Grounds' : 'Ground Approvals'}
        </h1>
        <p className="mt-1 text-sm text-[#55635A]">
          {showAll
            ? 'Directory of every listed venue across PlayArena.'
            : 'Verify submitted sports venues before publishing them live.'}
        </p>
      </div>

      {rows.length === 0 ? (
        <div className="rounded-xl border border-[#DCE3DA] bg-white p-10 text-center text-sm text-[#55635A]">
          No pending ground registrations right now.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {rows.map((ground) => (
            <div key={ground.id} className="overflow-hidden rounded-xl border border-[#DCE3DA] bg-white">
              <MediaFrame src={ground.images?.[0]} alt={ground.name} aspectClass="aspect-[16/9]" />
              <div className="p-5">
                <div className="flex items-center justify-between text-xs text-[#55635A]">
                  <span>{ground.sport} · {ground.city}</span>
                  <StatusText status={ground.approvalStatus} />
                </div>
                <h2 className="mt-2 font-display text-xl font-bold text-[#123D2A]">{ground.name}</h2>
                <p className="mt-1 text-xs text-[#55635A]">
                  Owner: {ground.ownerName} · {formatCurrency(ground.pricePerHour)}/hr
                </p>
                <p className="mt-2 text-sm text-[#55635A]">{ground.description}</p>
                {ground.approvalStatus === 'PENDING' && (
                  <div className="mt-4 flex gap-2 border-t border-[#EFF3ED] pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        reviewGroundApproval(ground.id, 'APPROVED');
                        showToast(`${ground.name} approved and published.`);
                      }}
                      className="rounded-lg bg-[#16A36A] px-4 py-2 text-xs font-semibold text-white"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        reviewGroundApproval(ground.id, 'REJECTED');
                        showToast(`${ground.name} rejected.`, 'info');
                      }}
                      className="rounded-lg border border-[#DCE3DA] px-4 py-2 text-xs font-semibold text-[#B91C1C]"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function AdminBookings() {
  const { bookings } = useAppData();
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [search, setSearch] = useState('');

  const visible = bookings.filter((b) => {
    if (statusFilter !== 'ALL' && b.status !== statusFilter) return false;
    if (search.trim() && !`${b.id} ${b.playerName} ${b.groundName}`.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#123D2A]">Booking Management</h1>
          <p className="mt-1 text-sm text-[#55635A]">Filter and inspect platform-wide slot reservations.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Search ID, player, venue..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border border-[#DCE3DA] bg-white px-3 py-2 text-sm"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-[#DCE3DA] bg-white px-3 py-2 text-sm"
          >
            <option value="ALL">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#DCE3DA] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#EFF3ED] text-xs text-[#55635A]">
              <tr>
                <th className="px-5 py-3 font-medium">ID</th>
                <th className="px-5 py-3 font-medium">Player</th>
                <th className="px-5 py-3 font-medium">Ground</th>
                <th className="px-5 py-3 font-medium">Date &amp; Time</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFF3ED]">
              {visible.map((booking) => (
                <tr key={booking.id} className="hover:bg-[#F8FAF7]">
                  <td className="px-5 py-3.5 font-mono text-xs text-[#55635A]">{booking.id}</td>
                  <td className="px-5 py-3.5 font-medium">{booking.playerName}</td>
                  <td className="px-5 py-3.5 text-[#123D2A]">{booking.groundName}</td>
                  <td className="px-5 py-3.5 text-[#55635A] tabular-nums">{formatDate(booking.date)} · {booking.timeSlot}</td>
                  <td className="px-5 py-3.5"><StatusText status={booking.status} /></td>
                  <td className="px-5 py-3.5 text-right font-mono font-medium tabular-nums">{formatCurrency(booking.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function AdminTournaments() {
  const { tournaments, createTournament, deleteTournament } = useAppData();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    sport: 'Football',
    city: 'Chennai',
    venueName: 'Marina Turf Arena',
    date: '2027-03-10',
    registrationDeadline: '2027-03-01',
    maxTeams: 16,
    entryFee: 3000,
    prizePool: 40000,
    description: '',
  });

  const handleCreate = (event) => {
    event.preventDefault();
    if (!form.name.trim()) return;
    createTournament(form);
    setOpen(false);
    showToast('Tournament published in preview mode.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#123D2A]">Tournament Management</h1>
          <p className="mt-1 text-sm text-[#55635A]">Create, review, or remove platform competitions.</p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#123D2A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#16A36A]"
        >
          <Plus className="h-4 w-4" />
          Create Tournament
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#DCE3DA] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#EFF3ED] text-xs text-[#55635A]">
              <tr>
                <th className="px-5 py-3 font-medium">Tournament</th>
                <th className="px-5 py-3 font-medium">Sport</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Teams</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFF3ED]">
              {tournaments.map((t) => (
                <tr key={t.id}>
                  <td className="px-5 py-3.5 font-medium text-[#123D2A]">{t.name}</td>
                  <td className="px-5 py-3.5">{t.sport}</td>
                  <td className="px-5 py-3.5 tabular-nums">{formatDate(t.date)}</td>
                  <td className="px-5 py-3.5 tabular-nums">{t.registeredTeams}/{t.maxTeams}</td>
                  <td className="px-5 py-3.5"><StatusText status={t.status} /></td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        deleteTournament(t.id);
                        showToast(`Removed ${t.name}.`, 'info');
                      }}
                      className="inline-flex items-center gap-1 rounded-md border border-[#DCE3DA] px-2.5 py-1.5 text-xs font-semibold text-[#B91C1C]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={open} onClose={() => setOpen(false)} title="Create Tournament">
        <form onSubmit={handleCreate} className="space-y-4">
          <input
            type="text"
            required
            placeholder="Tournament name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <select
              value={form.sport}
              onChange={(e) => setForm({ ...form, sport: e.target.value })}
              className="rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            >
              {SPORTS_CATEGORIES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Venue name"
              value={form.venueName}
              onChange={(e) => setForm({ ...form, venueName: e.target.value })}
              className="rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            />
            <input
              type="date"
              value={form.registrationDeadline}
              onChange={(e) => setForm({ ...form, registrationDeadline: e.target.value })}
              className="rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              type="number"
              placeholder="Max teams"
              value={form.maxTeams}
              onChange={(e) => setForm({ ...form, maxTeams: e.target.value })}
              className="rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            />
            <input
              type="number"
              placeholder="Entry fee"
              value={form.entryFee}
              onChange={(e) => setForm({ ...form, entryFee: e.target.value })}
              className="rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            />
            <input
              type="number"
              placeholder="Prize pool"
              value={form.prizePool}
              onChange={(e) => setForm({ ...form, prizePool: e.target.value })}
              className="rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            />
          </div>
          <textarea
            rows={2}
            placeholder="Brief description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setOpen(false)} className="rounded-lg border border-[#DCE3DA] px-4 py-2 text-sm font-semibold">Cancel</button>
            <button type="submit" className="rounded-lg bg-[#123D2A] px-4 py-2 text-sm font-semibold text-white">Publish</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function AdminReviews() {
  const { reviews } = useAppData();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#123D2A]">Reviews Moderation</h1>
        <p className="mt-1 text-sm text-[#55635A]">Recent player ratings across venues.</p>
      </div>
      <div className="space-y-3">
        {reviews.map((review) => (
          <div key={review.id} className="rounded-xl border border-[#DCE3DA] bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="font-display text-base font-bold text-[#123D2A]">{review.groundName}</p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold tabular-nums">
                <Star className="h-4 w-4 fill-[#FF8A36] text-[#FF8A36]" />
                {review.rating}.0
              </span>
            </div>
            <p className="mt-2 text-sm text-[#55635A]">{review.comment}</p>
            <p className="mt-2 text-xs text-[#55635A]">{review.author} · {formatDate(review.date)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminComplaints() {
  const { complaints, updateComplaintStatus } = useAppData();
  const { showToast } = useToast();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#123D2A]">Complaints</h1>
        <p className="mt-1 text-sm text-[#55635A]">Track venue issues and resolution progress.</p>
      </div>
      <div className="space-y-4">
        {complaints.map((item) => (
          <div key={item.id} className="rounded-xl border border-[#DCE3DA] bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-[#55635A]">{item.id} · {item.groundName}</p>
                <h2 className="mt-1 font-display text-lg font-bold text-[#123D2A]">{item.subject}</h2>
                <p className="mt-1 text-sm text-[#55635A]">{item.details}</p>
                <p className="mt-2 text-xs text-[#55635A]">Submitted by {item.submittedBy} · {formatDate(item.date)}</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusText status={item.status} />
                <select
                  value={item.status}
                  onChange={(e) => {
                    updateComplaintStatus(item.id, e.target.value);
                    showToast(`Complaint ${item.id} updated.`);
                  }}
                  aria-label={`Update status for ${item.id}`}
                  className="rounded-lg border border-[#DCE3DA] bg-[#F8FAF7] px-2.5 py-1.5 text-xs font-semibold"
                >
                  <option value="OPEN">Open</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="RESOLVED">Resolved</option>
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminReports() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#123D2A]">Reports &amp; Analytics</h1>
        <p className="mt-1 text-sm text-[#55635A]">Preview booking demand, sport distribution, and revenue trajectories.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-[#DCE3DA] bg-white p-6">
          <h2 className="font-display text-lg font-bold text-[#123D2A]">6-Month Booking Growth</h2>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REVENUE_SERIES}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EFF3ED" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#55635A' }} />
                <YAxis tick={{ fontSize: 12, fill: '#55635A' }} />
                <Tooltip />
                <Bar dataKey="bookings" fill="#16A36A" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-xl border border-[#DCE3DA] bg-white p-6">
          <h2 className="font-display text-lg font-bold text-[#123D2A]">Sport Demand Split</h2>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SPORT_DEMAND_SERIES} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#EFF3ED" />
                <XAxis type="number" tick={{ fontSize: 12, fill: '#55635A' }} />
                <YAxis type="category" dataKey="sport" width={90} tick={{ fontSize: 12, fill: '#55635A' }} />
                <Tooltip />
                <Bar dataKey="bookings" fill="#123D2A" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
