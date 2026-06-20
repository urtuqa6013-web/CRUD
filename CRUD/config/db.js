import mongoose from 'mongoose';



const connectDB =async () => {
    try{
       const  conn = await  mongoose.connect("mongodb://urwa:abc12345@ac-gle43ql-shard-00-00.ybjiovi.mongodb.net:27017,ac-gle43ql-shard-00-01.ybjiovi.mongodb.net:27017,ac-gle43ql-shard-00-02.ybjiovi.mongodb.net:27017/?ssl=true&replicaSet=atlas-qk8aer-shard-0&authSource=admin&appName=Users");
       console.log(`Connected to MongoDb ${conn.connection.host}`);
    } catch (error) {
        console.log(error);
    }
};


export default connectDB;

