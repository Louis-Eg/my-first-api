const express = require('express')

const UserController = require('../controllers/UserController')
const isAuthenticated = require('../middleware/auth')

const routes = express.Router()
routes.route('/')
     .post(UserController.createUser)
routes.route('/verify')
     .post(UserController.VerifyEmail)


module.exports = routes;