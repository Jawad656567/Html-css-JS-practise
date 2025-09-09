<?php
// Simple PHP backend for form processing
header('Content-Type: application/json');

// Handle form submission
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $response = array();
    
    // Get form data
    $name = isset($_POST['name']) ? trim($_POST['name']) : '';
    $email = isset($_POST['email']) ? trim($_POST['email']) : '';
    $subject = isset($_POST['subject']) ? trim($_POST['subject']) : '';
    $message = isset($_POST['message']) ? trim($_POST['message']) : '';
    
    // Basic validation
    if (empty($name) || empty($email) || empty($subject) || empty($message)) {
        $response['success'] = false;
        $response['message'] = 'All fields are required.';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $response['success'] = false;
        $response['message'] = 'Please enter a valid email address.';
    } else {
        // Here you would typically send an email or save to database
        // For demo purposes, we'll just return success
        
        // Example email sending (uncomment and configure as needed):
        /*
        $to = 'your-email@example.com';
        $headers = 'From: ' . $email . "\r\n" .
                  'Reply-To: ' . $email . "\r\n" .
                  'X-Mailer: PHP/' . phpversion();
        
        $emailBody = "Name: $name\n";
        $emailBody .= "Email: $email\n";
        $emailBody .= "Subject: $subject\n\n";
        $emailBody .= "Message:\n$message";
        
        if (mail($to, "Contact Form: $subject", $emailBody, $headers)) {
            $response['success'] = true;
            $response['message'] = 'Thank you! Your message has been sent successfully.';
        } else {
            $response['success'] = false;
            $response['message'] = 'Sorry, there was an error sending your message.';
        }
        */
        
        // For demo - just return success
        $response['success'] = true;
        $response['message'] = 'Thank you! Your message has been sent successfully.';
        
        // Log the contact (optional)
        $logEntry = date('Y-m-d H:i:s') . " - Name: $name, Email: $email, Subject: $subject\n";
        file_put_contents('contact_log.txt', $logEntry, FILE_APPEND | LOCK_EX);
    }
    
    echo json_encode($response);
    exit;
}

// If not POST request, redirect to main page
header('Location: index.html');
exit;
?>
