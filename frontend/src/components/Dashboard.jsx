import React, { useState } from 'react';
import AdminPanel from './AdminPanel.jsx';
import ModeratorPanel from './ModeratorPanel.jsx';
import UserPanel from './UserPanel.jsx';

const Dashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('profile');

  const getRoleName = (role) => {
    const roles = {
      'admin': 'Администратор',
      'moderator': 'Модератор', 
      'user': 'Пользователь'
    };
    return roles[role] || role;
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Профиль пользователя</h3>
            <div className="space-y-3">
              <div className="flex">
                <span className="w-32 text-gray-600">Имя пользователя:</span>
                <span className="font-medium">{user.username}</span>
              </div>
              <div className="flex">
                <span className="w-32 text-gray-600">Email:</span>
                <span>{user.email}</span>
              </div>
              <div className="flex">
                <span className="w-32 text-gray-600">Имя:</span>
                <span>{user.first_name || 'Не указано'}</span>
              </div>
              <div className="flex">
                <span className="w-32 text-gray-600">Фамилия:</span>
                <span>{user.last_name || 'Не указано'}</span>
              </div>
              <div className="flex">
                <span className="w-32 text-gray-600">Роль:</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  user.role === 'admin' ? 'bg-red-100 text-red-800' :
                  user.role === 'moderator' ? 'bg-blue-100 text-blue-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {getRoleName(user.role)}
                </span>
              </div>
            </div>
          </div>
        );
      
      case 'attractions':
        return <UserPanel user={user} />;
      
      case 'moderation':
        return user.role === 'moderator' || user.role === 'admin' ? 
          <ModeratorPanel user={user} /> : null;
      
      case 'admin':
        return user.role === 'admin' ? 
          <AdminPanel user={user} /> : null;
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">Панель управления</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">
                {user.first_name ? `Привет, ${user.first_name}!` : `Привет, ${user.username}!`}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                user.role === 'admin' ? 'bg-red-100 text-red-800' :
                user.role === 'moderator' ? 'bg-blue-100 text-blue-800' :
                'bg-green-100 text-green-800'
              }`}>
                {getRoleName(user.role)}
              </span>
              <button
                onClick={onLogout}
                className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Выйти
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="border-b border-gray-200 mb-6">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('profile')}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'profile'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Профиль
              </button>
              
              <button
                onClick={() => setActiveTab('attractions')}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'attractions'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Достопримечательности
              </button>

              {(user.role === 'moderator' || user.role === 'admin') && (
                <button
                  onClick={() => setActiveTab('moderation')}
                  className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'moderation'
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Модерация
                </button>
              )}

              {user.role === 'admin' && (
                <button
                  onClick={() => setActiveTab('admin')}
                  className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'admin'
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Администрирование
                </button>
              )}
            </nav>
          </div>

          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;