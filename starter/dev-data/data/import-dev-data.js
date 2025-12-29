const mongoose =require('mongoose');
const dotenv=require('dotenv');
const fs=reqire('fs');
const app=require('app');
const Tour=require('./../..models/tourModels')
dotenv.config({path:'./config.env'});
const DB=process.env.DATABASE.replace('<PASSWORD>', process.env.DATABASE_PASSWORD);
mongoose.connect(process.env.DATABASE_LOCAL, {
    // useNewUrlParser:true,
    // useCreateIndex:true,
    // useFindAndModify:false
}).then(()=>{
    // console.log(con.connections);
    console.log('DB connection successful')
});

const tours=JSON.parse(fs.readFileSync(`${__dirname}/tours-simple.json`, 'utf-8'));
//import data into data base
const importData=async () =>{
    try{
        await Tour.create(tours);
        console.log('data successfully loaded!')
    }catch(err){
        console.log(err);
    }
}
//delete all the data
const deleteData=async () =>{
    try{
        await Tour.deleteMany();
        console.log('Data successsfully deleted!')
    }catch(err){
        console.log(err);
    }
};
if(process.argv[2]==='--import'){
    importData()

}else if()
console.log(process.argv);
