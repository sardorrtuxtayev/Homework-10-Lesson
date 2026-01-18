const { sign, verify } = require("jsonwebtoken");

module.exports = {
    creatToken: (payload) => sign(payload, process.env.SECRET_TOKEN_KEY),
    parseToken: (token) => verify(token, process.env.SECRET_TOKEN_KEY)
}