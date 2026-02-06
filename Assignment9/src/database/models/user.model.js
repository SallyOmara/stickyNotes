import mongoose from "mongoose";
import CryptoJS from "crypto-js";

const userSchema = new mongoose.Schema(
  {
    name: {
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
    phone: {
      type: String,
      required: true,
    },
    age: {
      type: Number,
      required: true,
      min: 18,
      max: 60,
    },
  },
  {
    timestamps: true,
  },
);

userSchema.pre("save", function (next) {
  if (!this.isModified("phone")) return next();
  this.phone = CryptoJS.AES.encrypt(this.phone, "sallySecretKey123").toString();
  // I think this key "sallySecretKey123" should be stored in an environment variable for security,
  // but since I did not set up environment variables in this project, I kept it as it is for now
});

export const userModel = mongoose.model("users", userSchema);
