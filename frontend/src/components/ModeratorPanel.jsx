import React, { useState, useEffect } from 'react';
import { attractionsAPI } from '../services/attractionsAPI';

const ModeratorPanel = ({ user }) => {
  const [attractions, setAttractions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadAttractions();
  }, []);

  const loadAttractions = async () => {
    try {
      const response = await attractionsAPI.getAttractions();
      setAttractions(response.data.attractions);
    } catch (error) {
      console.error('Ошибка загрузки достопримечательностей:', error);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await attractionsAPI.updateAttraction(id, { status: newStatus });
      loadAttractions();
      alert('Статус успешно обновлен');
    } catch (error) {
      alert('Ошибка обновления статуса: ' + error.response?.data?.message);
    }
  };

  const getStatusText = (status) => {
    const statuses = {
      'draft': 'Черновик',
      'published': 'Опубликовано',
      'archived': 'В архиве'
    };
    return statuses[status] || status;
  };

  const getStatusColor = (status) => {
    const colors = {
      'draft': 'bg-gray-100 text-gray-800',
      'published': 'bg-green-100 text-green-800',
      'archived': 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Панель модератора</h2>
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg font-medium mb-4">Модерация достопримечательностей</h3>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Название
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Категория
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Статус
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Действия
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {attractions.map((attraction) => (
                  <tr key={attraction.id}>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{attraction.title}</div>
                      <div className="text-sm text-gray-500">{attraction.short_description}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {attraction.category_name}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(attraction.status)}`}>
                        {getStatusText(attraction.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium space-x-2">
                      {attraction.status !== 'published' && (
                        <button
                          onClick={() => handleStatusChange(attraction.id, 'published')}
                          className="text-green-600 hover:text-green-900"
                        >
                          Опубликовать
                        </button>
                      )}
                      {attraction.status !== 'archived' && (
                        <button
                          onClick={() => handleStatusChange(attraction.id, 'archived')}
                          className="text-red-600 hover:text-red-900"
                        >
                          В архив
                        </button>
                      )}
                      {attraction.status !== 'draft' && (
                        <button
                          onClick={() => handleStatusChange(attraction.id, 'draft')}
                          className="text-gray-600 hover:text-gray-900"
                        >
                          В черновик
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModeratorPanel;