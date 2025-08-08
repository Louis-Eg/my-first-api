const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    otp: {
      type: String,
      required: true,
    },
    otpExpiry: {
      type: Date,
      required: true,
    },
    verified: {
      type: Boolean,
      default: false,
    },
    loggedIn: {
      type: Boolean,
      default: false,
    },
    profileImage: {
      type: String,
    },
  },
  { timestamps: true }
);

userSchema.methods.generateOTP = function () {
  const otp = Math.floor(100000 + Math.random() * 600000);
  this.otp = otp;
};

userSchema.methods.verifyEmail = function (id, otp) {
  const now = new Date();
  if (this._id === id) {
    if (this.otp === otp && this.otpExpiry < now) {
      this.verified = true;
      return true;
    } else return false;
  }
  return false;
};

userSchema.methods.hashPassword = function (password) {
  bcrypt.hash(password, 10, (err, hash) => {
    if (err) throw err;
    this.password = hash;
  });
};

userSchema.methods.comparePassword = function (password) {
  bcrypt.compare(password, this.password, (err, result) => {
    if (err) throw err;
    return result;
  });
};

userSchema.methods.generateToken = function () {
  const token = jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
    expiresIn: "14d",
  });
  return token;
};

userSchema.methods.findUser = function (email) {
  return User.findOne({ email });
};

const User = mongoose.model("User", userSchema);

module.exports = User;
