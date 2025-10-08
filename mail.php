<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'vendor/autoload.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = $_POST['contactName'] ?? '';
    $email = $_POST['contactEmail'] ?? '';
    $message = $_POST['contactMessage'] ?? '';

    $adminEmail = 'developerszain250@gmail.com'; // your Gmail
    $appPassword = 'wqqc preo wilp oquo';    // your app password

    try {
        // 1️⃣ --- EMAIL TO ADMIN (you) ---
        $mail = new PHPMailer(true);
        $mail->isSMTP();
        $mail->Host       = 'smtp.gmail.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = $adminEmail;
        $mail->Password   = $appPassword;
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = 587;

        $mail->setFrom($adminEmail, 'Portfolio Contact Form');
        $mail->addAddress($adminEmail); // you get this mail
        $mail->addReplyTo($email, $name);
        $mail->isHTML(true);
        $mail->Subject = "📩 New Contact Message from $name";
        $mail->Body = "
            <h3>New message received from your portfolio website</h3>
            <b>Name:</b> $name<br>
            <b>Email:</b> $email<br><br>
            <b>Message:</b><br> $message
        ";
        $mail->send();

        // 2️⃣ --- AUTO REPLY TO USER ---
        $autoReply = new PHPMailer(true);
        $autoReply->isSMTP();
        $autoReply->Host       = 'smtp.gmail.com';
        $autoReply->SMTPAuth   = true;
        $autoReply->Username   = $adminEmail;
        $autoReply->Password   = $appPassword;
        $autoReply->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $autoReply->Port       = 587;

        $autoReply->setFrom($adminEmail, 'Muhammad Zain - Portfolio');
        $autoReply->addAddress($email); // ✅ user email here
        $autoReply->isHTML(true);
        $autoReply->Subject = "✅ Thank You for Contacting Me!";
        $autoReply->Body = "
            <p>Dear <b>$name</b>,</p>
            <p>Thank you for reaching out! I’ve received your message and will get back to you soon.</p>
            <p>Best regards,<br><b>Muhammad Zain</b><br>Portfolio Website</p>
        ";

        $autoReply->send();

        echo json_encode(["success" => true, "message" => "Message sent successfully!"]);

    } catch (Exception $e) {
        echo json_encode(["success" => false, "message" => "Mailer Error: {$e->getMessage()}"]);
    }
}
?>
