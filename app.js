const express=require('express');

const morgan=require('morgan');

const toursRouter=require('./Routes/toursRouter');
const userRouter=require('./Routes/userRouter');
const app=express();
//1 middleware
if(process.env.NODE_ENV==='development'){
     app.use(morgan('dev'));
}
app.use(express.json()) ;

app.use(express.static(`${__dirname}/starter/public`));
//create are own middleware
app.use((req,res, next)=>{
    console.log('hello from the middleware');
    next();
});
app.use((req,res, next)=>{
   req.requestTime=new Date().toISOString;
   next();
});


//routers
app.use('/api/v1/tours' , toursRouter);// mounting multiple routers
app.use('/api/v1/users' , userRouter);// mounting multiple routers     


//server
module.exports=app;