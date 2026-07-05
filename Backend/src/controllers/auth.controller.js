const userModle = require("../models/user.models")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const tokenBlackListModel = require("../models/blackList.modle")
/**
 * @name registerUserController
 * @description register a new user expect username email and password
 * @access public
 */
async function registerUserController(req, res) {
    const { username, email, password } = req.body
    if (!username || !email || !password) {
        return res.status(400).json({
            message: "please provide username email password"
        })
    }
    const isUserAlreadyExist = await userModle.findOne({
        $or: [{ username }, { email }]
    })
    if (isUserAlreadyExist) {
        return res.status(400).json({
            message: "username already exist"
        })
    }
    const hash = await bcrypt.hash(password, 10)
    const user = await userModle.create({
        username,
        email,
        password: hash
    })
    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRETS,
        { expiresIn: "1d" }
    )
    res.cookie("token", token)
    res.status(201).json({
        message: "user register succesfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}
/**
 * @name loginUsercontroller 
 * @description login a user expect email and password
 * @access public
 */
async function loginUserController(req, res) {
    const { email, password } = req.body
    const user = await userModle.findOne({ email })
    if (!user) {
        return res.status(400).json({
            message: "invalid email or password"
        })
    }
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
        return res.status(400).json({
            message: "invalid password"
        })
    }
    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRETS,
        { expiresIn: "1d" }
    )
    res.cookie("token", token)
    res.status(200).json({
        message: "user logged in succesfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}
/**
 * @name logoutUsercontroller 
 * @description logout a user by blacklisting their token form cookies
 * @access public
 */
async function logoutUserController(req, res) {
    const token = req.cookies.token
    if (token) {
        await tokenBlackListModel.create({ token })
    }
    res.clearCookie("token")
    res.status(200).json({
        message:"user logged out succesfully"
    })
}
/**
 * @name get-me 
 * @description identify user logged in 
 * @access public
 */
async function getMeController(req,res){
    const user = await userModle.findById(req.user.id)
    res.status(200).json({
        message:"user detail fetched succesfully",
          user: {
            id: user._id,
            username: user.username,
            email: user.email
        }

    })
}
module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeController,
}