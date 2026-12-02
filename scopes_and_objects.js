let globalCount = 10;


function showScope() {
    let localCount = 5;

    console.log("Global Count:", globalCount);
    console.log("Local Count:", localCount);
}

showScope();

function modifyBoth() {
    globalCount = globalCount + 1;

    let localCount = 5;
    localCount = localCount + 1;

    console.log("Updated Global Count:", globalCount);
    console.log("Updated Local Count:", localCount);
}

modifyBoth();


function Student(firstName, lastName, age, course) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.course = course;
}


let student1 = new Student("Mika", "Mandindi", 21, "Web Development");
let student2 = new Student("John", "Smith", 22, "JavaScript");
let student3 = new Student("Sarah", "Jones", 20, "HTML");

console.log(student1);
console.log(student2);
console.log(student3);


let school = {
    name: "Life Choices Academy",
    location: {
        city: "Cape Town",
        province: "Western Cape"
    },
    course: {
        name: "Front-End Web Development",
        subject: "JavaScript"
    }
};

console.log(school);
