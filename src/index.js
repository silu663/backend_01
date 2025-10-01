import mongoose from "mongoose";
import { db_name } from "./constants";







// approach first using the try catch mathod
import express from 'express'
const app = express()

(async() => {
    try {
       await mongoose.connect(`${process.env.MONGODB_URI}/${db_name}`)
       app.on("error", (error) => {
        console.log('error');
        throw error
        
       })

       app.listen(process.env.PORT,() => {
        console.log(`app is listening on the port ${process.env.PORT}`);
        
       })
        
    } catch (error) {
        console.log('error',error);
        throw error
        
    }
})()