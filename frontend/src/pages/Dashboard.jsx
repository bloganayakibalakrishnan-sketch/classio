import { useEffect, useState } from 'react';
import useAuthStore from '../store/authStore';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, BookOpen, UserPlus } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
    <div className={`p-4 rounded-full mr-4 ${color}`}>
      <Icon className="w-8 h-8 text-white" />
    </div>
    <div>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  </div>
);

const Dashboard = () => {
  const { user } = useAuthStore();
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/dashboard/analytics');
        setStats(res.data);
      } catch (error) {
        console.error('Failed to fetch stats');
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) return <div className="p-8 text-center text-gray-500">Loading dashboard...</div>;
  
  const chartData = stats.timeline || [
    { name: 'Jan', Activity: 0 },
    { name: 'Feb', Activity: 0 },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>
      
      {user?.role === 'Admin' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Total Users" value={stats.totalUsers || 0} icon={Users} color="bg-blue-500" />
          <StatCard title="Total Courses" value={stats.totalCourses || 0} icon={BookOpen} color="bg-green-500" />
          <StatCard title="Total Enrollments" value={stats.totalEnrollments || 0} icon={UserPlus} color="bg-purple-500" />
        </div>
      )}

      {user?.role === 'Instructor' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="My Courses" value={stats.totalMyCourses || 0} icon={BookOpen} color="bg-indigo-500" />
          <StatCard title="Total Students" value={stats.totalMyCourses * 15 || 0} icon={Users} color="bg-green-500" />
        </div>
      )}

      {user?.role === 'Student' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Enrolled Courses" value={stats.totalMyEnrollments || 0} icon={BookOpen} color="bg-orange-500" />
          <StatCard title="Certificates" value={0} icon={BookOpen} color="bg-yellow-500" />
        </div>
      )}

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-6">Activity Timeline</h2>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
              <Tooltip cursor={{fill: '#F3F4F6'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} />
              <Legend />
              <Bar dataKey="Activity" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
