 // url shortening service
// post /shorturl accpt a url and return  a shortened url
// get/:shorted redirect to the original url and increment acces count 
// patch/ shorted allow updating the long url or acces

const express = require("express");
const mongoose = require('mongoose');

const app = express();

const PORT = 3000;

app.use(express.json());

const urlSchema = new mongoose.Schema({
    shortID:{type:String},
    count:{type:Number}
});
const url = mongoose.model('URl',urlSchema);
app.post('/shortUrl',(req,res)=>{
const {shortURL} = req.body;
const short;

});
app.get('/:shortId',(req,res)=>{

})
app.patch('/:shortId',(req,res)=>{

})
app.listen(PORT,()=>{
    console.log(`app is running on the port ${PORT}`);
    
})