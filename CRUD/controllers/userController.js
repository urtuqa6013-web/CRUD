import userModel from "../models/userModel.js";

const createUserController = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // check validation

    if (!name || !email || !password) {
      return res.status(400).send({
        sucess: false,
        message: "All fields are Required",
      });
    }

    // check email alredy exist or not ?

    const isExists = await userModel.findOne({ email });
    if (isExists) {
      return res
        .status(400)
        .send({ sucess: false, message: "Email Already Registered" });
    }

    // adding user in data base
    const users = await userModel.create({ name, email, password });

    res.status(201).send({
      sucess: true,
      message: "user Created Successfully",
      users,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in createUserController",
      error,
    });
  }
};

const getAllUserController = async (req, res) => {
  try {
 
    // adding user in data base
    const users = await userModel.find({});

    res.status(200).send({
      sucess: true,
      message: "All users Fetched  Successfully",
      users,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in getAllUserController",
      error,
    });
  }
};

const deleteUserController = async (req, res) => {
  try {
      const {userId} = req.params 
      // console.log(userId);

    // delleting user in data base
    const user = await userModel.findByIdAndDelete(userId);
           console.log(user);

    if(!user){
         return res.status(400).send({
        sucess: false,
        message: "user dose not exists",
      });

    }

    res
    .status(200)
    .send({
      success: true,
      message: "user delet successfully",
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in deleteUserController",
      error,
    });
  }
};



const updateUserController = async (req, res) => {
  try {
      const {userId} = req.params 
      const { name, email, password } = req.body;

    // delleting user in data base
    const users = await userModel.findById(userId);


    if(!user){
         return res.status(400).send({
        sucess: false,
        message: "user dose not exists",
      });

    }
    
    if(name) user.name = name;
    if(email) user.email = email;
    if(password) user.password = password;

    await user.save(); 

    res
    .status(201)
    .send({
      sucess: true,
      message: "user details updated successfully",
      user,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in updateUserController",
      error,
    });
  }
};

export {createUserController, getAllUserController, deleteUserController, updateUserController };
