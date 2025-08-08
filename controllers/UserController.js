const User = require('../models/User')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

require('dotenv').config()

class UserController {
    static async createUser(req, res) {
        const { firstName, lastname, email, password } = req.body;
        if (!email || !password || !firstName || !lastname)
            return res.status(400).json({ error: 'Missing fields' })
        const userExists = await User.findOne({ email });
        if (userExists) return res.status(400).json({ error: 'user already exists' })
        const newUser = new User({ firstName, lastname, email})
        await newUser.generateOtp()
        await newUser.hashPassword(password)
        newUser.save()
        return res.status(201).json({ message: 'New user created', user: newUser })
    }
    static async VerifyEmail(req, res) {
        const User = require("../models/User");

        class UserController {
          static async CreateUser(req, res) {
            const { firstName, lastName, email, password } = req.body;
            if (!firstName || !lastName || !email || !password)
              return res.status(400).json({ error: "All fields are required" });
            const userExists = await User.findOne({ email });
            if (userExists)
              return res
                .status(400)
                .json({ error: "Email already registered" });
            const newuser = await new User({
              firstName,
              lastName,
              email,
              password,
            });
            await newuser.generateOTP();
            await newuser.hashPassword(password);

            newuser.save();

            return res
              .status(201)
              .json({ message: "User created successfully", newuser });
          }

          static async VerifyEmail(req, res) {
            const { id, otp } = req.body;
            try {
              const user = await User.findById(id);
              if (!user)
                return res.status(404).json({ error: "User not found" });
              if (user.verified)
                return res.status(400).json({ error: "User already verified" });
              const verified =
                (await user.otp) === otp && user.otpExpiry > new Date();
              // console.log(verified);
              if (verified) {
                user.verified = true;
                user.otp = null;
                user.otpExpiry = null;
                await user.save();
                return res
                  .status(200)
                  .json({ message: "User verified successfully" });
              }
              return res.status(400).json({ error: "Invalid OTP" });
            } catch (error) {
              return res.status(500).json({ error: error.message });
            }
          }
        }
    }
}

    module.exports = UserController;


    //     const userExists = await User.findOne({ email });
    //     if (userExists) return res.status(400).json({ error: 'user already exists' })
    //     const hashedPassword = await bcrypt.hash(password, 10)
    //     const user = await new User({ name, email, password: hashedPassword }).save()
    //     user.password = ''
    //     return res.status(201).json({ message: 'New user created', user })
    // }

    // static async loginUser(req, res) {
    //     const { email, password } = req.body;
    //     const user = await User.findOne({ email });
    //     if (!user) return res.status(400).json({ error: 'user does not exist' })
    //     const isMatch = await bcrypt.compare(password, user.password)
    //     if (!isMatch) return res.status(400).json({ error: 'invalid credentials' })
    //     const token = jwt.sign({ id: user._id, email }, process.env.JWT_SECRET || 'mysecret', { expiresIn: '1hr' })
    //     user.password = '';
    //     return res.status(200).json({ message: 'user logged in', token })
    // }

    // static async getUser(req, res) {
    //     const { id } = req.params;
    //     const user = await User.findById(id);
    //     if (!user) return res.status(400).json({ error: 'user does not exist' })
    //     if (user._id !== req.user.id) return res.status(401).json({ error: 'Unauthorized' })
    //     user.password = '';
    //     return res.status(200).json({ message: 'user found', user })
    // }

// }

// module.exports = UserController