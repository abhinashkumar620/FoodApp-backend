import { User } from "../Models/UserModel.js";
import jwt from 'jsonwebtoken';


export const Authenticate = async (req, res, next) => {
    const token = req.header("Auth");

    try {
        if (!token) {
            return res.status(401).json({ message: "Login First" });
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decode.userId);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        req.user = user; // attach full user object
        next();

    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
};
