const { globalError, ClientError } = require("shokhijakhon-error-handler");
const readDb = require("../utils/readFile");
const writeDb = require("../utils/writeFile");
const jwtService = require("../lib/jwt.service");

module.exports =  {
async REGISTER(req, res){
    try {
      let newUser = req.body;
    let users = await readDb("users")


    let checkUser = users.some((user) => user.email === newUser.email)
    if(checkUser) throw new ClientError("user already exist", 400);
    
    newUser = {
        id: users.length ? users[users.length - 1].id + 1 : 1,
        ...newUser,
        createdAt: new Date().toISOString(),
     
    }
    users.push(newUser);

    await writeDb("users", users);

    let accessToken = jwtService.creatToken({ user_id: newUser.id});

    return res.status(201).json({message: "user successfully registered", status: 201, accessToken });
    
        
    } catch (err) {
        return globalError(err, res)

        
    }
},
async LOGIN(req, res){
    try {
        let user = req.body;

        let users = await readDb("users");

        let findUser = users.find((u) => u.email === user.email);
        if(!findUser) throw new ClientError("user not found", 400);

        if(user.password !== findUser.password) throw new ClientError("User not found", 404); 
            let accessToken = jwtService.creatToken({ user_id: findUser.id});
 

          return res.status(200).json({message: "user successfully registered", status: 200, accessToken });


        
    } catch (err) {
        return globalError(err, res)

        
    }
}

}