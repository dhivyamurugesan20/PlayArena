import { useState } from 'react';
import { CalendarDays, MapPin, Users, Trophy } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../hooks/useToast';
import MediaFrame from '../../components/MediaFrame';
import Modal from '../../components/Modal';
import StatusText from '../../components/StatusText';
import { SPORTS_CATEGORIES } from '../../utils/constants';
import { formatCurrency, formatDate } from '../../utils/formatters';

export default function TournamentsPage() {
  const { tournaments, teams, registerTeamInTournament } = useAppData();
  const { showToast } = useToast();

  const [sportFilter, setSportFilter] = useState('');
  const [selectedTournament, setSelectedTournament] = useState(null);
  const [registerTarget, setRegisterTarget] = useState(null);
  const [teamName, setTeamName] = useState(teams[0]?.name || '');

  const visible = tournaments.filter((t) => (!sportFilter ? true : t.sport === sportFilter));

  const handleRegister = (event) => {
    event.preventDefault();
    if (!teamName.trim()) {
      showToast('Enter or select a team name.', 'error');
      return;
    }
    registerTeamInTournament(registerTarget.id, teamName.trim());
    showToast(`${teamName.trim()} registered for ${registerTarget.name} (preview mode).`);
    setRegisterTarget(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#123D2A]">Tournaments</h1>
          <p className="mt-1 text-sm text-[#55635A]">
            Competitive local cups hosted at verified PlayArena grounds.
          </p>
        </div>

        <select
          value={sportFilter}
          onChange={(e) => setSportFilter(e.target.value)}
          aria-label="Filter tournaments by sport"
          className="rounded-lg border border-[#DCE3DA] bg-white px-3.5 py-2 text-sm text-[#202923] focus:border-[#16A36A] focus:outline-none"
        >
          <option value="">All Sports</option>
          {SPORTS_CATEGORIES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="mt-6 grid gap-4 sm:gap-5 md:grid-cols-2">
        {visible.map((tournament) => {
          const isClosed = tournament.status === 'CLOSED' || tournament.registeredTeams >= tournament.maxTeams;
          return (
            <article
              key={tournament.id}
              className="flex flex-col overflow-hidden rounded-xl border border-[#DCE3DA] bg-white"
            >
              <MediaFrame
                src={tournament.image}
                alt={tournament.name}
                fallbackTitle={tournament.name}
                aspectClass="aspect-[16/9]"
              />
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#55635A]">
                  <span>{tournament.sport} · {tournament.city}</span>
                  <StatusText status={tournament.status} />
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#123D2A]">
                  {tournament.name}
                </h2>
                <p className="mt-2 text-sm text-[#55635A]">{tournament.description}</p>

                <div className="mt-4 grid grid-cols-2 gap-3 border-y border-[#EFF3ED] py-4 text-xs text-[#55635A] tabular-nums">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-[#16A36A]" />
                    Event: {formatDate(tournament.date)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-[#FF8A36]" />
                    Deadline: {formatDate(tournament.registrationDeadline)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#16A36A]" />
                    {tournament.venueName}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[#16A36A]" />
                    {tournament.registeredTeams}/{tournament.maxTeams} teams
                  </span>
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                  <div className="flex items-center gap-2 text-sm tabular-nums">
                    <Trophy className="h-4 w-4 text-[#FF8A36]" />
                    <span className="font-bold text-[#123D2A]">{formatCurrency(tournament.prizePool)}</span>
                    <span className="text-[#55635A]">prize · Entry {formatCurrency(tournament.entryFee)}</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedTournament(tournament)}
                      className="rounded-lg border border-[#DCE3DA] px-3.5 py-2 text-sm font-semibold text-[#123D2A] hover:bg-[#EFF3ED]"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      disabled={isClosed}
                      onClick={() => {
                        setRegisterTarget(tournament);
                        setTeamName(teams[0]?.name || '');
                      }}
                      className="rounded-lg bg-[#123D2A] px-3.5 py-2 text-sm font-semibold text-white hover:bg-[#16A36A] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isClosed ? 'Full' : 'Register Team'}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Tournament Details Modal */}
      <Modal
        isOpen={Boolean(selectedTournament)}
        onClose={() => setSelectedTournament(null)}
        title={selectedTournament?.name || 'Tournament'}
        subtitle={
          selectedTournament
            ? `${selectedTournament.sport} · ${selectedTournament.venueName}, ${selectedTournament.city}`
            : ''
        }
        maxWidth="max-w-2xl"
      >
        {selectedTournament && (
          <div className="space-y-5 text-sm">
            <p className="leading-relaxed text-[#55635A]">{selectedTournament.description}</p>
            <div className="grid grid-cols-2 gap-3 rounded-lg bg-[#F8FAF7] p-4 tabular-nums">
              <div>
                <p className="text-xs text-[#55635A]">Match Date</p>
                <p className="font-semibold text-[#123D2A]">{formatDate(selectedTournament.date)}</p>
              </div>
              <div>
                <p className="text-xs text-[#55635A]">Registration Closes</p>
                <p className="font-semibold text-[#123D2A]">{formatDate(selectedTournament.registrationDeadline)}</p>
              </div>
              <div>
                <p className="text-xs text-[#55635A]">Entry Fee</p>
                <p className="font-semibold text-[#123D2A]">{formatCurrency(selectedTournament.entryFee)}</p>
              </div>
              <div>
                <p className="text-xs text-[#55635A]">Registered Teams</p>
                <p className="font-semibold text-[#123D2A]">
                  {selectedTournament.registeredTeams} / {selectedTournament.maxTeams}
                </p>
              </div>
            </div>

            {selectedTournament.schedule.length > 0 && (
              <div>
                <h4 className="font-display text-base font-bold text-[#123D2A]">Match Schedule</h4>
                <div className="mt-2 divide-y divide-[#EFF3ED] rounded-lg border border-[#DCE3DA]">
                  {selectedTournament.schedule.map((item, idx) => (
                    <div key={`${item.round}-${idx}`} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                      <div>
                        <p className="font-medium text-[#202923]">{item.match}</p>
                        <p className="text-xs text-[#55635A]">{item.round} · {item.date}</p>
                      </div>
                      <span className="font-mono text-xs font-medium text-[#123D2A] tabular-nums">
                        {item.score}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Register Team Modal */}
      <Modal
        isOpen={Boolean(registerTarget)}
        onClose={() => setRegisterTarget(null)}
        title="Register Team"
        subtitle={registerTarget ? `${registerTarget.name} · Entry ${formatCurrency(registerTarget.entryFee)}` : ''}
      >
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-[#202923]">Team Name</label>
            <input
              type="text"
              list="existing-teams-list"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Choose or type your team name"
              className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3 py-2.5 text-sm focus:border-[#16A36A] focus:outline-none"
            />
            <datalist id="existing-teams-list">
              {teams.map((t) => (
                <option key={t.id} value={t.name} />
              ))}
            </datalist>
          </div>
          <p className="text-xs text-[#55635A]">
            Preview interaction only: live entry payments and confirmations connect through your backend API.
          </p>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setRegisterTarget(null)}
              className="rounded-lg border border-[#DCE3DA] px-4 py-2 text-sm font-semibold text-[#123D2A]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#FF8A36] px-4 py-2 text-sm font-semibold text-white hover:bg-[#EB7623]"
            >
              Submit Registration
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
