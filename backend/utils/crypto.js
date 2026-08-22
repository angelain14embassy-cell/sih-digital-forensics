const crypto = require('crypto');

function generateSHA256(dataString) {
    return crypto.createHash('sha256').update(dataString).digest('hex');
}

function cleanPdfText(str) {
    if (!str) return "";
    return str
        .replace(/[^\x20-\x7E]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

module.exports = { generateSHA256, cleanPdfText };