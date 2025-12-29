const express=require('express')
const router=express.Router();

const userController=require('./../controllers/userController')
router
.route('/')
.get(userController.getAllusers)
.post(userController.createUsers);
 
router
.route('/:id')
.get(userController.getUser)
.patch(userController.updateuser)
.delete(userController.deleteuser)


module.exports=router;