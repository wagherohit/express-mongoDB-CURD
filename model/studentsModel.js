const mongoose = require('mongoose')


const studentSchema = new mongoose.Schema({
  studentName:{
    type:String
  },
  studentEmail:{
     type: String,
    required: true,
    unique: true, // ensures no duplicate email
    lowercase: true,
    trim: true,
  },
  studentId:{
    type:Number
  },
  courseName:{
    type:String
  }

})


module.exports = mongoose.model('students', studentSchema)