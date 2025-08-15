// mining.js

const SHA256 = require('crypto-js/sha256');
const BigInt = require('big-integer');
const { getTargetFromDifficulty } = require('./utils'); // นำเข้าฟังก์ชันจาก utils.js

function mineBlock(blockHeader, difficultyToMine) {
    let nonce = 0;
    const targetHex = getTargetFromDifficulty(difficultyToMine);
    const targetBigInt = BigInt(targetHex, 16);

    console.log('กำลังเริ่มการขุด...');
    while (true) {
        blockHeader.nonce = nonce;
        const dataToHash = JSON.stringify(blockHeader);

        const hash1 = SHA256(dataToHash).toString();
        const hash2 = SHA256(hash1).toString();

        const blockHashBigInt = BigInt(hash2, 16);

        console.log(`กำลังลอง... Nonce: ${nonce}, Hash: ${hash2}`);

        if (blockHashBigInt.lesserOrEquals(targetBigInt)) {
            console.log(`\n---✅ ขุดสำเร็จ! ✅---`);
            console.log(`Nonce ที่ใช้: ${nonce}`);
            console.log(`Hash ที่เข้าเป้า: ${hash2}`);
            console.log(`Target: ${targetHex}`);
            console.log(`Timestamp ของบล็อก: ${blockHeader.timestamp}`);
            return blockHeader;
        }
        nonce++;
    }
}

// ค่า Difficulty ของ Bitcoin ณ ตอนนี้ (สมมติว่าเป็นค่าที่แน่นอน)
const realBitcoinDifficulty = 1;

const blockData = {
    version: 1,
    previousHash: '00000000000000000001a182b8d0e74f1b5c4f34d3d1a4a838b0e8b0e27f4d2f',
    merkleRoot: '2f4f1d431c3e8e1f5c6f3d2f1f5e8e1f3c4d2d1f4c3e8e1f1d431c3e8e1f5c6f',
    timestamp: Date.now(),
};

const minedBlock = mineBlock(blockData, realBitcoinDifficulty);

module.exports = { minedBlock, difficultyToMine: realBitcoinDifficulty };