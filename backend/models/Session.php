<?php
require_once __DIR__ . '/../config/database.php';
class Session {
    private $conn;
    private $table = "user_sessions";

    public $id;
    public $user_id;
    public $token;
    public $expires_at;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function create() {
        $query = "INSERT INTO " . $this->table . " 
                  SET user_id=:user_id, token=:token, expires_at=:expires_at";
        
        $stmt = $this->conn->prepare($query);
        
        $stmt->bindParam(":user_id", $this->user_id);
        $stmt->bindParam(":token", $this->token);
        $stmt->bindParam(":expires_at", $this->expires_at);
        
        return $stmt->execute();
    }

    public function validate($token) {
        $query = "SELECT us.*, u.username, u.email, u.role 
                  FROM " . $this->table . " us
                  JOIN users u ON us.user_id = u.id
                  WHERE us.token = :token AND us.expires_at > NOW() AND u.is_active = 1";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":token", $token);
        $stmt->execute();
        
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function delete($token) {
        $query = "DELETE FROM " . $this->table . " WHERE token = :token";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":token", $token);
        return $stmt->execute();
    }

    public function cleanup() {
        $query = "DELETE FROM " . $this->table . " WHERE expires_at <= NOW()";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute();
    }
}
?>