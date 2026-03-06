const express = require("express");
const app = express();
const mongoose = require("mongoose");
const port = 8080;
const path = require("path")
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");
const ExpressError = require("./ExpressError.js");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));

main().then(()=>{
    console.log("Connection Successfull");
}).catch((err)=>{
    console.log(err);
});
async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/fakewhatsapp");
}

//Index Routes
app.get("/chats", async(req, res)=>{
    try{
        let chats = await Chat.find();
        // console.log(chats);
        res.render("index.ejs", {chats});
    }catch(err){
        next(err);
    }
});

//Add new Chat routes
app.get("/chats/new", (req, res)=>{
    //without async error.
    // throw new ExpressError(404, "Page not found");
    res.render("new.ejs");
});
app.post("/chats", async(req, res)=>{   //async
    try{
        let {from, to, msg} = req.body;
        let newChats = await new Chat({
        from : from,
        to : to,
        msg : msg,
        created_at : new Date(),
        });
        await newChats.save();
        res.redirect("/chats");
        res.redirect("/chats");
    }catch(err){
        next(err);
    }
});

//Using Wrapasync function for error handlling middleware
//We can use this for all route like as after removing try and catch block. 
function asyncWrap(fn){
    return function(req, res, next){
        fn(req, res, next).catch((err) => next(err));
    };
}
//NEW Show routes for async Error middleware
app.get("/chats/:id", asyncWrap(async(req, res, next)=>{
    let {id} = req.params;
    let chat = await Chat.findById(id);
    if(!chat){
    // throw new  ExpressError(404, "Chat not found");
    next(new ExpressError(404, "chat not found"));
    }
    res.render("edit.ejs", {chat});
    
}));

//Update Chats Routes
app.get("/chats/:id/edit", async(req, res)=>{
    try{
        let{id} = req.params;
        let chat = await Chat.findById(id);
        res.render("edit.ejs",{chat});
    }catch(err){
        next(err);
    }
});
app.put("/chats/:id", async(req, res)=>{
    try{
        let {id} = req.params;
        let {msg : newMsg} = req.body;
        let updatedChat = await Chat.findByIdAndUpdate(
            id, 
            {msg:newMsg},
            {runValidators: true, new: true}
    );
        console.log(updatedChat);
        res.redirect("/chats");
    }catch(err){
        next(err);
    }
});

// Delete chats Route
app.delete("/chats/:id", async(req, res)=>{
    try{
        let {id} = req.params;
        let deletedChat = await Chat.findByIdAndDelete(id);
        console.log(deletedChat);
        res.redirect("/chats");
    }catch(err){
        next(err);
    }
});


app.get("/", (req, res)=>{
    res.send("Working Root");
});


const handleValidationErr = (err) =>{
    console.log("This is a Validation Error. Please flow the Rule");
    console.dir(err.message);
    return err;
}
// Print error name
app.use((err, req, res, next)=>{
    console.log(err.name);
    if(err.name === "ValidationError"){
        err = handleValidationErr(err);
    }
    next(err);
});



// Error handling middleware
app.use((err, req, res, next)=>{
    let {status = 500, message = "some error occured"} = err;
    res.status(status).send(message);
});
app.listen(port, ()=>{
    console.log(`App is listen on port ${port}`);
});