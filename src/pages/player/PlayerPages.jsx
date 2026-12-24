import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Users, CalendarDays, Star, UserPlus, LogOut } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import StatBlock from '../../components/StatBlock';
import StatusText from '../../components/StatusText';
import GroundCard from '../../components/GroundCard';
import Modal from '../../components/Modal';
import { CITIES, SPORTS_CATEGORIES } from '../../utils/constants';
import { formatCurrency, formatDate, getInitials } from '../../utils/formatters';

export function PlayerOverview() {
  const { user } = useAuth();
  const { bookings, teams, grounds, activities } = useAppData();

  const myBookings = bookings.filter((b) => b.playerId === user?.id || b.playerName === user?.name);
  const upcoming = myBookings.filter((b) => b.status === 'CONFIRMED' || b.status === 'PENDING');
  const completed = myBookings.filter((b) => b.status === 'COMPLETED');
  const myTeams = teams.filter(
    (t) => t.captainId === user?.id || t.members.some((m) => m.id === user?.id)
  );
  const recommended = grounds.filter((g) => g.approvalStatus === 'APPROVED' && g.isActive).slice(0, 3);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#123D2A] sm:text-3xl">Player Overview</h1>
        <p className="mt-1 text-sm text-[#55635A]">
          Track upcoming matches, manage squads, and book your next slot.
        </p>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        <StatBlock label="Total Bookings" value={myBookings.length} />
        <StatBlock label="Upcoming Bookings" value={upcoming.length} accent />
        <StatBlock label="Completed Bookings" value={completed.length} />
        <StatBlock label="My Teams" value={myTeams.length} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-[#DCE3DA] bg-white lg:col-span-2">
          <div className="flex items-center justify-between border-b border-[#EFF3ED] px-5 py-4">
            <h2 className="font-display text-lg font-bold text-[#123D2A]">Recent Bookings</h2>
            <Link to="/player/bookings" className="text-xs font-semibold text-[#16A36A] hover:text-[#123D2A]">
              View all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#EFF3ED] text-xs text-[#55635A]">
                <tr>
                  <th className="px-5 py-3 font-medium">Ground</th>
                  <th className="px-5 py-3 font-medium">Date &amp; Time</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 text-right font-medium">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFF3ED]">
                {myBookings.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-5 py-8 text-center text-sm text-[#55635A]">
                      No bookings yet. Explore grounds to schedule your first game.
                    </td>
                  </tr>
                ) : (
                  myBookings.slice(0, 5).map((booking) => (
                    <tr key={booking.id} className="hover:bg-[#F8FAF7]">
                      <td className="px-5 py-3.5 font-medium text-[#123D2A]">{booking.groundName}</td>
                      <td className="px-5 py-3.5 text-[#55635A] tabular-nums">
                        {formatDate(booking.date)} · {booking.timeSlot}
                      </td>
                      <td className="px-5 py-3.5"><StatusText status={booking.status} /></td>
                      <td className="px-5 py-3.5 text-right font-mono font-medium text-[#123D2A] tabular-nums">
                        {formatCurrency(booking.amount)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-[#DCE3DA] bg-white p-5">
          <h2 className="font-display text-lg font-bold text-[#123D2A]">Recent Activity</h2>
          <ul className="mt-4 space-y-3 divide-y divide-[#EFF3ED] text-sm">
            {activities.slice(0, 4).map((item) => (
              <li key={item.id} className="pt-3 first:pt-0">
                <p className="text-[#202923]">{item.text}</p>
                <p className="mt-0.5 text-xs text-[#55635A]">{item.time}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-[#123D2A]">Recommended Grounds</h2>
          <Link to="/grounds" className="text-sm font-semibold text-[#16A36A] hover:text-[#123D2A]">
            Explore all
          </Link>
        </div>
        <div className="mt-3.5 grid gap-4 md:grid-cols-3">
          {recommended.map((ground) => (
            <GroundCard key={ground.id} ground={ground} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function PlayerBookings() {
  const { user } = useAuth();
  const { bookings, updateBookingStatus } = useAppData();
  const { showToast } = useToast();
  const [filter, setFilter] = useState('ALL');
  const [selected, setSelected] = useState(null);

  const myBookings = bookings
    .filter((b) => b.playerId === user?.id || b.playerName === user?.name)
    .filter((b) => (filter === 'ALL' ? true : b.status === filter));

  const handleCancel = (booking) => {
    updateBookingStatus(booking.id, 'CANCELLED');
    showToast(`Booking ${booking.id} cancelled in preview mode.`);
    setSelected(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#123D2A]">My Bookings</h1>
          <p className="mt-1 text-sm text-[#55635A]">Manage upcoming reservations and view past matches.</p>
        </div>
        <div className="flex flex-wrap gap-1 rounded-lg bg-[#EFF3ED] p-1">
          {['ALL', 'PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                filter === status ? 'bg-white text-[#123D2A] shadow-sm' : 'text-[#55635A] hover:text-[#123D2A]'
              }`}
            >
              {status === 'ALL' ? 'All' : status[0] + status.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#DCE3DA] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#EFF3ED] text-xs text-[#55635A]">
              <tr>
                <th className="px-5 py-3 font-medium">ID</th>
                <th className="px-5 py-3 font-medium">Ground</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Time</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Price</th>
                <th className="px-5 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFF3ED]">
              {myBookings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-[#55635A]">
                    No bookings found for this filter.
                  </td>
                </tr>
              ) : (
                myBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-[#F8FAF7]">
                    <td className="px-5 py-3.5 font-mono text-xs text-[#55635A]">{booking.id}</td>
                    <td className="px-5 py-3.5 font-medium text-[#123D2A]">{booking.groundName}</td>
                    <td className="px-5 py-3.5 tabular-nums">{formatDate(booking.date)}</td>
                    <td className="px-5 py-3.5 text-[#55635A] tabular-nums">{booking.timeSlot}</td>
                    <td className="px-5 py-3.5"><StatusText status={booking.status} /></td>
                    <td className="px-5 py-3.5 text-right font-mono font-medium tabular-nums">
                      {formatCurrency(booking.amount)}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelected(booking)}
                        className="text-xs font-semibold text-[#16A36A] hover:text-[#123D2A]"
                      >
                        Details
                      </button>
                      {(booking.status === 'PENDING' || booking.status === 'CONFIRMED') && (
                        <button
                          type="button"
                          onClick={() => handleCancel(booking)}
                          className="ml-3 text-xs font-semibold text-[#B91C1C] hover:underline"
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? `Booking ${selected.id}` : 'Booking Details'}
        subtitle={selected?.groundName}
      >
        {selected && (
          <div className="space-y-3 text-sm tabular-nums">
            <div className="flex justify-between"><span className="text-[#55635A]">Sport</span><span className="font-medium">{selected.sport}</span></div>
            <div className="flex justify-between"><span className="text-[#55635A]">Date</span><span className="font-medium">{formatDate(selected.date)}</span></div>
            <div className="flex justify-between"><span className="text-[#55635A]">Time</span><span className="font-medium">{selected.timeSlot}</span></div>
            <div className="flex justify-between"><span className="text-[#55635A]">Status</span><StatusText status={selected.status} /></div>
            <div className="flex justify-between"><span className="text-[#55635A]">Amount</span><span className="font-bold text-[#123D2A]">{formatCurrency(selected.amount)}</span></div>
            {selected.notes && (
              <div className="rounded-lg bg-[#F8FAF7] p-3 text-xs text-[#55635A]">
                Note: {selected.notes}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

export function PlayerTeams() {
  const { user } = useAuth();
  const {
    teams,
    createTeam,
    requestJoinTeam,
    respondToJoinRequest,
    inviteTeamMember,
    leaveTeam,
  } = useAppData();
  const { showToast } = useToast();

  const [createOpen, setCreateOpen] = useState(false);
  const [selectedTeamId, setSelectedTeamId] = useState(null);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [newTeam, setNewTeam] = useState({
    name: '',
    sport: 'Football',
    city: 'Chennai',
    maxMembers: 12,
    description: '',
  });
  const [inviteForm, setInviteForm] = useState({ name: '', role: '', phone: '' });

  const selectedTeam = teams.find((t) => t.id === selectedTeamId);

  const handleCreate = (event) => {
    event.preventDefault();
    if (!newTeam.name.trim()) {
      showToast('Enter a team name.', 'error');
      return;
    }
    createTeam(newTeam, user);
    setCreateOpen(false);
    setNewTeam({ name: '', sport: 'Football', city: 'Chennai', maxMembers: 12, description: '' });
    showToast('Team created in preview mode.');
  };

  const handleInvite = (event) => {
    event.preventDefault();
    if (!inviteForm.name.trim()) return;
    inviteTeamMember(selectedTeam.id, inviteForm);
    setInviteForm({ name: '', role: '', phone: '' });
    setInviteOpen(false);
    showToast('Player added to squad preview.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#123D2A]">My Teams</h1>
          <p className="mt-1 text-sm text-[#55635A]">Build squads, invite regulars, and manage join requests.</p>
        </div>
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#123D2A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#16A36A] shrink-0"
        >
          <Plus className="h-4 w-4" />
          Create Team
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {teams.map((team) => {
          const isMember = team.members.some((m) => m.id === user?.id);
          return (
            <div key={team.id} className="flex flex-col rounded-xl border border-[#DCE3DA] bg-white p-5">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold text-white"
                  style={{ backgroundColor: team.accentColor || '#123D2A' }}
                >
                  {getInitials(team.name)}
                </div>
                <div className="min-w-0">
                  <h2 className="truncate font-display text-lg font-bold text-[#123D2A]">
                    {team.name}
                  </h2>
                  <p className="text-xs text-[#55635A]">
                    {team.sport} · {team.city}
                  </p>
                </div>
              </div>
              <p className="mt-3 flex-1 text-sm text-[#55635A]">{team.description}</p>
              <div className="mt-4 flex items-center justify-between border-t border-[#EFF3ED] pt-4 text-xs text-[#55635A] tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-[#16A36A]" />
                  {team.members.length}/{team.maxMembers} players
                </span>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedTeamId(team.id)}
                    className="font-semibold text-[#123D2A] hover:text-[#16A36A]"
                  >
                    View Team
                  </button>
                  {!isMember && (
                    <button
                      type="button"
                      onClick={() => {
                        requestJoinTeam(team.id, user);
                        showToast(`Join request sent to ${team.name}.`);
                      }}
                      className="font-semibold text-[#16A36A] hover:text-[#123D2A]"
                    >
                      Join Team
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Team Details Modal */}
      <Modal
        isOpen={Boolean(selectedTeam)}
        onClose={() => setSelectedTeamId(null)}
        title={selectedTeam?.name || 'Team Details'}
        subtitle={selectedTeam ? `${selectedTeam.sport} · Captain: ${selectedTeam.captainName}` : ''}
        maxWidth="max-w-2xl"
      >
        {selectedTeam && (
          <div className="space-y-6 text-sm">
            <p className="text-[#55635A]">{selectedTeam.description}</p>

            <div>
              <div className="flex items-center justify-between">
                <h4 className="font-display text-base font-bold text-[#123D2A]">
                  Roster ({selectedTeam.members.length}/{selectedTeam.maxMembers})
                </h4>
                <button
                  type="button"
                  onClick={() => setInviteOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE3DA] px-3 py-1.5 text-xs font-semibold text-[#123D2A] hover:bg-[#EFF3ED]"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  Invite Player
                </button>
              </div>
              <div className="mt-3 divide-y divide-[#EFF3ED] rounded-lg border border-[#DCE3DA]">
                {selectedTeam.members.map((member) => (
                  <div key={member.id} className="flex items-center justify-between px-4 py-2.5">
                    <div>
                      <p className="font-medium text-[#202923]">{member.name}</p>
                      <p className="text-xs text-[#55635A]">{member.role}</p>
                    </div>
                    <span className="text-xs text-[#55635A] tabular-nums">{member.phone}</span>
                  </div>
                ))}
              </div>
            </div>

            {selectedTeam.joinRequests.length > 0 && (
              <div>
                <h4 className="font-display text-base font-bold text-[#123D2A]">
                  Join Requests ({selectedTeam.joinRequests.length})
                </h4>
                <div className="mt-2 divide-y divide-[#EFF3ED] rounded-lg border border-[#DCE3DA]">
                  {selectedTeam.joinRequests.map((req) => (
                    <div key={req.id} className="flex items-center justify-between px-4 py-2.5">
                      <div>
                        <p className="font-medium text-[#202923]">{req.name}</p>
                        <p className="text-xs text-[#55635A]">{req.position} · {formatDate(req.requestedAt)}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            respondToJoinRequest(selectedTeam.id, req.id, true);
                            showToast(`${req.name} added to team.`);
                          }}
                          className="rounded-md bg-[#16A36A] px-2.5 py-1 text-xs font-semibold text-white"
                        >
                          Accept
                        </button>
                        <button
                          type="button"
                          onClick={() => respondToJoinRequest(selectedTeam.id, req.id, false)}
                          className="rounded-md border border-[#DCE3DA] px-2.5 py-1 text-xs font-semibold text-[#55635A]"
                        >
                          Decline
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedTeam.members.some((m) => m.id === user?.id) &&
              selectedTeam.captainId !== user?.id && (
                <div className="flex justify-end border-t border-[#EFF3ED] pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      leaveTeam(selectedTeam.id, user.id);
                      setSelectedTeamId(null);
                      showToast(`Left ${selectedTeam.name}.`, 'info');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#DC2626]/30 px-3.5 py-2 text-xs font-semibold text-[#B91C1C]"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Leave Team
                  </button>
                </div>
              )}
          </div>
        )}
      </Modal>

      {/* Invite Modal */}
      <Modal
        isOpen={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite Player"
        subtitle={selectedTeam?.name}
      >
        <form onSubmit={handleInvite} className="space-y-4">
          <input
            type="text"
            required
            placeholder="Player full name"
            value={inviteForm.name}
            onChange={(e) => setInviteForm({ ...inviteForm, name: e.target.value })}
            className="w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Position / Role (e.g. Defender)"
            value={inviteForm.role}
            onChange={(e) => setInviteForm({ ...inviteForm, role: e.target.value })}
            className="w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
          />
          <input
            type="tel"
            placeholder="Phone number"
            value={inviteForm.phone}
            onChange={(e) => setInviteForm({ ...inviteForm, phone: e.target.value })}
            className="w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setInviteOpen(false)} className="rounded-lg border border-[#DCE3DA] px-4 py-2 text-sm font-semibold">
              Cancel
            </button>
            <button type="submit" className="rounded-lg bg-[#123D2A] px-4 py-2 text-sm font-semibold text-white">
              Send Invite
            </button>
          </div>
        </form>
      </Modal>

      {/* Create Team Modal */}
      <Modal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create New Team"
        subtitle="Start a squad roster for weekly matches and tournaments."
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-[#202923]">Team Name</label>
            <input
              type="text"
              required
              value={newTeam.name}
              onChange={(e) => setNewTeam({ ...newTeam, name: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-[#202923]">Sport</label>
              <select
                value={newTeam.sport}
                onChange={(e) => setNewTeam({ ...newTeam, sport: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
              >
                {SPORTS_CATEGORIES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-[#202923]">City</label>
              <select
                value={newTeam.city}
                onChange={(e) => setNewTeam({ ...newTeam, city: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-[#202923]">Description</label>
            <textarea
              rows={3}
              value={newTeam.description}
              onChange={(e) => setNewTeam({ ...newTeam, description: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setCreateOpen(false)} className="rounded-lg border border-[#DCE3DA] px-4 py-2 text-sm font-semibold">
              Cancel
            </button>
            <button type="submit" className="rounded-lg bg-[#123D2A] px-4 py-2 text-sm font-semibold text-white">
              Create Team
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function PlayerTournaments() {
  const { tournaments, teams, registerTeamInTournament } = useAppData();
  const { showToast } = useToast();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#123D2A]">Tournaments</h1>
        <p className="mt-1 text-sm text-[#55635A]">Browse upcoming cups, schedules, and match results.</p>
      </div>

      <div className="space-y-4">
        {tournaments.map((t) => (
          <div key={t.id} className="rounded-xl border border-[#DCE3DA] bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#55635A]">{t.sport} · {t.venueName}, {t.city}</p>
                <h2 className="mt-1 font-display text-xl font-bold text-[#123D2A]">{t.name}</h2>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#55635A] tabular-nums">
                  <CalendarDays className="h-3.5 w-3.5 text-[#16A36A]" />
                  {formatDate(t.date)} · Entry {formatCurrency(t.entryFee)} · {t.registeredTeams}/{t.maxTeams} teams
                </p>
              </div>
              <div className="flex items-center gap-3">
                <StatusText status={t.status} />
                {t.status === 'OPEN' && (
                  <button
                    type="button"
                    onClick={() => {
                      const name = teams[0]?.name || 'My Squad';
                      registerTeamInTournament(t.id, name);
                      showToast(`${name} registered for ${t.name}.`);
                    }}
                    className="rounded-lg bg-[#123D2A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#16A36A]"
                  >
                    Register {teams[0]?.name || 'Team'}
                  </button>
                )}
              </div>
            </div>

            {t.schedule.length > 0 && (
              <div className="mt-4 divide-y divide-[#EFF3ED] rounded-lg border border-[#EFF3ED] bg-[#F8FAF7]">
                {t.schedule.map((m, idx) => (
                  <div key={`${m.round}-${idx}`} className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs">
                    <span className="font-medium text-[#202923]">{m.round}: {m.match}</span>
                    <span className="font-mono text-[#55635A] tabular-nums">{m.date} · {m.score}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function PlayerReviews() {
  const { reviews, grounds, addReview } = useAppData();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [groundId, setGroundId] = useState(grounds[0]?.id || '');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const target = grounds.find((g) => g.id === groundId);
    if (!target || !comment.trim()) {
      showToast('Select a venue and write your review.', 'error');
      return;
    }
    addReview({
      groundId: target.id,
      groundName: target.name,
      author: user?.name || 'Player',
      role: 'Verified Player',
      rating,
      comment: comment.trim(),
    });
    setComment('');
    showToast('Review added in preview mode.');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#123D2A]">Reviews</h1>
        <p className="mt-1 text-sm text-[#55635A]">Rate venues you have played at to help fellow squads.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-[#DCE3DA] bg-white p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-[#202923]">Venue</label>
            <select
              value={groundId}
              onChange={(e) => setGroundId(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
            >
              {grounds.map((g) => (
                <option key={g.id} value={g.id}>{g.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-[#202923]">Rating</label>
            <div className="mt-2 flex gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} type="button" onClick={() => setRating(star)}>
                  <Star className={`h-5 w-5 ${star <= rating ? 'fill-[#FF8A36] text-[#FF8A36]' : 'text-[#9CA3AF]'}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
        <textarea
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Write your feedback..."
          className="w-full rounded-lg border border-[#DCE3DA] px-3 py-2 text-sm"
        />
        <button type="submit" className="rounded-lg bg-[#123D2A] px-5 py-2 text-sm font-semibold text-white hover:bg-[#16A36A]">
          Submit Review
        </button>
      </form>

      <div className="space-y-3">
        {reviews.map((review) => (
          <div key={review.id} className="rounded-xl border border-[#DCE3DA] bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="font-display text-base font-bold text-[#123D2A]">{review.groundName}</p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#123D2A] tabular-nums">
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
