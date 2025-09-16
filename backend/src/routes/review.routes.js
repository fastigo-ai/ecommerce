const express = require("express")
const authenticate = require("../middleware/authenticate")
const router = express.Router()
const reviewController = require('../controller/review.controller.js')

router.post("/create", authenticate,reviewController.createReview)
router.post("/product/:id", authenticate,reviewController.getAllReview)

module.exports=router