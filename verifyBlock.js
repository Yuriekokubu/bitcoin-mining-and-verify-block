// verifyBlock.js

const SHA256 = require('crypto-js/sha256');
const BigInt = require('big-integer');
const { minedBlock, difficultyToMine } = require('./mining');
const { getTargetFromDifficulty } = require('./utils'); // นำเข้าฟังก์ชันจาก utils.js

function validateNonceBitcoinStyle(blockHeader, targetDifficulty) {
    const dataToHash = JSON.stringify(blockHeader);
    const hash1 = SHA256(dataToHash).toString();
    const blockHashHex = SHA256(hash1).toString();

    const targetHex = getTargetFromDifficulty(targetDifficulty);

    const blockHashBigInt = BigInt(blockHashHex, 16);
    const targetBigInt = BigInt(targetHex, 16);

    console.log(`\n---กำลังตรวจสอบบล็อกที่ได้รับ---`);
    console.log(`Hash ที่ Node คำนวณได้ (Hex): ${blockHashHex}`);
    console.log(`Target ที่ใช้ในการตรวจสอบ (Hex): ${targetHex}`);
    console.log(`Hash (BigInt): ${blockHashBigInt}`);
    console.log(`Target (BigInt): ${targetBigInt}`);

    return blockHashBigInt.lesserOrEquals(targetBigInt);
}

const isValid = validateNonceBitcoinStyle(minedBlock, difficultyToMine);

console.log(`\nค่า nonce ที่ได้รับ: ${minedBlock.nonce}`);
console.log(`ผลลัพธ์การตรวจสอบ: ${isValid}`);
if (isValid) {
    console.log('✅ Nonce นี้ถูกต้อง! Block นี้สามารถยอมรับได้');
} else {
    console.log('❌ Nonce นี้ไม่ถูกต้อง! Block นี้ต้องถูกปฏิเสธ');
}