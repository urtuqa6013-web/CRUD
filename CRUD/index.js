import express from 'express';
import cors from 'cors';
// importing route
import userRoutes from './routes/userRoutes.js';
import connectDB from './config/db.js';



const app = express();
// data base connection

connectDB();

app.use(express.json());
app.use(cors());

app.use("/users", userRoutes);

app.listen(8000,function(){
    console.log(`Server is Running at PORT 8000`)
});






// http://localhost:8000/users
// urwa
// abc12345
