import React, { useState, useEffect } from 'react';
import { attractionsAPI } from '../services/attractionsAPI';
import AttractionForm from './AttractionForm';

const AdminPanel = ({ user }) => {
  const [activeSection, setActiveSection] = useState('attractions');
  const [attractions, setAttractions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadAttractions();
    loadCategories();
  }, []);

  const loadAttractions = async () => {
    try {
      const response = await attractionsAPI.getAttractions();
      setAttractions(response.data.attractions);
    } catch (error) {
      console.error('Ошибка загрузки достопримечательностей:', error);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await attractionsAPI.getCategories();
      setCategories(response.data.categories);
    } catch (error) {
      console.error('Ошибка загрузки категорий:', error);
    }
  };

  const handleDeleteAttraction = async (id) => {
    if (window.confirm('Вы уверены, что хотите удалить эту достопримечательность?')) {
      try {
        await attractionsAPI.deleteAttraction(id);
        loadAttractions();
        alert('Достопримечательность успешно удалена');
      } catch (error) {
        alert('Ошибка удаления: ' + error.response?.data?.message);
      }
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
        <h2 className="text-2xl font-bold text-gray-900">Панель администратора</h2>
      </div>

      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveSection('attractions')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
              activeSection === 'attractions'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Достопримечательности
          </button>
          <button
            onClick={() => setActiveSection('categories')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
              activeSection === 'categories'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Категории
          </button>
          <button
            onClick={() => setActiveSection('add-attraction')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
              activeSection === 'add-attraction'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Добавить достопримечательность
          </button>
        </nav>
      </div>

      {activeSection === 'attractions' && (
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium mb-4">Управление достопримечательностями</h3>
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
                      Цена
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Действия
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {attractions.map((attraction) => (
                    <tr key={attraction.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{attraction.title}</div>
                        <div className="text-sm text-gray-500">{attraction.short_description}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {attraction.category_name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(attraction.status)}`}>
                          {getStatusText(attraction.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {attraction.price > 0 ? `${attraction.price} ₽` : 'Бесплатно'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        <button
                          onClick={() => setActiveSection(`edit-${attraction.id}`)}
                          className="text-indigo-600 hover:text-indigo-900"
                        >
                          Редактировать
                        </button>
                        <button
                          onClick={() => handleDeleteAttraction(attraction.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Удалить
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeSection === 'categories' && (
        <CategoriesManager 
          categories={categories} 
          onCategoryAdded={loadCategories} 
        />
      )}

      {activeSection === 'add-attraction' && (
        <AttractionForm 
          categories={categories}
          onSuccess={() => {
            setActiveSection('attractions');
            loadAttractions();
          }}
        />
      )}

      {activeSection.startsWith('edit-') && (
        <AttractionForm 
          attractionId={activeSection.replace('edit-', '')}
          categories={categories}
          onSuccess={() => {
            setActiveSection('attractions');
            loadAttractions();
          }}
        />
      )}
    </div>
  );
};

const CategoriesManager = ({ categories, onCategoryAdded }) => {
  const [newCategory, setNewCategory] = useState({ name: '', description: '' });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await attractionsAPI.createCategory(newCategory);
      setNewCategory({ name: '', description: '' });
      onCategoryAdded();
      alert('Категория успешно создана');
    } catch (error) {
      alert('Ошибка создания категории: ' + error.response?.data?.message);
    }
    
    setIsLoading(false);
  };

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg font-medium mb-4">Управление категориями</h3>
        
        <form onSubmit={handleSubmit} className="mb-6 p-4 border border-gray-200 rounded-lg">
          <h4 className="text-md font-medium mb-3">Добавить новую категорию</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Название категории</label>
              <input
                type="text"
                required
                value={newCategory.name}
                onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                placeholder="Например: Музеи"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Описание</label>
              <input
                type="text"
                value={newCategory.description}
                onChange={(e) => setNewCategory({...newCategory, description: e.target.value})}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                placeholder="Краткое описание категории"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="mt-3 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50"
          >
            {isLoading ? 'Создание...' : 'Создать категорию'}
          </button>
        </form>

        <div className="border border-gray-200 rounded-lg">
          <h4 className="text-md font-medium p-4 border-b border-gray-200">Существующие категории</h4>
          <div className="divide-y divide-gray-200">
            {categories.map((category) => (
              <div key={category.id} className="p-4">
                <div className="font-medium text-gray-900">{category.name}</div>
                <div className="text-sm text-gray-500">{category.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;