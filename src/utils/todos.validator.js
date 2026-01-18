const { ClientError, globalError } = require("shokhijakhon-error-handler");

module.exports = async (req, res, next) => {
  
try {

   let newTodo = req.body;

   
if(!newTodo.title) throw new ClientError("title is required", 400);
if(!newTodo.description) throw new ClientError("description is required", 400 );
next();
} catch (err) {
    return globalError(err, res)
    
}

};