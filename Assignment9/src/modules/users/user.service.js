import { userModel } from "./../../database/models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

let token;

export const signup = async (data) => {
  let { name, email, password, phone, age } = data;
  let userExist = await userModel.findOne({ email });
  if (userExist) {
    return { status: 400, message: "Email already exists!" };
  }
  let salt = await bcrypt.genSalt();
  let userData = await userModel.insertOne({
    name,
    email,
    password: await bcrypt.hash(password, salt),
    phone,
    age,
  });
  if (userData) {
    return { status: 200, message: "User Added", userData };
  } else {
    return { status: 400, message: "Bad Request" };
  }
};

export const login = async (data) => {
  let { email, password } = data;
  const userData = await userModel.findOne({ email });
  const compPassword = await bcrypt.compare(password, userData.password);
  if (userData && compPassword) {
    token = jwt.sign({ userId: userData._id }, "userKey", {
      expiresIn: "1h",
    });
    return {
      status: 200,
      message: "User logged in",
      token,
      userData,
    };
  } else {
    return { status: 401, message: "Invalid Email or Password" };
  }
};

export const updateUser = async (authHeader, data) => {
  if (!authHeader) {
    return { status: 401, message: "You are not logged in" };
  }
  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, "userKey");
  const userId = decoded.userId;
  let dataUpdates = {};
  if (data.name) {
    dataUpdates.name = data.name;
  }
  if (data.phone) {
    dataUpdates.phone = data.phone;
  }
  if (data.age) {
    dataUpdates.age = data.age;
  }
  if (data.email) {
    dataUpdates.email = data.email;
    const emailExist = await userModel.findOne({
      email: data.email,
      _id: { $ne: userId },
    });
    if (emailExist) {
      return { status: 400, message: "Email already exists" };
    }
  }
  const updatedUser = await userModel.findByIdAndUpdate(userId, dataUpdates, {
    new: true,
  });
  return {
    status: 200,
    message: "User updated successfully",
    userUpdated: updatedUser,
  };
};

export const deleteUser = async (authHeader, data) => {
  if (!authHeader) {
    return { status: 401, message: "You are not logged in" };
  }
  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, "userKey");
  const userId = decoded.userId;
  const deletedUser = await userModel.findByIdAndDelete(userId);
  return {
    status: 200,
    message: "User deleted successfully",
    deletedUser,
  };
};

export const getUserData = async (authHeader) => {
  if (!authHeader) {
    return { status: 401, message: "You are not logged in" };
  }
  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, "userKey");
  const userId = decoded.userId;
  const userData = await userModel.findOne({ _id: userId });
  return {
    status: 200,
    message: "User Data",
    userData,
  };
};
