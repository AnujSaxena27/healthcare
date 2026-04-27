import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Calendar, Stethoscope, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../ui/Card';
import { useState } from 'react';

const LINKS = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Patients', path: '/patients', icon: Users },
  { name: 'Appointments', path: '/appointments', icon: Calendar },
  { name: 'Patient Visits', path: '/patient-visits', icon: Stethoscope },
];

export const Sidebar = ({ isOpen, setOpen }) => {
  const location = useLocation();

  return (
    <aside 
      className={cn(
        "fixed lg:static inset-y-0 left-0 z-40 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 transform",
        isOpen ? "translate-x-0 w-64" : "-translate-x-full lg:translate-x-0 lg:w-20"
      )}
    >
      <div className="flex h-16 items-center justify-between px-4 border-b border-gray-200 dark:border-gray-800">
        {isOpen ? (
          <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-blue-500 bg-clip-text text-transparent truncate">
            CarediumX HIS
          </span>
        ) : (
          <span className="text-xl font-bold text-primary-600 hidden lg:block mx-auto">CX</span>
        )}
        <button 
          onClick={() => setOpen(!isOpen)}
          className="hidden lg:flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 absolute -right-4 border border-gray-200 dark:border-gray-700"
        >
          {isOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>
      </div>

      <nav className="p-4 space-y-2">
        {LINKS.map(link => {
          const isActive = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path));
          return (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group relative",
                isActive 
                  ? "bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-medium" 
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
              )}
            >
              <link.icon size={20} className={cn(isActive ? "text-primary-600 dark:text-primary-400" : "text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300")} />
              
              <span className={cn(
                "transition-opacity duration-200",
                !isOpen && "lg:hidden"
              )}>
                {link.name}
              </span>

              {!isOpen && (
                <div className="absolute left-full ml-6 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                  {link.name}
                </div>
              )}
            </Link>
          )
        })}
      </nav>
    </aside>
  );
};
