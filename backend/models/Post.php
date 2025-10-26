<?php
class Post {
    private $conn;
    private $table = "posts";

    public $id;
    public $user_id;
    public $title;
    public $content;
    public $status;
    public $created_at;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function create() {
        $query = "INSERT INTO " . $this->table . " 
                  SET user_id=:user_id, title=:title, content=:content, status=:status";
        
        $stmt = $this->conn->prepare($query);
        
        $stmt->bindParam(":user_id", $this->user_id);
        $stmt->bindParam(":title", $this->title);
        $stmt->bindParam(":content", $this->content);
        $stmt->bindParam(":status", $this->status);
        
        return $stmt->execute();
    }

    public function getPosts($user_id = null, $status = null) {
        $query = "SELECT p.*, u.username, u.first_name, u.last_name 
                  FROM " . $this->table . " p 
                  LEFT JOIN users u ON p.user_id = u.id 
                  WHERE 1=1";
        
        if ($user_id) {
            $query .= " AND p.user_id = :user_id";
        }
        
        if ($status) {
            $query .= " AND p.status = :status";
        }
        
        $query .= " ORDER BY p.created_at DESC";
        
        $stmt = $this->conn->prepare($query);
        
        if ($user_id) {
            $stmt->bindParam(":user_id", $user_id);
        }
        
        if ($status) {
            $stmt->bindParam(":status", $status);
        }
        
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function updateStatus($post_id, $status) {
        $query = "UPDATE " . $this->table . " SET status = :status WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":status", $status);
        $stmt->bindParam(":id", $post_id);
        return $stmt->execute();
    }

    public function delete($post_id) {
        $query = "DELETE FROM " . $this->table . " WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $post_id);
        return $stmt->execute();
    }
}
?>