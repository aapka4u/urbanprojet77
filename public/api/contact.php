<?php
/**
 * Contact Form Handler for URBAN PROJET 77
 * Simple PHP mail handler for Hostinger hosting
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

// Get JSON input
$input = file_get_contents('php://input');
$data = json_decode($input, true);

// Honeypot check - if 'website' field is filled, it's a bot
if (!empty($data['website'])) {
    // Silently pretend success but don't send email
    echo json_encode(['success' => true, 'message' => 'Message envoyé avec succès']);
    exit;
}

// Validate required fields
$required = ['name', 'email', 'subject', 'message'];
foreach ($required as $field) {
    if (empty($data[$field])) {
        http_response_code(400);
        echo json_encode(['error' => "Field '$field' is required"]);
        exit;
    }
}

// Sanitize input
$name = htmlspecialchars(trim($data['name']));
$email = filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL);
$phone = isset($data['phone']) ? htmlspecialchars(trim($data['phone'])) : '';
$subject = htmlspecialchars(trim($data['subject']));
$message = htmlspecialchars(trim($data['message']));

// Validate email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid email address']);
    exit;
}

// Email configuration
$to = getenv('HOSTINGER_CONTACT_EMAIL') ?: 'contact@urbanprojet77.com';
$emailSubject = "Contact URBAN PROJET 77: " . $subject;
$emailBody = "Nouveau message de contact\n\n";
$emailBody .= "Nom: $name\n";
$emailBody .= "Email: $email\n";
if ($phone) {
    $emailBody .= "Téléphone: $phone\n";
}
$emailBody .= "Sujet: $subject\n\n";
$emailBody .= "Message:\n$message\n";

$headers = "From: $email\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Send email
$success = mail($to, $emailSubject, $emailBody, $headers);

if ($success) {
    http_response_code(200);
    echo json_encode(['success' => true, 'message' => 'Message envoyé avec succès']);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Erreur lors de l\'envoi du message']);
}
?>

