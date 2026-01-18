const {globalError ,ClientError } = require("shokhijakhon-error-handler");

module.exports = async (req, res, next) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

try {

   let newUser = req.body;

   
if(!newUser.email) throw new ClientError("email is required", 400);
if(!emailRegex.test(newUser.email)) throw new ClientError("email is not valid", 400);
if(!newUser.password) throw new ClientError("password is required", 400 );
next();
} catch (err) {
    return globalError(err, res)
    
}

};