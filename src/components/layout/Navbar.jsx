import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logoutAdmin, logoutUser } from '../../store/slices/authSlice';
import { Button } from '../ui/button';
import { Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { adminData, userData, userRole } = useSelector((state) => state.auth);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    if (userRole === 'admin') {
      dispatch(logoutAdmin());
      navigate('/admin/login');
    } else if (userRole === 'user') {
      dispatch(logoutUser());
      navigate('/user/login');
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className="border-b bg-background">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="text-xl font-bold text-primary">
            QuizMaster
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {!userRole && (
              <>
                <Link to="/" className="text-sm font-medium hover:text-primary">
                  Home
                </Link>
                <Link to="/quizzes" className="text-sm font-medium hover:text-primary">
                  Browse Quizzes
                </Link>
                <div className="flex items-center gap-2">
                  <Link to="/admin/login">
                    <Button variant="outline" size="sm">
                      Admin Login
                    </Button>
                  </Link>
                  <Link to="/user/login">
                    <Button size="sm">User Login</Button>
                  </Link>
                </div>
              </>
            )}

            {userRole === 'admin' && (
              <>
                <span className="text-sm">Welcome, {adminData?.name}</span>
                <Link to="/admin/dashboard">
                  <Button variant="outline" size="sm">
                    <LayoutDashboard className="h-4 w-4 mr-2" />
                    Dashboard
                  </Button>
                </Link>
                <Button variant="destructive" size="sm" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            )}

            {userRole === 'user' && (
              <>
                <span className="text-sm">Welcome, {userData?.name}</span>
                <Link to="/user/dashboard">
                  <Button variant="outline" size="sm">
                    <LayoutDashboard className="h-4 w-4 mr-2" />
                    Dashboard
                  </Button>
                </Link>
                <Link to="/quizzes">
                  <Button variant="ghost" size="sm">
                    Browse Quizzes
                  </Button>
                </Link>
                <Button variant="destructive" size="sm" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            )}
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {!userRole && (
              <>
                <Link
                  to="/"
                  className="block py-2 text-sm font-medium hover:text-primary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  to="/quizzes"
                  className="block py-2 text-sm font-medium hover:text-primary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Browse Quizzes
                </Link>
                <Link to="/admin/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" size="sm" className="w-full mb-2">
                    Admin Login
                  </Button>
                </Link>
                <Link to="/user/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button size="sm" className="w-full">
                    User Login
                  </Button>
                </Link>
              </>
            )}

            {userRole === 'admin' && (
              <>
                <div className="py-2 text-sm">Welcome, {adminData?.name}</div>
                <Link to="/admin/dashboard" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" size="sm" className="w-full mb-2">
                    <LayoutDashboard className="h-4 w-4 mr-2" />
                    Dashboard
                  </Button>
                </Link>
                <Button variant="destructive" size="sm" onClick={handleLogout} className="w-full">
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            )}

            {userRole === 'user' && (
              <>
                <div className="py-2 text-sm">Welcome, {userData?.name}</div>
                <Link to="/user/dashboard" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" size="sm" className="w-full mb-2">
                    <LayoutDashboard className="h-4 w-4 mr-2" />
                    Dashboard
                  </Button>
                </Link>
                <Link to="/quizzes" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="ghost" size="sm" className="w-full mb-2">
                    Browse Quizzes
                  </Button>
                </Link>
                <Button variant="destructive" size="sm" onClick={handleLogout} className="w-full">
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

