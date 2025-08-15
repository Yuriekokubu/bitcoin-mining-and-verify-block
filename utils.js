// utils.js

const BigInt = require('big-integer');

// ฟังก์ชันสำหรับคำนวณ Target จาก Difficulty
function getTargetFromDifficulty(difficulty) {
    const maxTarget = '00000000FFFF0000000000000000000000000000000000000000000000000000';
    const maxTargetBigInt = BigInt(maxTarget, 16);
    const targetBigInt = maxTargetBigInt.divide(difficulty);

    let targetHex = targetBigInt.toString(16);
    while (targetHex.length < 64) {
        targetHex = '0' + targetHex;
    }
    return targetHex;
}

// ส่งออกฟังก์ชันเพื่อให้ไฟล์อื่นสามารถเรียกใช้ได้
module.exports = { getTargetFromDifficulty };