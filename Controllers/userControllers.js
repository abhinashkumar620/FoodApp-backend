import express from 'express'
import { User } from '../Models/UserModel.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
export const userRegister = async (req, res) => {
    const { name, gmail, password } = req.body;

    try {
        let user = await User.findOne({ gmail });
        if (user) return res.status(400).json({ message: "User Already exist" });

        let hashedPassword = await bcrypt.hash(password, 10);

        user = await User.create({
            name,
            gmail,
            password: hashedPassword
        });

        res.status(201).json({
            message: "User Register Successfully..!",
            user
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Something went wrong",
            error: error.message
        });
    }

}

export const userLogin = async (req, res) => {
    const { gmail, password } = req.body;

    try {
        // Find user by email
        let user = await User.findOne({ gmail });
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        // Compare passwords
        let isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }

        // Generate JWT token
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

        // Send response with token
        res.status(200).json({
            message: "Login successful",
            user,
            token
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};


export const profile = async (req, res) => {
    res.json({ user: req.user })

}

