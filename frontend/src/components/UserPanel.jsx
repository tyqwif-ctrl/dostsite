import React, { useState, useEffect } from 'react';
import { attractionsAPI } from '../services/attractionsAPI';

const UserPanel = ({ user }) => {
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
      'draft': 'bg-yellow-100 text-yellow-800',
      'published': 'bg-green-100 text-green-800',
      'archived': 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Достопримечательности</h2>
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg font-medium mb-4">Список достопримечательностей</h3>
          {attractions.length === 0 ? (
            <p className="text-gray-500">Достопримечательностей пока нет</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {attractions.map((attraction) => (
                <div key={attraction.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg font-medium text-gray-900">{attraction.title}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(attraction.status)}`}>
                      {getStatusText(attraction.status)}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2 text-sm">{attraction.short_description}</p>
                  <div className="text-sm text-gray-500 mb-2">
                    <strong>Категория:</strong> {attraction.category_name}
                  </div>
                  <div className="text-sm text-gray-500 mb-2">
                    <strong>Адрес:</strong> {attraction.address || 'Не указан'}
                  </div>
                  <div className="text-sm text-gray-500 mb-2">
                    <strong>Цена:</strong> {attraction.price > 0 ? `${attraction.price} ₽` : 'Бесплатно'}
                  </div>
                  <div className="text-sm text-gray-500">
                    <strong>Часы работы:</strong> {attraction.working_hours || 'Не указаны'}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserPanel;