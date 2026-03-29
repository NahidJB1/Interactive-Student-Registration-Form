<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registration Success</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="form-container">
        <h2>Registration Successful!</h2>
        
        <?php
        // Check if the form was submitted using the POST method
        if ($_SERVER["REQUEST_METHOD"] == "POST") {
            
            // Retrieve and sanitize form data to prevent XSS attacks
            $name = htmlspecialchars($_POST['name']);
            $email = htmlspecialchars($_POST['email']);
            $password = htmlspecialchars($_POST['password']); 
            $gender = isset($_POST['gender']) ? htmlspecialchars($_POST['gender']) : 'Not specified';
            $course = htmlspecialchars($_POST['course']);

            // Display the submitted data in a formatted way
            echo "<div style='background: #f9f9f9; padding: 15px; border-radius: 8px; margin-top: 15px;'>";
            echo "<p><strong>Name:</strong> " . $name . "</p><br>";
            echo "<p><strong>Email:</strong> " . $email . "</p><br>";
            echo "<p><strong>Password:</strong> <em>(Hidden for security, length: " . strlen($password) . " chars)</em></p><br>";
            echo "<p><strong>Gender:</strong> " . $gender . "</p><br>";
            echo "<p><strong>Course Enrolled:</strong> " . $course . "</p>";
            echo "</div>";

            echo "<br><a href='index.html' style='display:block; text-align:center; color:#667eea; text-decoration:none; font-weight:bold;'>&larr; Go Back</a>";
        } else {
            echo "<p style='color: red;'>Error: Invalid request method.</p>";
        }
        ?>
    </div>
</body>
</html>