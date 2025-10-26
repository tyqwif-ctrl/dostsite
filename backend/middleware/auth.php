<?php
require_once __DIR__ . '/../models/Session.php';

class AuthMiddleware {
    private $db;
    private $session;

    public function __construct($db) {
        $this->db = $db;
        $this->session = new Session($db);
    }

    public function authenticate($token) {
        if (empty($token)) {
            return false;
        }

        $this->session->cleanup();

        $session_data = $this->session->validate($token);
        return $session_data ? $session_data : false;
    }

    public function generateToken($user_id) {
        $token = bin2hex(random_bytes(32));
        $expires_at = date('Y-m-d H:i:s', strtotime('+1 day'));
        
        $this->session->user_id = $user_id;
        $this->session->token = $token;
        $this->session->expires_at = $expires_at;
        
        if ($this->session->create()) {
            return $token;
        }
        
        return false;
    }
}
?>