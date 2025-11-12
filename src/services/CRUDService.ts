// src/services/CRUDService.ts
import bcrypt from "bcryptjs";
const User = require("../models/user");
const salt = bcrypt.genSaltSync(10);

/**
 * Hash user password using bcrypt
 */
const hashUserPassword = async (password: string): Promise<string> => {
  try {
    const hashPassword = await bcrypt.hashSync(password, salt);
    return hashPassword;
  } catch (error) {
    throw error;
  }
};

/**
 * Create new user in database
 */
const createNewUser = async (data: any): Promise<string> => {
  try {
    const hashPasswordFromBcrypt = await hashUserPassword(data.password);
    await User.create({
      email: data.email,
      password: hashPasswordFromBcrypt,
      firstName: data.firstName,
      lastName: data.lastName,
      address: data.address,
      phoneNumber: data.phoneNumber,
      gender: data.gender === "1" ? true : false,
      roleId: data.roleId,
    });

    return "OK, created new user successfully!";
  } catch (error) {
    throw error;
  }
};

/**
 * Get all users from database
 */
const getAllUser = async (): Promise<any[]> => {
  try {
    const users = await User.find({});
    return users;
  } catch (error) {
    throw error;
  }
};

/**
 * Get user information by ID
 */
const getUserInfoById = async (userId: string): Promise<any> => {
  try {
    const user = await User.findById(userId);
    if (user) {
      return user;
    } else {
      return null;
    }
  } catch (error) {
    throw error;
  }
};

/**
 * Update user information
 */
const updateUser = async (data: any): Promise<any[]> => {
  try {
    const user = await User.findById(data.id);
    if (user) {
      user.firstName = data.firstName;
      user.lastName = data.lastName;
      user.address = data.address;
      await user.save();

      const allUsers = await User.find({});
      return allUsers;
    } else {
      return [];
    }
  } catch (error) {
    throw error;
  }
};

/**
 * Delete user by ID
 */
const deleteUserById = async (userId: string): Promise<any> => {
  try {
    const user = await User.findByIdAndDelete(userId);
    return user;
  } catch (error) {
    throw error;
  }
};

export default {
  createNewUser,
  getAllUser,
  getUserInfoById,
  updateUser,
  deleteUserById,
};
