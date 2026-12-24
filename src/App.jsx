import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import {
  LayoutDashboard,
  Compass,
  CalendarCheck,
  Users,
  Trophy,
  Star,
  UserCircle,
  MapPin,
  PlusSquare,
  Clock,
  ClipboardList,
  IndianRupee,
  ShieldCheck,
  MessageSquareWarning,
  BarChart3,
  Settings,
  Building2,
} from 'lucide-react';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { AppDataProvider } from './context/AppDataContext';
import RoleBasedRoute from './routes/RoleBasedRoute';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Public Pages
import HomePage from './pages/public/HomePage';
import AboutPage from './pages/public/AboutPage';
import ExploreGroundsPage from './pages/public/ExploreGroundsPage';
import GroundDetailsPage from './pages/public/GroundDetailsPage';
import SportsCategoriesPage from './pages/public/SportsCategoriesPage';
import TournamentsPage from './pages/public/TournamentsPage';
import ContactPage from './pages/public/ContactPage';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// Shared Dashboard Page
import ProfileSettingsPage from './pages/shared/ProfileSettingsPage';

// Player Dashboard
import {
  PlayerOverview,
  PlayerBookings,
  PlayerTeams,
  PlayerTournaments,
  PlayerReviews,
} from './pages/player/PlayerPages';

// Owner Dashboard
import {
  OwnerOverview,
  OwnerGrounds,
  OwnerAddGround,
  OwnerAvailability,
  OwnerBookings,
  OwnerRevenue,
} from './pages/owner/OwnerPages';

// Admin Dashboard
import {
  AdminOverview,
  AdminUsers,
  AdminGroundApprovals,
  AdminBookings,
  AdminTournaments,
  AdminReviews,
  AdminComplaints,
  AdminReports,
} from './pages/admin/AdminPages';

const PLAYER_NAV = [
  { to: '/player', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/grounds', label: 'Explore Grounds', icon: Compass },
  { to: '/player/bookings', label: 'My Bookings', icon: CalendarCheck },
  { to: '/player/teams', label: 'My Teams', icon: Users },
  { to: '/player/tournaments', label: 'Tournaments', icon: Trophy },
  { to: '/player/reviews', label: 'Reviews', icon: Star },
  { to: '/player/profile', label: 'Profile', icon: UserCircle },
];

const OWNER_NAV = [
  { to: '/owner', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/owner/grounds', label: 'My Grounds', icon: MapPin },
  { to: '/owner/add-ground', label: 'Add Ground', icon: PlusSquare },
  { to: '/owner/availability', label: 'Availability', icon: Clock },
  { to: '/owner/requests', label: 'Booking Requests', icon: ClipboardList },
  { to: '/owner/history', label: 'Booking History', icon: CalendarCheck },
  { to: '/owner/revenue', label: 'Revenue', icon: IndianRupee },
  { to: '/owner/profile', label: 'Profile', icon: UserCircle },
];

const ADMIN_NAV = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/owners', label: 'Ground Owners', icon: Building2 },
  { to: '/admin/approvals', label: 'Ground Approvals', icon: ShieldCheck },
  { to: '/admin/grounds', label: 'All Grounds', icon: MapPin },
  { to: '/admin/bookings', label: 'Bookings', icon: CalendarCheck },
  { to: '/admin/tournaments', label: 'Tournaments', icon: Trophy },
  { to: '/admin/reviews', label: 'Reviews', icon: Star },
  { to: '/admin/complaints', label: 'Complaints', icon: MessageSquareWarning },
  { to: '/admin/reports', label: 'Reports', icon: BarChart3 },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <AppDataProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Website */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/grounds" element={<ExploreGroundsPage />} />
                <Route path="/grounds/:id" element={<GroundDetailsPage />} />
                <Route path="/sports" element={<SportsCategoriesPage />} />
                <Route path="/tournaments" element={<TournamentsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
              </Route>

              {/* Player Dashboard */}
              <Route
                path="/player"
                element={
                  <RoleBasedRoute allowedRoles={['PLAYER']}>
                    <DashboardLayout portalLabel="Player Dashboard" navItems={PLAYER_NAV} />
                  </RoleBasedRoute>
                }
              >
                <Route index element={<PlayerOverview />} />
                <Route path="bookings" element={<PlayerBookings />} />
                <Route path="teams" element={<PlayerTeams />} />
                <Route path="tournaments" element={<PlayerTournaments />} />
                <Route path="reviews" element={<PlayerReviews />} />
                <Route path="profile" element={<ProfileSettingsPage />} />
              </Route>

              {/* Ground Owner Dashboard */}
              <Route
                path="/owner"
                element={
                  <RoleBasedRoute allowedRoles={['OWNER']}>
                    <DashboardLayout portalLabel="Owner Dashboard" navItems={OWNER_NAV} />
                  </RoleBasedRoute>
                }
              >
                <Route index element={<OwnerOverview />} />
                <Route path="grounds" element={<OwnerGrounds />} />
                <Route path="add-ground" element={<OwnerAddGround />} />
                <Route path="availability" element={<OwnerAvailability />} />
                <Route path="requests" element={<OwnerBookings mode="requests" />} />
                <Route path="history" element={<OwnerBookings mode="history" />} />
                <Route path="revenue" element={<OwnerRevenue />} />
                <Route path="profile" element={<ProfileSettingsPage />} />
              </Route>

              {/* Admin Dashboard */}
              <Route
                path="/admin"
                element={
                  <RoleBasedRoute allowedRoles={['ADMIN']}>
                    <DashboardLayout portalLabel="Admin Dashboard" navItems={ADMIN_NAV} />
                  </RoleBasedRoute>
                }
              >
                <Route index element={<AdminOverview />} />
                <Route path="users" element={<AdminUsers />} />
                <Route
                  path="owners"
                  element={<AdminUsers roleFilterDefault="OWNER" title="Ground Owners" />}
                />
                <Route path="approvals" element={<AdminGroundApprovals />} />
                <Route path="grounds" element={<AdminGroundApprovals showAll />} />
                <Route path="bookings" element={<AdminBookings />} />
                <Route path="tournaments" element={<AdminTournaments />} />
                <Route path="reviews" element={<AdminReviews />} />
                <Route path="complaints" element={<AdminComplaints />} />
                <Route path="reports" element={<AdminReports />} />
                <Route path="settings" element={<ProfileSettingsPage />} />
              </Route>

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </AppDataProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
