<?php
require_once __DIR__ . '/../models/User.php';
require_once __DIR__ . '/../models/Attraction.php';
require_once __DIR__ . '/../middleware/auth.php';

class AuthController {
    private $db;
    private $auth;

    public function __construct($db) {
        $this->db = $db;
        $this->auth = new AuthMiddleware($db);
    }

    public function register($data) {
        $user = new User($this->db);
        
        $user->username = $data['username'];
        $user->email = $data['email'];
        $user->password = $data['password'];
        $user->first_name = $data['first_name'] ?? '';
        $user->last_name = $data['last_name'] ?? '';
        $user->role = 'user';

        if ($user->usernameExists()) {
            return ['success' => false, 'message' => 'Имя пользователя уже занято'];
        }

        if ($user->emailExists()) {
            return ['success' => false, 'message' => 'Email уже зарегистрирован'];
        }

        if ($user->register()) {
            return ['success' => true, 'message' => 'Пользователь успешно зарегистрирован'];
        }

        return ['success' => false, 'message' => 'Ошибка регистрации'];
    }

    public function login($data) {
        $user = new User($this->db);
        
        $user->username = $data['username'];
        $user->password = $data['password'];

        if ($user->login()) {
            $token = $this->auth->generateToken($user->id);
            
            if ($token) {
                return [
                    'success' => true,
                    'token' => $token,
                    'user' => [
                        'id' => $user->id,
                        'username' => $user->username,
                        'email' => $user->email,
                        'first_name' => $user->first_name,
                        'last_name' => $user->last_name,
                        'role' => $user->role
                    ]
                ];
            }
        }

        return ['success' => false, 'message' => 'Неверные учетные данные'];
    }

    public function logout($token) {
        $session = new Session($this->db);
        return $session->delete($token);
    }

    public function getCurrentUser($token) {
        $session_data = $this->auth->authenticate($token);
        
        if ($session_data) {
            $user = new User($this->db);
            return $user->getUserById($session_data['user_id']);
        }
        
        return false;
    }
}
?>