const express=require('express');
const tourController=require('./../controllers/tourController');
const router = express.Router();
// const fs=require('fs')


// router.param('id', tourController.checkID);
//create a checkbody middlware 
//check if body contaions the name and price property
// if not, send back 400 (bad request)
//add it to the post handler stack

router
.route('/')
.get(tourController.getAlltours)
.post( tourController.createTours);

router
.route('/:id')
.get(tourController.getAlltours)
.patch(tourController.upadateTours)
.delete(tourController.deleteTour);

module.exports=router;