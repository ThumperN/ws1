
function login(inputUser, inputPass, role, isActive, age) {
    // ตรวจสอบชื่อผู้ใช้และรหัสผ่านก่อน
    if (inputUser !== "admin" || inputPass !== "ce385pass") {
        return "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง";
    }

    // ตรวจสอบสถานะบัญชี
    if (isActive === false) {
        return "บัญชีนี้ถูกระงับการใช้งาน";
    }

    // ตรวจสอบอายุ
    if (age < 18) {
        return "อายุไม่ถึงเกณฑ์";
    }

    // ตรวจสอบสิทธิ์ผู้ใช้งาน
    if (role === "อาจารย์") {
        return "เข้าสู่ระบบสำเร็จ (สิทธิ์ผู้ดูแล)";
    } else if (role === "นักศึกษา") {
        return "เข้าสู่ระบบสำเร็จ (สิทธิ์ทั่วไป)";
    }
}

// ทดสอบการเข้าสู่ระบบ 6 กรณี
const testCases = [
    ["admin", "ce385pass", "อาจารย์", true, 25],
    ["admin", "ce385pass", "นักศึกษา", true, 20],
    ["admin", "wrongpass", "อาจารย์", true, 25],
    ["wronguser", "ce385pass", "นักศึกษา", true, 20],
    ["admin", "ce385pass", "นักศึกษา", false, 20],
    ["admin", "ce385pass", "นักศึกษา", true, 16]
];

for (const test of testCases) {
    console.log(login(...test));
}

/*
คำถามท้ายข้อ

1. ต้องตรวจ username และ password ก่อน role
เพราะต้องยืนยันตัวตนก่อน ถึงจะตรวจสอบสิทธิ์ได้

2. ถ้าตรวจอายุก่อนยืนยันตัวตน
อาจทำให้คนที่ยังไม่ได้เข้าสู่ระบบรู้ข้อมูลเงื่อนไขภายในของระบบ
*/
