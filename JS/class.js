class student {
    constructor() {
        this.name = "";
        this.class = "";
        this.age = "";
        this.gender = "";
        this.location = "";
    }
    formatText(value) {
        return value.trim().replace(/\s+/g, " ").replace(/\b\w/g, char => char.toUpperCase());
    }
    addStudent() {
        let name = prompt("Enter student name:");
        let studentClass = prompt("Enter class:");
        let age = prompt("Enter age:");
        let gender = prompt("Enter gender:");
        let location = prompt("Enter location:");

        if (!name || !studentClass || !age || !gender || !location ||
            !name.trim() || !studentClass.trim() || !age.trim() ||
            !gender.trim() || !location.trim()) {
            alert("Please don't leave any field empty!");
            return;
        }

        this.name = this.formatText(name);
        this.class = this.formatText(studentClass);
        this.age = age.trim();
        this.gender = this.formatText(gender);
        this.location = this.formatText(location);

        alert("Student details added successfully!");
    }

    editStudent() {
        let field = prompt("Which detail do you want to edit? (name, class, age, gender, location)");

        if (!field) {
            alert("Field cannot be empty!");
            return;
        }

        field = field.trim().toLowerCase();

        if (!["name", "class", "age", "gender", "location"].includes(field)) {
            alert("Invalid field!");
            return;
        }

        let newValue = prompt("Enter new " + field + ":");

        if (!newValue || !newValue.trim()) {
            alert("Value cannot be empty!");
            return;
        }

        if (confirm("Are you sure you want to edit " + field + "?")) {
            this[field] = field === "age" ? newValue.trim() : this.formatText(newValue);
            alert("Student details updated successfully!");
        }
    }
    deleteStudent() {
        if (confirm("Are you sure you want to delete all student details?")) {
            this.name = "";
            this.class = "";
            this.age = "";
            this.gender = "";
            this.location = "";

            alert("Student details deleted successfully!");
        }
    }
    displayStudent() {
        alert(
            "Student Details\n" +
            "Name: " + this.name + "\n" +
            "Class: " + this.class + "\n" +
            "Age: " + this.age + "\n" +
            "Gender: " + this.gender + "\n" +
            "Location: " + this.location
        );
    }
}
const student1 = new student();
let choice;
do {
    choice = prompt(
        "STUDENT MANAGEMENT\n" +
        "1. Add Student\n" +
        "2. Edit Student\n" +
        "3. Delete Student\n" +
        "4. Display Student\n" +
        "5. Exit\n\n" +
        "Enter your choice:"
    );

    switch (choice) {
        case "1":
            student1.addStudent();
            break;

        case "2":
            student1.editStudent();
            break;

        case "3":
            student1.deleteStudent();
            break;

        case "4":
            student1.displayStudent();
            break;

        case "5":
            alert("Exiting Student Management!");
            break;

        default:
            alert("Invalid choice!");
    }

} while (choice !== "5");
