import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from './Button';

const roleLabels = {
  admin: 'Administrator',
  normal_user: 'User',
  store_owner: 'Store Owner',
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="border-b border-ink-300/70 bg-white">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="font-[family-name:var(--font-display)] font-semibold text-lg text-ink-950">
          Roxiler <span className="text-amber-600">Ratings</span>
        </Link>
        {user && (
          <div className="flex items-center gap-4">
            <div className="text-right leading-tight hidden sm:block">
              <div className="text-sm font-medium text-ink-900">{user.name}</div>
              <div className="text-xs text-ink-500">{roleLabels[user.role]}</div>
            </div>
            <Link
              to="/password"
              className="text-sm text-ink-500 hover:text-ink-900 transition-colors"
            >
              Change password
            </Link>
            <Button variant="secondary" onClick={handleLogout}>
              Log out
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
