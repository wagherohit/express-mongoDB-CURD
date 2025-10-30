const express = require('express')
const app = express()
const connectDB = require('./config/db')
const students = require('./model/studentsModel')

require('dotenv').config();




app.use(express.static('public/'))
app.use(express.urlencoded({extended:true}))
app.use(express.json())


app.get("/",(req,res)=>{
    res.render('home.ejs')
})

app.post('/saveForm',async(req,res)=>{

    try{
        const result = new students(req.body)
       await result.save()
       console.log("Data Insert Sucessfully")
       res.redirect('/studentsData')
    }
    catch(err){
        console.log("Data Insert Failed",err)

    }
})

app.get('/studentsData',async(req,res)=>{
   
    try{
         const data = await students.find()
         console.log("Data Fetch Sucsses")
         res.render('students.ejs',{data})
    }
    catch(err){
        console.log("data Fetch Failed")
        
    }


})

app.get('/delete/:id',async(req,res)=>{

    try{
         const id = req.params.id

         await students.findByIdAndDelete(id)
         console.log("data deleted")
        // res.send("data deleted" + id)

        res.redirect('/studentsData')

    }
    catch(err){
        console.log('student data not deleted',err)

    }

   

})

app.get('/edit/:id',async(req,res)=>{
    try{
        const id = req.params.id

     const result =   await students.findById(id)

     const obj = {data : result}

     res.render('update.ejs', obj)

    }
    catch(err){
        console.log("server error",err)

    }


})

app.post('/update/:id',async(req,res)=>{

    try{
        const id = req.params.id

        const result = await students.findByIdAndUpdate(id, req.body)

        //   res.send('data updated',result)
        console.log("data Updated Suceess✅")

        res.redirect('/studentsData')


    }
    catch(err){
        console.log('Data Updated Failed...!❌')

    }
})

app.listen(process.env.PORT,()=>{
    console.log(`Server is Running: ${process.env.PORT}`)
})