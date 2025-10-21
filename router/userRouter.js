const express = require("express")
const router = express.Router()
const userController = require("../controle/usercontroler")

router.post('/create-user', userController.createUser)
router.get('/get-user', userController.getUsers)

module.exports = router