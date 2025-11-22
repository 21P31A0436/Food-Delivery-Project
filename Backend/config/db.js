import mongoose from "mongoose";
// const mongoose = require('mongoose');


 export const  connectDB = async()=>{
  try {

    //  await mongoose.connect("mongodb+srv://maddulavenkatasurendrakumar:sn2186YDRhAhU1d3@cluster0.gxsbl.mongodb.net/practice?retryWrites=true&w=majority&appName=Cluster0",{
    // await mongoose.connect("mongodb+srv://maddulavenkatasurendrakumar:kTJaeQbPygVp00tS@cluster0.m3y8u.mongodb.net/Food-del?retryWrites=true&w=majority&appName=Cluster0",{
    // mongodb+srv://maddulavenkatasurendrakumar:<db_password>@cluster0.m3y8u.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
    //pass: vZ68cZcPpM2VlNB3           Username: maddulavenkatasurendrakumar
    await mongoose.connect('mongodb+srv://maddulavenkatasurendrakumar:vZ68cZcPpM2VlNB3@cluster0.m3y8u.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0',{
    useNewUrlParser: true,
    maxPoolSize: 100,  // handles 100 concurrent connections
    minPoolSize: 10,
    // useUnifiedTopology: true,
   })
    // Access the default database being used
    const db = mongoose.connection.db;
    console.log(`Connected to the database: ${db.databaseName}`);
    console.log("DB is connected successfully.");
    
  } catch (error) {
    console.log(error);
  }
    
}
// module.exports = connectDB;
export default connectDB;

// Mongo DB Atlas
//  Food-Del -> test(Db-Name)
