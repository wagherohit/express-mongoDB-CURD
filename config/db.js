const mongoose = require('mongoose')


const connectDB = async()=>{
    try{

        await mongoose.connect('mongodb://localhost:27017/mydb')
        console.log("MongoDB Connected✅")
        console.log(mongoose.connection.readyState)

    }
    catch(err){
        console.log("MongoDB Connection Failed ❌")

    }

}

connectDB()

module.exports = {connectDB}