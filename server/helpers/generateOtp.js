const crypto = require('crypto')

const verificationcode = crypto.randomBytes(3).toString("hex").toUpperCase();

module.exports = verificationcode