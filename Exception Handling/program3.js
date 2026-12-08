function login(username, password) {
    try {
        if(username === "") {
            throw new Error("Username Required");
        }
        if(password.length < 6) {
            throw new Error("Password Too Short");
        }
        console.log("Login Successful");
    }
    catch(error) {
        console.log(error.message);
    }
}

login("Arvind", "123");
login("Arvind", "123wpepepep");
login("","123wpepepep");