import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Users, Settings, Award, Calendar } from 'lucide-react';
import useAuthStore from '../store/authStore';

const Sidebar = () => {
  const location = useLocation();
  const { user } = useAuthStore();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: Home, roles: ['Admin', 'Instructor', 'Student'] },
    { name: 'Courses', path: '/courses', icon: BookOpen, roles: ['Admin', 'Instructor', 'Student'] },
    { name: 'Attendance', path: '/attendance', icon: Calendar, roles: ['Instructor', 'Student'] },
    { name: 'Users', path: '/users', icon: Users, roles: ['Admin'] },
    { name: 'Certificates', path: '/certificates', icon: Award, roles: ['Student'] },
    { name: 'Settings', path: '/settings', icon: Settings, roles: ['Admin', 'Instructor', 'Student'] },
  ];

  const filteredNav = navItems.filter(item => item.roles.includes(user?.role));

  return (
    <div className="flex flex-col w-64 bg-white border-r h-full">
      <div className="flex items-center justify-center h-16 border-b">
        <span className="text-2xl font-bold text-indigo-600">Classio LMS</span>
      </div>
      <div className="flex flex-col flex-1 overflow-y-auto">
        <nav className="flex-1 px-4 py-4 space-y-2">
          {filteredNav.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-indigo-50 text-indigo-700' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-indigo-700' : 'text-gray-400'}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
