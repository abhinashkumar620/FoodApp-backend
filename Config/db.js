import mongoose from 'mongoose';

const database = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL, {
            dbName: "Recipe"
        });
        console.log("Database connected successfully");
    } catch (err) {
        console.log("Database connection error:", err);

    }
};
export default database;
