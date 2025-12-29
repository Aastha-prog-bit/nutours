const mongoose=require('mongoose');
const dotenv =require('dotenv');

const tourSchema=new mongoose.Schema({
    name :{
        type:String,
        require:[true, 'A tour must have a name'],
        unique:true,
        trim:true
    },
    duration:{
        type:Number,
        required:[true, 'A tour must have a duration']
    },
    maxGroupSize:{
        type:Number,
        required:[true, 'A tour must have a group size']
    },
    difiiculty:{
        type:String,
        required:[true, 'A tour must have a price']
    },
    ratingAverage:{
        type:Number,
        default:4.5
    },
    ratingQuantity:{
        type:Number,
        default:0
    },
    price:{
        type:Number,
        required:[true, 'A tour must have a price']
    }, 
    priceDiscount:Number,
    summery:{
        type:String,
        trim:true,
        required:[true, "A tour must have a description"]
    },
    description:{
        type:String,
        trim:true
    },
    imageCover:{
        type:String,
        required:[true, "A tour must have a cover image"]
    },
    imgae:[String],
    createAt:{
        type:Date,
        default:Date.now()
    },
    startdates:[Date]
    
});

const Tour=mongoose.model('Tour', tourSchema);
module.exports=Tour;