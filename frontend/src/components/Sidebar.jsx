import { NavLink } from 'react-router-dom';
import { FiHome, FiCheckSquare, FiUser } from 'react-icons/fi';

const Sidebar = () => {
  const navItems = [
    { to: '/dashboard', icon: FiHome, label: 'Dashboard' },
    { to: '/tasks', icon: FiCheckSquare, label: 'Tasks' },
    { to: '/profile', icon: FiUser, label: 'Profile' }
  ];

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 shadow-md min-h-screen p-4">
      <nav className="space-y-2">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`
            }
          >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
