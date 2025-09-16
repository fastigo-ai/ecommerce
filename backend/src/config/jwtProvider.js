const jwt = require('jsonwebtoken')

const SECRET_KEY = 'sdabsadbfsbfjsdnkjsnsadknkjsnfknfaksdfkndkasndckn'
const generateToken=(userId)=>{
    const token = jwt.sign({userId},SECRET_KEY,{expresIn:"48h"})
    return token;
}


const getUserIdFromToken = (token)=>{
    const decodedToken=jwt.verify(token,SECRET_KEY)
    return decodedToken.userId
}

module.exports={getUserIdFromToken, generateToken}