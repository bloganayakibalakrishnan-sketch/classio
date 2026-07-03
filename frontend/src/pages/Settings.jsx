import { useState, useEffect } from 'react';
import { User, Lock, Save, LayoutGrid } from 'lucide-react';
import toast from 'react-hot-toast';
import useAuthStore from '../store/authStore';

export default function Settings() {
  const { user, updateProfile, isLoading } = useAuthStore();
  
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
  });

  const [securityData, setSecurityData] = useState({
    password: '',
    confirmPassword: '',
  });

  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || '',
        email: user.email || '',
      });
    }
  }, [user]);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    if (!profileData.name || !profileData.email) return toast.error("Name and Email are required");
    
    const success = await updateProfile({ 
      name: profileData.name, 
      email: profileData.email 
    });
    
    if (success) {
      toast.success("Profile updated successfully!");
    }
  };

  const handleSecurityUpdate = async (e) => {
    e.preventDefault();
    if (!securityData.password) return toast.error("Please enter a new password");
    if (securityData.password !== securityData.confirmPassword) {
      return toast.error("Passwords do not match");
    }

    const success = await updateProfile({ password: securityData.password });
    
    if (success) {
      toast.success("Password updated successfully!");
      setSecurityData({ password: '', confirmPassword: '' });
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>
        <p className="text-gray-500 text-sm mt-1">Manage your account preferences and personal information.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Sidebar for Navigation / Info */}
        <div className="md:col-span-1 space-y-2">
          <div className="flex items-center gap-3 p-4 bg-indigo-50 text-indigo-700 rounded-xl font-medium border border-indigo-100">
            <User size={20} />
            <span>Profile Information</span>
          </div>
          <div className="flex items-center gap-3 p-4 text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition cursor-pointer">
            <Lock size={20} />
            <span>Security & Defaults</span>
          </div>
          <div className="flex items-center gap-3 p-4 text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition cursor-pointer">
            <LayoutGrid size={20} />
            <span>Preferences Space</span>
          </div>
        </div>

        {/* Right Content Panels */}
        <div className="md:col-span-2 space-y-8">
          
          {/* Profile Details Panel */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="border-b border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900">Personal Information</h2>
              <p className="text-sm text-gray-500 mt-1">Update your basic profile details here.</p>
            </div>
            
            <form onSubmit={handleProfileUpdate} className="p-6">
              <div className="flex flex-col gap-5">
                <div className="flex items-center gap-4 mb-2">
                  <div className="h-16 w-16 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold shadow-md">
                    {profileData.name.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div>
                    <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full mb-1">
                      {user?.role || 'Role'}
                    </span>
                    <p className="text-sm text-gray-500">Avatar generated from name</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-50 font-medium"
                >
                  <Save size={18} />
                  {isLoading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>

          {/* Security details Panel */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="border-b border-gray-100 p-6 flex items-center gap-3">
              <div className="p-2 bg-red-50 text-red-600 rounded-lg">
                <Lock size={20} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">Security</h2>
                <p className="text-sm text-gray-500">Ensure your account uses a strong password.</p>
              </div>
            </div>
            
            <form onSubmit={handleSecurityUpdate} className="p-6">
              <div className="flex flex-col gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                  <input
                    type="password"
                    value={securityData.password}
                    onChange={(e) => setSecurityData({ ...securityData, password: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                    placeholder="Enter new password"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    value={securityData.confirmPassword}
                    onChange={(e) => setSecurityData({ ...securityData, confirmPassword: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                    placeholder="Confirm new password"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex items-center gap-2 px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-black transition disabled:opacity-50 font-medium"
                >
                  <Lock size={18} />
                  {isLoading ? 'Updating...' : 'Update Password'}
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
