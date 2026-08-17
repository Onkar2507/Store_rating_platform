import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Button from './Button';

const roleLabels = {
  admin: 'Administrator',
  normal_user: 'User',
  store_owner: 'Store Owner',
};

const navItems = {
  admin: [
    { label: 'Dashboard', to: '/admin' },
    { label: 'Users', to: '/admin/users' },
    { label: 'Stores', to: '/admin/stores' },
  ],
  normal_user: [
    { label: 'Stores', to: '/stores' },
  ],
  store_owner: [
    { label: 'Your store', to: '/owner' },
  ],
};

function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  function handleLogout() {
    setOpen(false);
    logout();
    navigate('/login');
  }

  const currentNavItems = user ? navItems[user.role] || [] : [];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="min-h-16 sm:h-[72px] flex items-center justify-between gap-3">

          {/* Brand */}
          <Link
            to="/"
            className="shrink-0 font-[family-name:var(--font-display)] text-lg sm:text-xl font-semibold tracking-tight"
          >
            <span className="text-ink-950">Roxiler</span>{' '}
            <span className="text-amber-600">Ratings</span>
          </Link>

          {user ? (
            <div className="flex items-center gap-2 sm:gap-6">

              {/* Navigation */}
              <nav className="hidden md:flex items-center gap-1">
                {currentNavItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/admin' || item.to === '/owner'}
                    className={({ isActive }) =>
                      [
                        'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-amber-50 text-amber-700'
                          : 'text-ink-500 hover:bg-slate-50 hover:text-ink-950',
                      ].join(' ')
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              {/* Account menu */}
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  onClick={() => setOpen((value) => !value)}
                  aria-expanded={open}
                  aria-haspopup="menu"
                  className={[
                    'flex items-center gap-3 rounded-xl px-2.5 py-2',
                    'transition-colors',
                    'hover:bg-slate-50',
                    open ? 'bg-slate-50' : '',
                  ].join(' ')}
                >
                  {/* Avatar */}
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 border border-slate-200 text-sm font-semibold text-ink-700">
                    {getInitials(user.name)}
                  </div>

                  {/* Name + role */}
                  <div className="hidden sm:block text-left leading-tight">
                    <div className="max-w-[190px] truncate text-sm font-medium text-ink-950">
                      {user.name}
                    </div>

                    <div className="mt-0.5 text-xs text-ink-500">
                      {roleLabels[user.role]}
                    </div>
                  </div>

                  {/* Chevron */}
                  <svg
                    className={[
                      'h-4 w-4 text-ink-400 transition-transform',
                      open ? 'rotate-180' : '',
                    ].join(' ')}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.51a.75.75 0 01-1.08 0l-4.25-4.51a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {/* Dropdown */}
                {open && (
                  <div
                    className="absolute right-0 mt-2 w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg"
                    role="menu"
                  >
                    <div className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-50 border border-amber-100 text-sm font-semibold text-amber-700">
                          {getInitials(user.name)}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-ink-950">
                            {user.name}
                          </p>

                          <p className="mt-0.5 text-xs text-ink-500">
                            {roleLabels[user.role]}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-slate-100" />

                    <div className="p-2">
                      <Link
                        to="/password"
                        onClick={() => setOpen(false)}
                        className="flex items-center rounded-xl px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-slate-50 transition-colors"
                        role="menuitem"
                      >
                        <svg
                          className="mr-3 h-4 w-4 text-ink-400"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 1a4 4 0 00-4 4v1H5a2 2 0 00-2 2v8a2 2 0 002 2h10a2 2 0 002-2V8a2 2 0 00-2-2h-1V5a4 4 0 00-4-4zm2.5 5V5a2.5 2.5 0 00-5 0v1h5zM10 11a1.5 1.5 0 011 2.598V15a1 1 0 11-2 0v-1.402A1.5 1.5 0 0110 11z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Change password
                      </Link>
                    </div>

                    <div className="border-t border-slate-100" />

                    <div className="p-2">
                      <Button
                        variant="secondary"
                        onClick={handleLogout}
                        className="w-full justify-start border-0 text-red-600 hover:bg-red-50 hover:text-red-700"
                      >
                        <svg
                          className="mr-3 h-4 w-4"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M3 3.5A1.5 1.5 0 014.5 2h6A1.5 1.5 0 0112 3.5V6a1 1 0 11-2 0V4H5v12h5v-2a1 1 0 112 0v2.5a1.5 1.5 0 01-1.5 1.5h-6A1.5 1.5 0 013 16.5v-13zM12.793 7.293a1 1 0 011.414 0l2.5 2.5a1 1 0 010 1.414l-2.5 2.5a1 1 0 11-1.414-1.414l.793-.793H8a1 1 0 110-2h5.586l-.793-.793a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Log out
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Logged-out navigation */
            <div className="flex items-center gap-1.5 sm:gap-3">
              <Link
                to="/login"
                className="px-2 py-2 sm:px-3 text-sm sm:text-base font-medium text-ink-600 hover:text-ink-950 transition-colors whitespace-nowrap"
              >
                Log in
              </Link>

              <Link
                to="/signup"
                className="inline-flex items-center justify-center rounded-lg bg-ink-900 text-white px-3.5 sm:px-4 py-2.5 text-sm sm:text-base font-medium hover:bg-ink-950 transition-colors whitespace-nowrap"
              >
                <span className="sm:hidden">Sign up</span>
                <span className="hidden sm:inline">Create account</span>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile navigation */}
        {user && currentNavItems.length > 0 && (
          <nav className="md:hidden flex items-center gap-1 pb-3 overflow-x-auto">
            {currentNavItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/admin' || item.to === '/owner'}
                className={({ isActive }) =>
                  [
                    'px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap',
                    isActive
                      ? 'bg-amber-50 text-amber-700'
                      : 'text-ink-500 hover:bg-slate-50',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}