import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { getDashboardHome } from '../routes/RoleBasedRoute';

const NAV_LINKS = [
  { to: '/grounds', label: 'Explore' },
  { to: '/sports', label: 'Sports' },
  { to: '/tournaments', label: 'Tournaments' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function PublicLayout() {
  const { user, isAuthenticated } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAF7] text-[#202923]">
      <header className="sticky top-0 z-50 border-b border-[#DCE3DA] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="font-display text-2xl font-bold tracking-tight text-[#123D2A] whitespace-nowrap shrink-0"
          >
            PlayArena
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#123D2A] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:bg-[#16A36A]'
                      : 'text-[#55635A] hover:text-[#123D2A]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to={isAuthenticated ? getDashboardHome(user.role) : '/login'}
              className="hidden rounded-lg bg-[#123D2A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#16A36A] whitespace-nowrap shrink-0 sm:inline-flex"
            >
              {isAuthenticated ? 'Dashboard' : 'Sign In'}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#123D2A] hover:bg-[#EFF3ED] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-[#DCE3DA] bg-white px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-sm font-medium ${
                      isActive
                        ? 'bg-[#EFF3ED] text-[#123D2A]'
                        : 'text-[#55635A] hover:bg-[#F8FAF7] hover:text-[#123D2A]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to={isAuthenticated ? getDashboardHome(user.role) : '/login'}
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-lg bg-[#123D2A] px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                {isAuthenticated ? 'Open Dashboard' : 'Sign In / Register'}
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-[#DCE3DA] bg-[#123D2A] text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-4">
            <div className="md:col-span-1">
              <Link to="/" className="font-display text-2xl font-bold tracking-tight text-white">
                PlayArena
              </Link>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Book Your Ground. Build Your Team. Play Your Game. Verified sports venues, squads, and weekend leagues in one place.
              </p>
            </div>
            <div>
              <h4 className="font-display text-sm font-semibold text-white">Platform</h4>
              <ul className="mt-3 space-y-2.5 text-sm text-white/75">
                <li><Link to="/grounds" className="hover:text-white">Explore Grounds</Link></li>
                <li><Link to="/sports" className="hover:text-white">Sports Categories</Link></li>
                <li><Link to="/tournaments" className="hover:text-white">Tournaments</Link></li>
                <li><Link to="/register" className="hover:text-white">List Your Ground</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display text-sm font-semibold text-white">Company</h4>
              <ul className="mt-3 space-y-2.5 text-sm text-white/75">
                <li><Link to="/about" className="hover:text-white">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-white">Contact & FAQ</Link></li>
                <li><Link to="/login" className="hover:text-white">Account Login</Link></li>
                <li><Link to="/register" className="hover:text-white">Create Account</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display text-sm font-semibold text-white">Contact</h4>
              <ul className="mt-3 space-y-2 text-sm text-white/75">
                <li>support@playarena.in</li>
                <li className="tabular-nums">+91 44 4812 9200</li>
                <li>Chennai · Bengaluru · Hyderabad</li>
                <li>Mon – Sun, 6:00 AM – 10:00 PM</li>
              </ul>
            </div>
          </div>
          <div className="mt-7 flex flex-col items-start justify-between gap-2 border-t border-white/15 pt-4 text-xs text-white/65 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} PlayArena. All rights reserved.</p>
            <p>Frontend preview mode with mock data separated for API integration.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
