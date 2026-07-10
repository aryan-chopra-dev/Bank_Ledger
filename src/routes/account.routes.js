const express=require("express")
const authMiddleware = require("../middleware/auth.middleware")
const accountController = require("../controller/account.controller")
const { accountModel } = require("../models/account.model")

const router=express.Router()

router.post("/",authMiddleware.authMiddleware,accountController.createAccountController)
router.get("/",authMiddleware.authMiddleware,accountController.getAccountController)
router.get("/balance:accountId",authMiddleware.authMiddleware,accountController.getAccountBalanceController)


module.exports=router