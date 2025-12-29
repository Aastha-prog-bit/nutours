const app = require("./app");

// const Tour=mongoose.model('Tour', tourSchema);



console.log(process.env); 
const port=process.env.PORT || 3000;
app.listen(port, () =>{
    console.log(`app runing on port ${port}`);
});
