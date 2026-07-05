const express = require("express")
const interviewRouter = express.Router()
const authMiddleware = require("../middleware/auth.middleware")
const interviewController = require("../controllers/interview.controller")
const upload = require("../middleware/file.middleware")
/**
 * @route post /api/interview
 * @accesss private
 * @description generate a detail report on basis of user self description resume pdf job description 
 */
interviewRouter.post("/",authMiddleware.authUser ,upload.single("resume"), interviewController.generateInterviewReportController)

/**
 * @route GET/api/interview/report/:interviewID
 * @accesss private
 * @description get interview report by interviewID
 */


interviewRouter.get("/report/:interviewID", authMiddleware.authUser, interviewController.getInterviewReportByIDController)
/**
 * @route GET/api/interview
 * @accesss private
 * @description get all interview reports for the authenticated user
 */
interviewRouter.get("/", authMiddleware.authUser, interviewController.getAllInterviewReportController)

/**
 * @route post/api/interview/resume/pdf
 * @accesss private
 * @description generate resume pdf from user self description resume pdf and job description
 */
interviewRouter.post("/resume/pdf/:interviewReportId", authMiddleware.authUser, interviewController.generateResumePDFController)
module.exports=interviewRouter;