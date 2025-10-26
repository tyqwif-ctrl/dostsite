import React, { useState } from 'react';

const Login = ({ onLogin, onSwitchToRegister }) => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Временная имитация входа
    if (credentials.username === 'admin' && credentials.password === 'password') {
      onLogin({
        id: 1,
        username: 'admin',
        email: 'admin@site.ru',
        first_name: 'Администратор',
        last_name: 'Системы',
        role: 'admin'
      });
    } else if (credentials.username === 'moderator' && credentials.password === 'password') {
      onLogin({
        id: 2,
        username: 'moderator',
        email: 'moderator@site.ru',
        first_name: 'Модератор',
        last_name: 'Команды',
        role: 'moderator'
      });
    } else if (credentials.username === 'user1' && credentials.password === 'password') {
      onLogin({
        id: 3,
        username: 'user1',
        email: 'user1@site.ru',
        first_name: 'Иван',
        last_name: 'Петров',
        role: 'user'
      });
    } else {
      setError('Неверные учетные данные');
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Вход в систему
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Имя пользователя
              </label>
              <input
                type="text"
                required
                value={credentials.username}
                onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Введите имя пользователя"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Пароль
              </label>
              <input
                type="password"
                required
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Введите пароль"
              />
            </div>

            {error && (
              <div className="rounded-md bg-red-50 p-4">
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 disabled:opacity-50"
            >
              {isLoading ? 'Вход...' : 'Войти'}
            </button>

            <div className="text-center">
              <button
                type="button"
                onClick={onSwitchToRegister}
                className="text-indigo-600 hover:text-indigo-500 text-sm font-medium"
              >
                Нет аккаунта? Зарегистрироваться
              </button>
            </div>

            <div className="mt-4 p-4 bg-yellow-50 rounded-md">
              <h4 className="text-sm font-medium text-yellow-800">Тестовые аккаунты:</h4>
              <div className="text-xs text-yellow-700 mt-1">
                <div>admin / password</div>
                <div>moderator / password</div>
                <div>user1 / password</div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;