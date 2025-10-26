<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Credentials: true");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Получаем данные запроса
$method = $_SERVER['REQUEST_METHOD'];
$input = json_decode(file_get_contents("php://input"), true) ?? [];
$action = $_GET['action'] ?? $input['action'] ?? '';

// Простые мок данные для теста
$testUsers = [
    'admin' => [
        'id' => 1,
        'username' => 'admin',
        'email' => 'admin@site.ru',
        'first_name' => 'Администратор',
        'last_name' => 'Системы',
        'role' => 'admin'
    ],
    'moderator' => [
        'id' => 2,
        'username' => 'moderator', 
        'email' => 'moderator@site.ru',
        'first_name' => 'Модератор',
        'last_name' => 'Команды',
        'role' => 'moderator'
    ],
    'user1' => [
        'id' => 3,
        'username' => 'user1',
        'email' => 'user1@site.ru',
        'first_name' => 'Иван',
        'last_name' => 'Петров', 
        'role' => 'user'
    ]
];

try {
    // Логин
    if ($method == 'POST' && $action == 'login') {
        $username = $input['username'] ?? '';
        $password = $input['password'] ?? '';
        
        if (isset($testUsers[$username]) && $password === 'password') {
            $user = $testUsers[$username];
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "token" => "test-token-" . $user['id'],
                "user" => $user
            ]);
        } else {
            http_response_code(401);
            echo json_encode([
                "success" => false,
                "message" => "Неверные учетные данные"
            ]);
        }
    }
    
    // Проверка токена
    else if ($method == 'GET' && $action == 'me') {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? '';
        
        if (preg_match('/Bearer\s(test-token-(\d+))/', $authHeader, $matches)) {
            $userId = $matches[2];
            $user = null;
            
            foreach ($testUsers as $testUser) {
                if ($testUser['id'] == $userId) {
                    $user = $testUser;
                    break;
                }
            }
            
            if ($user) {
                echo json_encode(["success" => true, "user" => $user]);
            } else {
                http_response_code(401);
                echo json_encode(["success" => false, "message" => "User not found"]);
            }
        } else {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No token"]);
        }
    }
    
    // Регистрация
    else if ($method == 'POST' && $action == 'register') {
        http_response_code(201);
        echo json_encode([
            "success" => true,
            "message" => "Пользователь успешно зарегистрирован"
        ]);
    }
    
    // Логаут
    else if ($method == 'POST' && $action == 'logout') {
        echo json_encode(["success" => true, "message" => "Logged out"]);
    }
    
    // Достопримечательности
    else if ($method == 'GET' && $action == 'attractions') {
        $attractions = [
            [
                'id' => 1,
                'title' => 'Исторический музей',
                'short_description' => 'Национальный исторический музей с богатой коллекцией',
                'category_name' => 'Музеи',
                'status' => 'published',
                'price' => 500.00,
                'address' => 'ул. Историческая, 1'
            ],
            [
                'id' => 2,
                'title' => 'Центральный парк',
                'short_description' => 'Городской парк для отдыха и прогулок',
                'category_name' => 'Парки', 
                'status' => 'published',
                'price' => 0.00,
                'address' => 'ул. Парковая, 15'
            ]
        ];
        echo json_encode(['success' => true, 'attractions' => $attractions]);
    }
    
    // Категории
    else if ($method == 'GET' && $action == 'categories') {
        $categories = [
            ['id' => 1, 'name' => 'Музеи', 'description' => 'Художественные, исторические и научные музеи'],
            ['id' => 2, 'name' => 'Парки', 'description' => 'Городские парки, сады и зоны отдыха'],
            ['id' => 3, 'name' => 'Архитектура', 'description' => 'Исторические здания и архитектурные памятники']
        ];
        echo json_encode(['success' => true, 'categories' => $categories]);
    }
    
    // Корневой endpoint
    else if ($method == 'GET' && empty($action)) {
        echo json_encode([
            "success" => true,
            "message" => "Backend API работает!",
            "timestamp" => date('Y-m-d H:i:s'),
            "available_actions" => ["login", "register", "logout", "me", "attractions", "categories"]
        ]);
    }
    
    // По умолчанию
    else {
        http_response_code(404);
        echo json_encode([
            "success" => false, 
            "message" => "Action not found: " . $action,
            "available_actions" => ["login", "register", "logout", "me", "attractions", "categories"]
        ]);
    }
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Server error: " . $e->getMessage()]);
}
?>