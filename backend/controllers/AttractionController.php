<?php
require_once __DIR__ . '/../models/Attraction.php';
require_once __DIR__ . '/../models/Category.php';
require_once __DIR__ . '/../middleware/auth.php';

class AttractionController {
    private $db;
    private $auth;

    public function __construct($db) {
        $this->db = $db;
        $this->auth = new AuthMiddleware($db);
    }

    public function createAttraction($token, $data) {
        $session_data = $this->auth->authenticate($token);
        
        if ($session_data && in_array($session_data['role'], ['admin', 'moderator'])) {
            $attraction = new Attraction($this->db);
            
            $attraction->title = $data['title'];
            $attraction->description = $data['description'];
            $attraction->short_description = $data['short_description'] ?? '';
            $attraction->address = $data['address'] ?? '';
            $attraction->latitude = $data['latitude'] ?? null;
            $attraction->longitude = $data['longitude'] ?? null;
            $attraction->category_id = $data['category_id'];
            $attraction->price = $data['price'] ?? 0;
            $attraction->working_hours = $data['working_hours'] ?? '';
            $attraction->contact_phone = $data['contact_phone'] ?? '';
            $attraction->website = $data['website'] ?? '';
            $attraction->status = $data['status'] ?? 'draft';
            $attraction->featured = $data['featured'] ?? false;
            $attraction->created_by = $session_data['user_id'];
            
            if ($attraction->create()) {
                return [
                    'success' => true, 
                    'message' => 'Достопримечательность успешно создана',
                    'id' => $this->db->lastInsertId()
                ];
            }
        }
        
        return ['success' => false, 'message' => 'Ошибка создания достопримечательности'];
    }

    public function updateAttraction($token, $id, $data) {
        $session_data = $this->auth->authenticate($token);
        
        if ($session_data && in_array($session_data['role'], ['admin', 'moderator'])) {
            $attraction = new Attraction($this->db);
            $attraction->id = $id;
            
            $attraction->title = $data['title'];
            $attraction->description = $data['description'];
            $attraction->short_description = $data['short_description'] ?? '';
            $attraction->address = $data['address'] ?? '';
            $attraction->latitude = $data['latitude'] ?? null;
            $attraction->longitude = $data['longitude'] ?? null;
            $attraction->category_id = $data['category_id'];
            $attraction->price = $data['price'] ?? 0;
            $attraction->working_hours = $data['working_hours'] ?? '';
            $attraction->contact_phone = $data['contact_phone'] ?? '';
            $attraction->website = $data['website'] ?? '';
            $attraction->status = $data['status'] ?? 'draft';
            $attraction->featured = $data['featured'] ?? false;
            
            if ($attraction->update()) {
                return ['success' => true, 'message' => 'Достопримечательность успешно обновлена'];
            }
        }
        
        return ['success' => false, 'message' => 'Ошибка обновления достопримечательности'];
    }

    public function getAttractions($token = null, $filters = []) {
        $attraction = new Attraction($this->db);
        
        if ($token) {
            $session_data = $this->auth->authenticate($token);
            if ($session_data && in_array($session_data['role'], ['admin', 'moderator'])) {
                return $attraction->getAttractions($filters);
            }
        }
        
        $filters['status'] = 'published';
        return $attraction->getAttractions($filters);
    }

    public function getAttraction($id, $token = null) {
        $attraction = new Attraction($this->db);
        $attraction_data = $attraction->getAttractionById($id);
        
        if (!$attraction_data) {
            return ['success' => false, 'message' => 'Достопримечательность не найдена'];
        }
        
        if ($attraction_data['status'] !== 'published' && $token) {
            $session_data = $this->auth->authenticate($token);
            if (!$session_data || !in_array($session_data['role'], ['admin', 'moderator'])) {
                return ['success' => false, 'message' => 'Достопримечательность не доступна'];
            }
        } elseif ($attraction_data['status'] !== 'published') {
            return ['success' => false, 'message' => 'Достопримечательность не доступна'];
        }
        
        return ['success' => true, 'attraction' => $attraction_data];
    }

    public function deleteAttraction($token, $id) {
        $session_data = $this->auth->authenticate($token);
        
        if ($session_data && $session_data['role'] == 'admin') {
            $attraction = new Attraction($this->db);
            if ($attraction->delete($id)) {
                return ['success' => true, 'message' => 'Достопримечательность удалена'];
            }
        }
        
        return ['success' => false, 'message' => 'Ошибка удаления достопримечательности'];
    }

    public function getCategories() {
        $category = new Category($this->db);
        return $category->getAll();
    }

    public function createCategory($token, $data) {
        $session_data = $this->auth->authenticate($token);
        
        if ($session_data && $session_data['role'] == 'admin') {
            $category = new Category($this->db);
            $category->name = $data['name'];
            $category->description = $data['description'] ?? '';
            $category->created_by = $session_data['user_id'];
            
            if ($category->create()) {
                return ['success' => true, 'message' => 'Категория успешно создана'];
            }
        }
        
        return ['success' => false, 'message' => 'Ошибка создания категории'];
    }
}
?>