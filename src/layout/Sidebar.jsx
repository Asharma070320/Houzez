import { NavLink } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import { getNavItems } from "../constants/routes";
import {
  BarChart3,
  Building2,
  ClipboardCheck,
  ClipboardList,
  CreditCard,
  FileBarChart,
  FileText,
  FolderTree,
  GraduationCap,
  Layers3,
  LogOut,
  Mail,
  MapPin,
  Megaphone,
  Package,
  Search,
  Settings,
  ShieldCheck,
  Users,
  Users2,
  X,
  AlertCircle,
  Book,
  LayoutTemplate,
  SquareActivity,
  CircleQuestionMark,
  Milestone,
} from "lucide-react";
import logo from "../assets/QMSHomeLogo.png";
// Icon mapping
const iconMap = {
  BarChart3,
  LayoutTemplate,
  FolderTree,
  Layers3,
  Building2,
  ClipboardList,
  Package,
  Users,
  MapPin,
  AlertCircle,
  Book,
  SquareActivity,
  CreditCard,
  FileText,
  ShieldCheck,
  Search,
  Megaphone,
  Settings,
  Users2,
  GraduationCap,
  Mail,
  FileBarChart,
  ClipboardCheck,
  CircleQuestionMark,
  Milestone,
};

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navItems = getNavItems(user?.role);
  console.log("userRaole in sidebar", user);
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 bg-opacity-50 lg:hidden z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-50 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:static lg:shadow-none flex flex-col`}
      >
        {/* Logo Section - Fixed at top */}
        <div className="p-4">
          <div className=" space-x-3">
            {/* Replace this div with your logo image */}
            <div className="w-full h-10 p- mt-2 rounded-lg flex items-center justify-center">
              <img
                src={logo}
                alt="Houzez Logo"
                className="w-3/4  object-cover"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "block";
                }}
              />
              <span className="font-bold text-gray-900 hidden">H</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1 rounded-lg hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 pb-4 mt-5">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const Icon = iconMap[item.icon];

              return (
                <li key={item.id}>
                  <NavLink
                    to={item.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                        isActive
                          ? "bg-red-50 text-red-500 border border-red-200"
                          : "text-gray-500 hover:bg-gray-50"
                      }`
                    }
                  >
                    {Icon && <Icon className="w-5 h-5" />}
                    <span className="font-medium">{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Logout Button - Fixed at bottom */}
        <div className="p-2 border-t border-red-500 ">
          <button
            onClick={logout}
            className="w-full flex items-center space-x-3 px-3  text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
