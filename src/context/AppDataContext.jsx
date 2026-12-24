import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  INITIAL_BOOKINGS,
  INITIAL_COMPLAINTS,
  INITIAL_GROUNDS,
  INITIAL_REVIEWS,
  INITIAL_TEAMS,
  INITIAL_TOURNAMENTS,
  INITIAL_USERS,
  RECENT_ACTIVITIES,
} from '../data/mockData';
import { MEDIA_ASSETS } from '../utils/constants';
import { getTodayISO } from '../utils/formatters';

const AppDataContext = createContext(null);

export function AppDataProvider({ children }) {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [grounds, setGrounds] = useState(INITIAL_GROUNDS);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [teams, setTeams] = useState(INITIAL_TEAMS);
  const [tournaments, setTournaments] = useState(INITIAL_TOURNAMENTS);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [complaints, setComplaints] = useState(INITIAL_COMPLAINTS);
  const [activities, setActivities] = useState(RECENT_ACTIVITIES);
  const [blockedSlots, setBlockedSlots] = useState({});

  const pushActivity = useCallback((text) => {
    setActivities((prev) => [
      { id: `act-${Date.now()}`, text, time: 'Just now' },
      ...prev.slice(0, 7),
    ]);
  }, []);

  const createBooking = useCallback(
    ({ ground, date, timeSlot, player, notes }) => {
      const id = `BKG-${Math.floor(4100 + Math.random() * 899)}`;
      const next = {
        id,
        groundId: ground.id,
        groundName: ground.name,
        sport: ground.sport,
        city: ground.city,
        playerId: player?.id || 'guest',
        playerName: player?.name || 'Guest Player',
        ownerId: ground.ownerId,
        date,
        timeSlot,
        amount: ground.pricePerHour,
        status: 'PENDING',
        createdAt: getTodayISO(),
        notes: notes || '',
      };
      setBookings((prev) => [next, ...prev]);
      pushActivity(`Preview booking ${id} requested for ${ground.name}`);
      return next;
    },
    [pushActivity]
  );

  const updateBookingStatus = useCallback(
    (bookingId, status) => {
      setBookings((prev) =>
        prev.map((item) => (item.id === bookingId ? { ...item, status } : item))
      );
      pushActivity(`Booking ${bookingId} marked as ${status}`);
    },
    [pushActivity]
  );

  const addGround = useCallback(
    (payload, owner) => {
      const fallbackImage =
        payload.sport === 'Cricket' || payload.sport === 'Box Cricket'
          ? MEDIA_ASSETS.cricket
          : payload.sport === 'Badminton'
            ? MEDIA_ASSETS.badminton
            : payload.sport === 'Basketball' || payload.sport === 'Volleyball'
              ? MEDIA_ASSETS.basketball
              : payload.sport === 'Tennis'
                ? MEDIA_ASSETS.tennis
                : MEDIA_ASSETS.heroFootball;

      const created = {
        id: `grd-${Date.now()}`,
        name: payload.name,
        sport: payload.sport,
        city: payload.city,
        state: payload.state,
        address: payload.address,
        pincode: payload.pincode,
        pricePerHour: Number(payload.pricePerHour),
        rating: 4.5,
        reviewCount: 0,
        ownerId: owner?.id || 'usr-201',
        ownerName: owner?.name || 'Ground Owner',
        approvalStatus: 'PENDING',
        isActive: false,
        openingTime: payload.openingTime,
        closingTime: payload.closingTime,
        surface: payload.surface || 'Tournament Synthetic Surface',
        size: payload.size || 'Standard Arena',
        featured: false,
        images: payload.images?.length ? payload.images : [fallbackImage],
        facilities: payload.facilities || [],
        description: payload.description,
        bookedSlotsByDate: { default: [] },
      };
      setGrounds((prev) => [created, ...prev]);
      pushActivity(`New ground submitted for review: ${created.name}`);
      return created;
    },
    [pushActivity]
  );

  const updateGround = useCallback((groundId, updates) => {
    setGrounds((prev) =>
      prev.map((g) => (g.id === groundId ? { ...g, ...updates } : g))
    );
  }, []);

  const toggleGroundActive = useCallback((groundId) => {
    setGrounds((prev) =>
      prev.map((g) => (g.id === groundId ? { ...g, isActive: !g.isActive } : g))
    );
  }, []);

  const reviewGroundApproval = useCallback(
    (groundId, decision) => {
      setGrounds((prev) =>
        prev.map((g) =>
          g.id === groundId
            ? {
                ...g,
                approvalStatus: decision,
                isActive: decision === 'APPROVED',
              }
            : g
        )
      );
      pushActivity(`Ground ${groundId} review updated to ${decision}`);
    },
    [pushActivity]
  );

  const toggleBlockedSlot = useCallback((groundId, date, slot) => {
    const key = `${groundId}::${date}`;
    setBlockedSlots((prev) => {
      const existing = prev[key] || [];
      const hasSlot = existing.includes(slot);
      return {
        ...prev,
        [key]: hasSlot ? existing.filter((s) => s !== slot) : [...existing, slot],
      };
    });
  }, []);

  const createTeam = useCallback(
    ({ name, sport, city, description, maxMembers }, captain) => {
      const created = {
        id: `tm-${Date.now()}`,
        name,
        sport,
        city,
        captainId: captain?.id || 'usr-101',
        captainName: captain?.name || 'Player',
        accentColor: '#123D2A',
        maxMembers: Number(maxMembers) || 12,
        founded: '2026',
        description,
        members: [
          {
            id: captain?.id || 'usr-101',
            name: captain?.name || 'Player',
            role: 'Captain',
            phone: captain?.phone || '+91 90000 00000',
          },
        ],
        joinRequests: [],
      };
      setTeams((prev) => [created, ...prev]);
      pushActivity(`Team created: ${created.name} (${created.sport})`);
      return created;
    },
    [pushActivity]
  );

  const requestJoinTeam = useCallback((teamId, player) => {
    setTeams((prev) =>
      prev.map((team) => {
        if (team.id !== teamId) return team;
        const alreadyMember = team.members.some((m) => m.id === player.id);
        const alreadyRequested = team.joinRequests.some((r) => r.name === player.name);
        if (alreadyMember || alreadyRequested) return team;
        return {
          ...team,
          joinRequests: [
            ...team.joinRequests,
            {
              id: `req-${Date.now()}`,
              name: player.name,
              position: 'All-Rounder',
              requestedAt: getTodayISO(),
            },
          ],
        };
      })
    );
  }, []);

  const respondToJoinRequest = useCallback((teamId, requestId, approve) => {
    setTeams((prev) =>
      prev.map((team) => {
        if (team.id !== teamId) return team;
        const target = team.joinRequests.find((r) => r.id === requestId);
        const remaining = team.joinRequests.filter((r) => r.id !== requestId);
        if (!target || !approve) {
          return { ...team, joinRequests: remaining };
        }
        return {
          ...team,
          joinRequests: remaining,
          members: [
            ...team.members,
            {
              id: `mem-${Date.now()}`,
              name: target.name,
              role: target.position,
              phone: '+91 98400 00000',
            },
          ],
        };
      })
    );
  }, []);

  const inviteTeamMember = useCallback((teamId, { name, role, phone }) => {
    setTeams((prev) =>
      prev.map((team) =>
        team.id === teamId
          ? {
              ...team,
              members: [
                ...team.members,
                { id: `mem-${Date.now()}`, name, role: role || 'Player', phone: phone || 'Invited' },
              ],
            }
          : team
      )
    );
  }, []);

  const leaveTeam = useCallback((teamId, memberId) => {
    setTeams((prev) =>
      prev.map((team) =>
        team.id === teamId
          ? { ...team, members: team.members.filter((m) => m.id !== memberId) }
          : team
      )
    );
  }, []);

  const registerTeamInTournament = useCallback(
    (tournamentId, teamName) => {
      setTournaments((prev) =>
        prev.map((t) => {
          if (t.id !== tournamentId) return t;
          if (t.registeredTeamNames.includes(teamName)) return t;
          const nextCount = Math.min(t.maxTeams, t.registeredTeams + 1);
          return {
            ...t,
            registeredTeams: nextCount,
            status: nextCount >= t.maxTeams ? 'CLOSED' : t.status,
            registeredTeamNames: [...t.registeredTeamNames, teamName],
          };
        })
      );
      pushActivity(`${teamName} registered for tournament`);
    },
    [pushActivity]
  );

  const createTournament = useCallback(
    (payload) => {
      const created = {
        id: `trn-${Date.now()}`,
        name: payload.name,
        sport: payload.sport,
        city: payload.city,
        venueName: payload.venueName,
        date: payload.date,
        registrationDeadline: payload.registrationDeadline,
        maxTeams: Number(payload.maxTeams) || 16,
        registeredTeams: 0,
        entryFee: Number(payload.entryFee) || 2000,
        prizePool: Number(payload.prizePool) || 25000,
        status: 'OPEN',
        image: MEDIA_ASSETS.tournament,
        description: payload.description || 'Community knockout tournament.',
        schedule: [],
        registeredTeamNames: [],
      };
      setTournaments((prev) => [created, ...prev]);
      pushActivity(`Tournament published: ${created.name}`);
      return created;
    },
    [pushActivity]
  );

  const deleteTournament = useCallback((id) => {
    setTournaments((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const updateTournamentResult = useCallback((tournamentId, matchIndex, score) => {
    setTournaments((prev) =>
      prev.map((t) => {
        if (t.id !== tournamentId) return t;
        const nextSchedule = t.schedule.map((m, idx) =>
          idx === matchIndex ? { ...m, score } : m
        );
        return { ...t, schedule: nextSchedule };
      })
    );
  }, []);

  const addReview = useCallback((payload) => {
    const created = {
      id: `rev-${Date.now()}`,
      ...payload,
      date: getTodayISO(),
    };
    setReviews((prev) => [created, ...prev]);
  }, []);

  const toggleUserStatus = useCallback((userId) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? { ...u, status: u.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE' }
          : u
      )
    );
  }, []);

  const updateComplaintStatus = useCallback((complaintId, status) => {
    setComplaints((prev) =>
      prev.map((c) => (c.id === complaintId ? { ...c, status } : c))
    );
  }, []);

  const value = useMemo(
    () => ({
      users,
      grounds,
      bookings,
      teams,
      tournaments,
      reviews,
      complaints,
      activities,
      blockedSlots,
      createBooking,
      updateBookingStatus,
      addGround,
      updateGround,
      toggleGroundActive,
      reviewGroundApproval,
      toggleBlockedSlot,
      createTeam,
      requestJoinTeam,
      respondToJoinRequest,
      inviteTeamMember,
      leaveTeam,
      registerTeamInTournament,
      createTournament,
      deleteTournament,
      updateTournamentResult,
      addReview,
      toggleUserStatus,
      updateComplaintStatus,
    }),
    [
      users,
      grounds,
      bookings,
      teams,
      tournaments,
      reviews,
      complaints,
      activities,
      blockedSlots,
      createBooking,
      updateBookingStatus,
      addGround,
      updateGround,
      toggleGroundActive,
      reviewGroundApproval,
      toggleBlockedSlot,
      createTeam,
      requestJoinTeam,
      respondToJoinRequest,
      inviteTeamMember,
      leaveTeam,
      registerTeamInTournament,
      createTournament,
      deleteTournament,
      updateTournamentResult,
      addReview,
      toggleUserStatus,
      updateComplaintStatus,
    ]
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) {
    throw new Error('useAppData must be used inside AppDataProvider');
  }
  return ctx;
}
