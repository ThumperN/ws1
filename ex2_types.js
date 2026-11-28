const text = "สวัสดี";
const number = 20;
const isStudent = true;
let emptyValue;
const nullValue = null;
const fruits = ["Apple", "Banana", "Orange"];

// แสดงค่าและชนิดข้อมูล
console.log("ค่า:", text, "| ชนิด:", typeof text);
console.log("ค่า:", number, "| ชนิด:", typeof number);
console.log("ค่า:", isStudent, "| ชนิด:", typeof isStudent);
console.log("ค่า:", emptyValue, "| ชนิด:", typeof emptyValue);
console.log("ค่า:", nullValue, "| ชนิด:", typeof nullValue);
console.log("ค่า:", fruits, "| ชนิด:", typeof fruits);

// ตรวจสอบ typeof
console.log("\n===== คำถาม =====");
console.log("typeof null:", typeof null);
console.log("typeof undefined:", typeof emptyValue);

const nanValue = Number("abc");
console.log("typeof NaN:", typeof nanValue);
console.log("เป็น NaN หรือไม่:", Number.isNaN(nanValue));

// แปลงชนิดข้อมูล
const inputAge = "20";
const inputScore = "85.5";

const ageNumber = Number(inputAge);
const scoreNumber = Number(inputScore);

console.log("\n===== แปลงชนิดข้อมูล =====");
console.log("อายุบวก 5:", ageNumber + 5);
console.log("คะแนน:", scoreNumber.toFixed(1));

console.log("inputAge === 20:", inputAge === 20);
console.log("Number(inputAge) === 20:", Number(inputAge) === 20);
