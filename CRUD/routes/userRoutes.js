import express from 'express';

import { createUserController, deleteUserController, getAllUserController, updateUserController,  } from "../controllers/userController.js"

const userRouter = express.Router();

//  http://localhost:8000/users/new
userRouter.post("/new", createUserController);


//  http://localhost:8000/users/all
userRouter.get("/all", getAllUserController);

//  http://localhost:8000/users/delete/:userId
userRouter.delete("/delete/:userId", deleteUserController);


//  http://localhost:8000/users/:userId
userRouter.put("/update/:userId", updateUserController);

export default userRouter;



