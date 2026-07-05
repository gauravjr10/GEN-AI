const {Router} = require("express")
const authController = require("../controllers/auth.controller")
const authRouter= Router()
const authMiddleware = require("../middleware/auth.middleware")

/**
 * @route POST /api/auth/register
 * @description register a new user
 * @access public
 */
authRouter.post("/register", authController.registerUserController)

/**
 * @route POST /api/auth/login
 * @description login user with email and password
 * @access public
 */
authRouter.post("/login", authController.loginUserController)
/**
 * @route get /api/auth/logout
 * @description clear token from user cookies and add it in the blacklist
 * @access public
 */
authRouter.get("/logout", authController.logoutUserController)
/**
 * @route get /api/auth/get-me
 * @description get the current logged in user details
 * @access private
 */
authRouter.get("/get-me",authMiddleware.authUser , authController.getMeController)

module.exports=authRouter