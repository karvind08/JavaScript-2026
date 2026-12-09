function validateEmail(email) {
    try {
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {
            throw new Error("Email address cannot be empty.");
        }

        if (!emailPattern.test(email)) {
            throw new Error("Invalid email format.");
        }

        console.log("Valid Email Address: " + email);
    }
    catch (error) {
        console.log("Error: " + error.message);
    }
    finally {
        console.log("Validation Completed");
    }
}

validateEmail("john@example.com");
validateEmail("johnexample.com");
validateEmail("john@");
validateEmail("");