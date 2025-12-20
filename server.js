require('dotenv').config();
const cors=require('cors');
const express=require('express');

const connectToDb=require('./database/db');
const studentRoute=require('./routes/studentRoute');


const PORT=process.env.PORT;
const app=express();
connectToDb();


app.use(express.json());
app.use(cors());

app.use('/api/students',studentRoute);

app.listen(PORT,()=>{
    console.log(`Server is now running at port ${PORT}`)
})