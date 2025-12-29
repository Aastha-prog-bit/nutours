const fs = require('fs');
const Tour=require('./../models/toursModel');
const path = require('path');

// A controller should NOT require the main app file.
// The app.use() middleware for requestTime should be in your app.js file.
// const app=require('../app'); 

// const tours = JSON.parse(
//   fs.readFileSync(path.join(__dirname, '..', 'starter', 'dev-data', 'data', 'tours-simple.json'))
// );

// Middleware to check if a tour with a given ID exists.
// exports.checkID = (req, res, next, val) => {
//   console.log(`Tour id is: ${val}`);
//   // Find the tour by ID.
//   const tour = tours.find(el => el.id === val * 1);

//   if (!tour) {
//     return res.status(404).json({
//       status: 'fail',
//       message: "Invalid ID or tour not found"
//     });
//   }
//   // Store the found tour on the request object for later use in other middleware/handlers
//   req.tour = tour; 
//   next();
// };

// Middleware to validate the request body for new tours.
exports.checkBody = (req, res, next) => {
  if (!req.body.name || !req.body.price) {
    return res.status(400).json({
      status: 'fail',
      message: 'Missing name or price'
    });
  }
  next();
};

// Controller for getting all tours.
exports.getAlltours = async (req, res) => {
  try{
     const tours=await Tour.find();
    res.status(200).json({
      status:'success',
      results:tours.length,
      data:{
        tours
      }
    });
  }catch(err){
    res.status(404).json({
      status:'fail',
      message:err
    })
  }
  
}

// Controller for getting a single tour by ID.
exports.getTour = async (req, res) => {
  try{
      const tour=  await Tour.findbyId(req.params.id);
        res.status(200).json({
        status: 'success',
        data: {
          tour: req.tour,
        },
  });
  }catch(err){
    res.status(404).json({
      status:'fail',
      message:err
    })
  }
  // We can use the tour object we attached in the checkID middleware.

};

// Controller for creating a new tour.
exports.createTours =async (req, res) => {
  try{
        const newTour=await Tour.create(req.body);
        res.status(201).json({
        status: 'success',
        data: {
          tour: newTour,
        },
      });
  }catch(err){
    res.status(400).json({
      status:'fail',
      message:err
    })
  }

  // const newTours=new Tour({})
  // newTours.save()
  
};

// Controller for updating a tour.
exports.upadateTours =async  (req, res) => {
  try{
     const tour=await Tour.findByIdAndUpdate(req.params.id, req.body,
      {
        new:true,
        runValidators:true
      }
    )  
      res.status(200).json({
        status: 'success',
        data: {
          tour:tour
        }
    });
  }catch(err){
      res.status(404).json({
      status:'fail',
      message:err
    })
  }
  
};

// Controller for deleting a tour.
exports.deleteTour = async (req, res) => {
  try{
   await Tour.findByIdAndDelete(req.params.id);
    res.status(204).json({
    status: 'success',
    data: null,
    });
  }catch(err){
    res.status(404).json({
      status:'fail',
      message:err
    })
  }

};