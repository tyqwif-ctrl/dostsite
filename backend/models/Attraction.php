<?php
require_once __DIR__ . '/../config/database.php';
class Attraction {
    private $conn;
    private $table = "attractions";

    public $id;
    public $title;
    public $description;
    public $short_description;
    public $address;
    public $latitude;
    public $longitude;
    public $category_id;
    public $price;
    public $working_hours;
    public $contact_phone;
    public $website;
    public $status;
    public $featured;
    public $created_by;
    public $created_at;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function create() {
        $query = "INSERT INTO " . $this->table . " 
                  SET title=:title, description=:description, short_description=:short_description,
                      address=:address, latitude=:latitude, longitude=:longitude, category_id=:category_id,
                      price=:price, working_hours=:working_hours, contact_phone=:contact_phone,
                      website=:website, status=:status, featured=:featured, created_by=:created_by";
        
        $stmt = $this->conn->prepare($query);
        
        $stmt->bindParam(":title", $this->title);
        $stmt->bindParam(":description", $this->description);
        $stmt->bindParam(":short_description", $this->short_description);
        $stmt->bindParam(":address", $this->address);
        $stmt->bindParam(":latitude", $this->latitude);
        $stmt->bindParam(":longitude", $this->longitude);
        $stmt->bindParam(":category_id", $this->category_id);
        $stmt->bindParam(":price", $this->price);
        $stmt->bindParam(":working_hours", $this->working_hours);
        $stmt->bindParam(":contact_phone", $this->contact_phone);
        $stmt->bindParam(":website", $this->website);
        $stmt->bindParam(":status", $this->status);
        $stmt->bindParam(":featured", $this->featured);
        $stmt->bindParam(":created_by", $this->created_by);
        
        return $stmt->execute();
    }

    public function update() {
        $query = "UPDATE " . $this->table . " 
                  SET title=:title, description=:description, short_description=:short_description,
                      address=:address, latitude=:latitude, longitude=:longitude, category_id=:category_id,
                      price=:price, working_hours=:working_hours, contact_phone=:contact_phone,
                      website=:website, status=:status, featured=:featured
                  WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);
        
        $stmt->bindParam(":title", $this->title);
        $stmt->bindParam(":description", $this->description);
        $stmt->bindParam(":short_description", $this->short_description);
        $stmt->bindParam(":address", $this->address);
        $stmt->bindParam(":latitude", $this->latitude);
        $stmt->bindParam(":longitude", $this->longitude);
        $stmt->bindParam(":category_id", $this->category_id);
        $stmt->bindParam(":price", $this->price);
        $stmt->bindParam(":working_hours", $this->working_hours);
        $stmt->bindParam(":contact_phone", $this->contact_phone);
        $stmt->bindParam(":website", $this->website);
        $stmt->bindParam(":status", $this->status);
        $stmt->bindParam(":featured", $this->featured);
        $stmt->bindParam(":id", $this->id);
        
        return $stmt->execute();
    }

    public function getAttractions($filters = []) {
        $query = "SELECT a.*, c.name as category_name, u.username as author_username 
                  FROM " . $this->table . " a 
                  LEFT JOIN categories c ON a.category_id = c.id 
                  LEFT JOIN users u ON a.created_by = u.id 
                  WHERE 1=1";
        
        if (isset($filters['status'])) {
            $query .= " AND a.status = :status";
        }
        
        if (isset($filters['category_id'])) {
            $query .= " AND a.category_id = :category_id";
        }
        
        if (isset($filters['featured'])) {
            $query .= " AND a.featured = :featured";
        }
        
        if (isset($filters['search'])) {
            $query .= " AND (a.title LIKE :search OR a.description LIKE :search)";
        }
        
        $query .= " ORDER BY a.created_at DESC";
        
        $stmt = $this->conn->prepare($query);
        
        if (isset($filters['status'])) {
            $stmt->bindParam(":status", $filters['status']);
        }
        
        if (isset($filters['category_id'])) {
            $stmt->bindParam(":category_id", $filters['category_id']);
        }
        
        if (isset($filters['featured'])) {
            $stmt->bindParam(":featured", $filters['featured']);
        }
        
        if (isset($filters['search'])) {
            $searchTerm = "%" . $filters['search'] . "%";
            $stmt->bindParam(":search", $searchTerm);
        }
        
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getAttractionById($id) {
        $query = "SELECT a.*, c.name as category_name, u.username as author_username 
                  FROM " . $this->table . " a 
                  LEFT JOIN categories c ON a.category_id = c.id 
                  LEFT JOIN users u ON a.created_by = u.id 
                  WHERE a.id = :id";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $id);
        $stmt->execute();
        
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function delete($id) {
        $query = "DELETE FROM " . $this->table . " WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $id);
        return $stmt->execute();
    }

    public function updateStatus($id, $status) {
        $query = "UPDATE " . $this->table . " SET status = :status WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":status", $status);
        $stmt->bindParam(":id", $id);
        return $stmt->execute();
    }
}
?>