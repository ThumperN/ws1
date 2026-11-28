
function getMenuPrice(menu) {
    switch (menu) {
        // ตั้งใจรวม case เพราะทั้ง 3 เมนูราคาเท่ากัน
        case "ข้าวผัด":
        case "ข้าวมันไก่":
        case "ข้าวหมูแดง":
            return 50;

        case "ผัดไทย":
            return 60;

        case "ต้มยำกุ้ง":
            return 120;

        default:
            return 0;
    }
}

function getSizeMultiplier(size) {
    switch (size) {
        case "ธรรมดา":
            return 1;

        case "พิเศษ":
            return 1.5;

        case "จัมโบ้":
            return 2;

        default:
            return 1;
    }
}

// รายการอาหารที่สั่ง
const orders = [
    { menu: "ข้าวผัด", size: "ธรรมดา", qty: 1 },
    { menu: "ผัดไทย", size: "พิเศษ", qty: 2 },
    { menu: "ต้มยำกุ้ง", size: "จัมโบ้", qty: 1 },
    { menu: "ข้าวมันไก่", size: "ธรรมดา", qty: 2 },
    { menu: "พิซซ่า", size: "พิเศษ", qty: 1 }
];

let totalPrice = 0;

console.log("===== รายการอาหาร =====");

for (const order of orders) {
    const price = getMenuPrice(order.menu);
    const multiplier = getSizeMultiplier(order.size);
    const itemTotal = price * multiplier * order.qty;

    totalPrice += itemTotal;

    console.log(
        `${order.menu} (${order.size}) x${order.qty} = ${itemTotal} บาท`
    );
}

console.log("-----------------------");
console.log("รวมทั้งหมด:", totalPrice, "บาท");
