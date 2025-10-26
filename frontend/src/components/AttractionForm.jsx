import React, { useState, useEffect } from 'react';
import { attractionsAPI } from '../services/attractionsAPI';

const AttractionForm = ({ attractionId, categories, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    short_description: '',
    address: '',
    latitude: '',
    longitude: '',
    category_id: '',
    price: '',
    working_hours: '',
    contact_phone: '',
    website: '',
    status: 'draft',
    featured: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (attractionId) {
      loadAttraction();
      setIsEditing(true);
    }
  }, [attractionId]);

  const loadAttraction = async () => {
    try {
      const response = await attractionsAPI.getAttraction(attractionId);
      const attraction = response.data.attraction;
      
      setFormData({
        title: attraction.title || '',
        description: attraction.description || '',
        short_description: attraction.short_description || '',
        address: attraction.address || '',
        latitude: attraction.latitude || '',
        longitude: attraction.longitude || '',
        category_id: attraction.category_id || '',
        price: attraction.price || '',
        working_hours: attraction.working_hours || '',
        contact_phone: attraction.contact_phone || '',
        website: attraction.website || '',
        status: attraction.status || 'draft',
        featured: attraction.featured || false
      });
    } catch (error) {
      alert('Ошибка загрузки достопримечательности: ' + error.response?.data?.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const submitData = {
        ...formData,
        price: parseFloat(formData.price) || 0,
        latitude: formData.latitude ? parseFloat(formData.latitude) : null,
        longitude: formData.longitude ? parseFloat(formData.longitude) : null,
        category_id: parseInt(formData.category_id)
      };

      if (isEditing) {
        await attractionsAPI.updateAttraction(attractionId, submitData);
        alert('Достопримечательность успешно обновлена!');
      } else {
        await attractionsAPI.createAttraction(submitData);
        alert('Достопримечательность успешно создана!');
      }
      
      onSuccess();
    } catch (error) {
      alert(`Ошибка ${isEditing ? 'обновления' : 'создания'}: ` + error.response?.data?.message);
    }
    
    setIsLoading(false);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg font-medium mb-4">
          {isEditing ? 'Редактирование достопримечательности' : 'Добавление новой достопримечательности'}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Название *</label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                placeholder="Введите название достопримечательности"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Категория *</label>
              <select
                name="category_id"
                required
                value={formData.category_id}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              >
                <option value="">Выберите категорию</option>
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Краткое описание</label>
            <input
              type="text"
              name="short_description"
              value={formData.short_description}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="Краткое описание для карточек"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Полное описание *</label>
            <textarea
              name="description"
              required
              rows="4"
              value={formData.description}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="Подробное описание достопримечательности"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Адрес</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                placeholder="Полный адрес"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Телефон</label>
              <input
                type="text"
                name="contact_phone"
                value={formData.contact_phone}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                placeholder="+7 XXX XXX-XX-XX"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Веб-сайт</label>
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                placeholder="https://example.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Широта</label>
              <input
                type="number"
                step="any"
                name="latitude"
                value={formData.latitude}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                placeholder="55.7558"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Долгота</label>
              <input
                type="number"
                step="any"
                name="longitude"
                value={formData.longitude}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                placeholder="37.6173"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Цена (₽)</label>
              <input
                type="number"
                step="0.01"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Часы работы</label>
              <input
                type="text"
                name="working_hours"
                value={formData.working_hours}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                placeholder="Пн-Пт: 9:00-18:00, Сб-Вс: 10:00-16:00"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleChange}
                  className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
                />
                <label className="ml-2 block text-sm text-gray-700">
                  Рекомендованная достопримечательность
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Статус</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                >
                  <option value="draft">Черновик</option>
                  <option value="published">Опубликовано</option>
                  <option value="archived">В архиве</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => onSuccess()}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50"
            >
              {isLoading ? 'Сохранение...' : (isEditing ? 'Обновить' : 'Создать')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AttractionForm;