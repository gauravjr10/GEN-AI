const jwt = require("jsonwebtoken")
const tokenblacklistModel = require("../models/blackList.modle")

async function authUser(req, res, next) {
    const token = req.cookies.token
    if (!token) {
       return res.status(401).json({
            message: "token not provided"
        })
    }
    const isTokenBlacklisted = await tokenblacklistModel.findOne({
        token
    })
    if(isTokenBlacklisted){
        return res.status(401).json({
            message:"token is innvalid"
        })
    }
    try {
  const decoded =  jwt.verify(token,process.env.JWT_SECRETS)
        req.user=decoded
        next()
    } catch (err) {
        return res.status(401).json({
            message:"invalid token"
        })
    }
}
module.exports = {authUser}