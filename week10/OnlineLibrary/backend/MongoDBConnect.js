const mongoose = require('mongoose');
const path = require('path');

require('dotenv').config({
    path: path.resolve(__dirname, '../../../.env')
});

async function connectDB() {

    try {

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully");

    } catch (error) {

        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);

    }
}

module.exports = connectDB;