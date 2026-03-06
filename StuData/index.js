const mongoose = require("mongoose");
const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
const Stuinfo = require("./modules/dataVali");
const methodOverride = require("method-override");


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));

main().then((result)=>{
    console.log("connection successfully");
}).catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/studentinfo");
}

app.get("/", (req, res)=>{
    // console.log("Working Success");
    res.send("Working Success")
});

app.get("/student", async(req, res)=>{
    let infos = await Stuinfo.find();
    // console.log(infos);
    res.render("home.ejs", {infos});
});

app.get("/student/new", (req, res)=>{
    res.render("new.ejs");
});
app.post("/student", (req, res)=>{
    let {name, standard, rollno, mobileno, email, home} = req.body;
    let newInfo =new Stuinfo({
        name:name,
        standard:standard,
        rollno:rollno,
        mobileno:mobileno,
        email:email,
        home:home,
    });
    newInfo.save().then((result)=>{
        console.log("info was added");
    }).catch((err)=>{
        console.log("some err in db");
    });
    res.redirect("/student");
});


app.get("/student/:id/edit", async(req, res)=>{
    let {id} = req.params;
    let info = await Stuinfo.findById(id);
    res.render("edit.ejs", {info});
});
app.put("/student/:id", async(req, res)=>{
    let {id} = req.params;
    let {mobileno : newMobileNo, email : newEmail} = req.body;
    let updateInfo =await Stuinfo.findByIdAndUpdate(id, {mobileno: newMobileNo, email: newEmail}, {runValidators: true, new: true});
    console.log({updateInfo});
    res.redirect("/student");
});

app.delete("/student/:id", async(req, res)=>{
    let {id} = req.params;
    let deletInfo = await Stuinfo.findByIdAndDelete(id);
    console.log(deletInfo);
    res.redirect("/student");
});
app.listen(port, ()=>{
    console.log(`App is listen on Port ${port}`);
})