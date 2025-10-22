let name = "Elina";
console.log(name);

let age = 33;
console.log(`I am ${age} years`);

let x = 20;
let y = 35;
let totalNum = x + y;
console.log(totalNum);

const city = "Kyiv";
console.log(`I live in ${city}`);

let email = "missflash96@gmail.com";
const atIndex = email.indexOf("@");
console.log(atIndex);

let namePart = email.slice(0, atIndex);
let domain = email.slice(atIndex);
console.log(namePart);
console.log(domain);

const price = 24;
const message = `The cost of the product is ${price} UAH`;
console.log(message);

const firstName = "Elina";
const lastName = "Reznichenko";
const fullName = `${firstName} ${lastName}`;
console.log(fullName);

const a = 10;
const b = 25;
const c = 15;

const addding = a + b + c;
console.log(addding);
const deducting = a - b - c;
console.log(deducting);
const multipl = a * b * c;
console.log(multipl);
const divid = a / b / c;
console.log(divid);

const radius = 5;
const area = Math.PI * radius ** 2;
console.log(area);

const someString = "Hello world";
const stringLen = someString.length;
console.log(stringLen);

const someString2 = "Monkey job";
const firstLetter = someString2[0];
const lastLetter = someString2[someString2.length - 1];
console.log(firstLetter, lastLetter);

const str1 = "Hello";
const str2 = "world";

const str1Len = str1[str1.length - 1];
const str2Len = str2[str2.length - 1];
console.log(str1Len, str2Len);
const add = str1Len + str2Len;
console.log(add);

const userValue = 10;
const addRes = userValue * 5 ** 2;
console.log(addRes);

const apples = 47;
const grapes = 135;
const total = apples + grapes;
console.log(total);
const diff = grapes - apples;
console.log(diff);

let students = 100;
students += 50;
console.log(students);

const result = 108 + 223 - 2 * 5;
console.log(result);

const companyName = "Cyberdyne Systems";
const repairBots = 150;
const defenceBots = 50;
const message1 = `${companyName} has ${repairBots + defenceBots} in stock`;
console.log(message1); // "Cyberdyne Systems has 200 bots in stock"
