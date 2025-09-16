const mongoose = require("mongoose")

const mongodURL = "mongodb+srv://vishal990007_db_user:YaFPyrwiGJQbjEzr@cluster0.x6cclww.mongodb.net/"

const connectDB=()=>{
    return mongoose.connect(mongodURL);
}

module.exports = {connectDB}