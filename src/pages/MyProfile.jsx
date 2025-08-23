import React, { useEffect, useState } from 'react';
import API from '../utils/config';
import { decodeToken } from '../utils/jwtDecode';

export default function MyProfile() {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Получаем ID пользователя из JWT
  const user = decodeToken(localStorage.getItem('accessToken') || '');
  const userId = user?.sid; // Предполагается, что sid — это userId

  // Загружаем профиль
  useEffect(() => {
    if (!userId) {
      setError("Не удалось получить ID пользователя.");
      setLoading(false);
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await API(`/UserProfile/get-user-profile-by-id?id=${userId}`);
        setProfileData(response.data.data);
      } catch (err) {
        setError("Ошибка при загрузке профиля.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [userId]);

  // Форматирование даты рождения
  const formatDob = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  // Путь к изображению
  const avatarUrl = profileData?.image
    ? `http://37.27.29.18:8002/images/${profileData.image}`
    : 'https://via.placeholder.com/150'; // Заглушка

  // Меню навигации
  const menuItems = [
    { name: 'My Profile', active: true },
    { name: 'Address Book' },
    { name: 'My Payment Options' },
    { name: 'My Orders' },
    { name: 'My Returns' },
    { name: 'My Cancellations' },
    { name: 'My Wishlist' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Загрузка профиля...</p>
        </div>
      </div>
    );
  }

  if (error) {
    window.location.href = '/logIn'; 
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
          <span className="block sm:inline">{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <h1 className="text-xl font-bold text-gray-900">My Account</h1>
          </div>
          <nav className="hidden md:flex space-x-6 text-sm">
            <a href="/" className="text-gray-600 hover:text-red-600 transition">Home</a>
            <a href="#" className="text-gray-600 hover:text-red-600 transition">My Account</a>
          </nav>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Menu */}
          <aside className="md:w-64 flex-shrink-0">
            <nav className="space-y-2">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href="/whishlist"
                  className={`block px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    item.active
                      ? 'bg-red-100 text-red-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Profile</h2>

              {/* Avatar and Info */}
              <div className="flex flex-col md:flex-row gap-6 mb-8">
                <img
                  src={avatarUrl}
                  alt="Avatar"
                  className="h-32 w-32 rounded-full object-cover border-4 border-gray-200 shadow-md"
                />

                <div className="flex-1 space-y-4">
						<div>
                    <p className="text-sm text-gray-500">ID</p>
                    <p className="text-lg font-medium text-gray-900">{profileData?.userId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">First Name</p>
                    <p className="text-lg font-medium text-gray-900">{profileData?.userName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Last Name</p>
                    <p className="text-lg font-medium text-gray-900">{profileData?.lastName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-lg font-medium text-gray-900">{profileData?.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Phone Number</p>
                    <p className="text-lg font-medium text-gray-900">{profileData?.phoneNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Date of Birth</p>
                    <p className="text-lg font-medium text-gray-900">{formatDob(profileData?.dob)}</p>
                  </div>
                </div>
              </div>

              {/* Roles */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Roles</h3>
                <div className="flex flex-wrap gap-2">
                  {profileData?.userRoles?.map((role) => (
                    <span
                      key={role.id}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                    >
                      {role.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Password Change Section */}
              <div className="border-t pt-6">
                <h3 className="text-sm font-medium text-gray-700 mb-4">Password Changes</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="password"
                    placeholder="Current password"
                    className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                  <input
                    type="password"
                    placeholder="New password"
                    className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                  <input
                    type="password"
                    placeholder="Confirm new password"
                    className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
                <div className="mt-4 flex justify-end gap-3">
                  <button
                    className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-100 transition"
                  >
                    Cancel
                  </button>
                  <button
                    className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}