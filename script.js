// ES6 Class to represent a User
class User {
    constructor(name, email, password, phone) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
    }

    displayInfo() {
        return `
            Name: ${this.name}
            Email: ${this.email}
            Phone: ${this.phone}
        `;
    }
}

// ES6 Class to handle the form
class RegistrationForm {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.init();
    }

    init() {
        this.form.addEventListener('submit', (event) => {
            event.preventDefault();
            this.registerUser();
        });
    }

    registerUser() {
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        const phone = document.getElementById('phone').value.trim();

        // Create a new user object
        const newUser = new User(name, email, password, phone);

        // Simple validation example
        if (this.validateUser(newUser)) {
            alert("User registered successfully!\n" + newUser.displayInfo());
            this.form.reset();
        } else {
            alert("Please fill out all fields correctly.");
        }
    }

    validateUser(user) {
        return (
            user.name.length > 0 &&
            /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(user.email) &&
            user.password.length >= 6 &&
            /^[0-9]{10}$/.test(user.phone)
        );
    }
}

// Initialize the registration form logic
const regForm = new RegistrationForm('registrationForm');
