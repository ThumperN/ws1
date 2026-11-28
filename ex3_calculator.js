
const workshopRaw = 48;
const attendance = 9;
const project = 17;
const midterm = 15;
const final = 24;

// กำหนดคะแนนเต็มและคะแนนเป้าหมาย
const workshopFull = 60;
const workshopWeight = 20;
const totalFull = 100;
const targetScore = 80;

// แปลงคะแนน Workshop ตามสูตรของวิชา
const workshopScore = (workshopRaw / workshopFull) * workshopWeight;

// คำนวณคะแนนรวม
const totalScore =
    workshopScore + attendance + project + midterm + final;

// คำนวณเปอร์เซ็นต์และคะแนนที่ยังขาด
const percentage = (totalScore / totalFull) * totalFull;
const remainingScore = targetScore - totalScore;

// แสดงผลคะแนน
console.log(`
===== สรุปคะแนน =====
คะแนน Workshop : ${workshopScore.toFixed(2)}
คะแนนรวม       : ${totalScore.toFixed(2)}
คิดเป็น         : ${percentage.toFixed(2)}%
คะแนนที่ขาดจาก 80 : ${remainingScore.toFixed(2)}
=====================
`);
