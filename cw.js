// დავალება 1 - mode და bgColor

const mode = "dark";
let bgColor = "";

if (mode === "dark") {
    bgColor = "bg-dark";
}

console.log("1.", bgColor);


// დავალება 2 - ფასდაკლება

const discount = 10;
let displayText = "ფასდაკლება";

if (discount >= 10) {
    displayText = `დღის შეთავაზება ფასდაკლება ${discount} %`;
} else {
    displayText = `ფასდაკლება ${discount} %`;
}

console.log("2.", displayText);


// დავალება 3 - დრო (Ternary ოპერატორი)

const myTimeIs = 6;
let displayTimeText = "";

displayTimeText =
    myTimeIs > 10 && myTimeIs < 14
        ? "შუადღემშვიდობის"
        : myTimeIs > 14 && myTimeIs < 20
        ? "საღამომშვიდობის"
        : myTimeIs > 10
        ? "დილამშვიდობის"
        : "";

console.log("3.", displayTimeText);


// დავალება 4 - ასაკის შემოწმება

let myAge = 18;
let greetText = "";

greetText = myAge >= 18
    ? "თქვენ გაქვთ ამ გვერდის ნახვის უფლება"
    : "ამ გვერდზე წვდომა შეზღუდულია";

console.log("4.", greetText);


// დავალება 5 - ენების გადართვა (switch)

let lang = "ka";
let transText = "";

switch (lang) {
    case "ka":
        transText = "გამარჯობა!";
        break;

    case "en":
        transText = "Hello!";
        break;

    case "es":
        transText = "Hola!";
        break;

    case "gr":
        transText = "Γειά σου!";
        break;

    default:
        transText = "გამარჯობა!";
}

console.log("5.", transText);