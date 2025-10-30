const mongoose = require('mongoose')
require('dotenv').config();


const connectDB = async()=>{
    try{

        await mongoose.connect(process.env.MONGO_URI)
        console.log("MongoDB Connected✅")
        console.log(mongoose.connection.readyState)

    }
    catch(err){
        console.log("MongoDB Connection Failed ❌")

    }

}

connectDB()

module.exports = {connectDB}