import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const homeByRole = {
  admin: '/admin',
  normal_user: '/stores',
  store_owner: '/owner',
};

export default function Home() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={homeByRole[user.role] || '/login'} replace />;
}
