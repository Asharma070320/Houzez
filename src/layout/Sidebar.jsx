import { NavLink } from 'react-router';
import { ROUTES } from '../constent/routes';

const Sidebar = () => {
  return (
    <nav className="w-56 bg-white shadow-md p-4 hidden md:block">
      <ul className="space-y-2">
        <li>
          <NavLink
            to={ROUTES.PRIVATE.DASHBOARD}
            className={({ isActive }) => 
              `block px-4 py-2 rounded ${isActive ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`
            }
          >
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/profile"
            className={({ isActive }) => 
              `block px-4 py-2 rounded ${isActive ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`
            }
          >
            Profile
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/settings"
            className={({ isActive }) => 
              `block px-4 py-2 rounded ${isActive ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`
            }
          >
            Settings
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Sidebar;