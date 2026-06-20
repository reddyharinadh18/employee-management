console.log("Employee Portal Started");



let employeeName = prompt("Enter Employee Name");
const employeeId = prompt("Enter Employee ID");
let department = prompt("Enter Department");
let salary = Number(prompt("Enter Salary"));
let isPermanent = confirm("Is Permanent Employee?");

console.log("\nEmployee Details");
console.log("----------------");
console.log("Name       :", employeeName);
console.log("ID         :", employeeId);
console.log("Department :", department);
console.log("Salary     :", salary);
console.log("Permanent  :", isPermanent);



let skills = [
"HTML",
"CSS",
"JavaScript",
"React",
"Git",
"Node.js"
];

console.log("\nEmployee Skills");
console.log("First Skill :", skills[0]);
console.log("Third Skill :", skills[2]);
console.log("Last Skill  :", skills[skills.length - 1]);
console.log("Total Skills:", skills.length);



const company = {
companyName: "Stackly IT",
location: "Coimbatore",
employees: 500,
technologies: [
"HTML",
"CSS",
"JavaScript",
"React",
"Node.js"
]
};

console.log("\nCompany Details");
console.log("Company Name      :", company.companyName);
console.log("Location          :", company.location);
console.log("Second Technology :", company.technologies[1]);
console.log("Total Technologies:", company.technologies.length);


let bonus = 5000;

let totalSalary = salary + bonus;
let tax = totalSalary * 0.10;
let salaryAfterTax = totalSalary - tax;

console.log("\nSalary Calculator");
console.log("Basic Salary      :", salary);
console.log("Bonus             :", bonus);
console.log("Total Salary      :", totalSalary);
console.log("Tax (10%)         :", tax);
console.log("Salary After Tax  :", salaryAfterTax);



let attendance = Number(
prompt("Enter Attendance Percentage")
);

let examStatus =
attendance >= 75
? "Eligible for Exam"
: "Not Eligible";

console.log("\nAttendance Checker");
console.log("Attendance :", attendance + "%");
console.log("Status     :", examStatus);



let username = prompt("Enter Username");
let password = prompt("Enter Password");

let loginStatus =
username === "admin" &&
password === "12345"
? "Login Successful"
: "Invalid Credentials";

console.log("\nLogin Verification");
console.log(loginStatus);



let productName = prompt("Enter Product Name");
let productPrice = Number(prompt("Enter Product Price"));
let quantity = Number(prompt("Enter Quantity"));

let totalBill = productPrice * quantity;

console.log("\nProduct Billing");
console.log("Product  :", productName);
console.log("Price    :", productPrice);
console.log("Quantity :", quantity);
console.log("Total    :", totalBill);



let visitors = 100;

console.log("\nIncrement & Decrement");

console.log("Original Value :", visitors);

console.log("Pre Increment  :", ++visitors);
console.log("Post Increment :", visitors++);
console.log("Pre Decrement  :", --visitors);
console.log("Post Decrement :", visitors--);

console.log("Final Value    :", visitors);


console.log("\nComparison Checker");

console.log(10 == "10");      // true
console.log(10 === "10");     // false
console.log(20 != "20");      // false
console.log(20 !== "20");     // true
console.log(5 < 10);          // true
console.log(15 >= 20);        // false
console.log(100 <= 100);      // true



let joinCompany = confirm(
"Do you want to join our company?"
);

joinCompany
? alert(`Welcome ${employeeName}`)
: alert("Thank You");


let experience = Number(
prompt("Enter Experience (Years)")
);

let experienceStatus =
experience >= 3
? "Experienced Employee"
: "Fresher";

let finalBonus =
experience >= 3
? 5000
: 2000;

let finalSalary = salary + finalBonus;

let employee = {
name: employeeName,
id: employeeId,
department: department,
experience: experience,
salary: salary
};


console.warn("Employee Portal Validation Completed");
console.error("Demo: console.error() method demonstration");
console.table(skills);

console.log("\n==============================");
console.log("      EMPLOYEE PORTAL");
console.log("==============================");

console.log(`Employee Name      : ${employee.name}`);
console.log(`Employee ID        : ${employee.id}`);
console.log(`Department         : ${employee.department}`);
console.log(`Experience         : ${employee.experience} Years`);
console.log(`Experience Status  : ${experienceStatus}`);
console.log(`Salary             : ₹${employee.salary}`);
console.log(`Bonus              : ₹${finalBonus}`);
console.log(`Final Salary       : ₹${finalSalary}`);
console.log(`Skills             : ${skills.join(", ")}`);
console.log(`Attendance         : ${attendance}%`);
console.log(`Exam Status        : ${examStatus}`);
console.log(`Login Status       : ${loginStatus}`);
console.log(`Company            : ${company.companyName}`);
console.log(`Location           : ${company.location}`);

console.log("==============================");

```
```
