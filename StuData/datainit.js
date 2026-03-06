const mongoose = require("mongoose");
const Stuinfo = require("./modules/dataVali.js");

main().then((result)=>{
    console.log("connection successfully");
}).catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/studentinfo");
}

let allData = [
    {
        name : "Samiullah",
        standard: "10th",
        rollno: 221054,
        mobileno: 7654457989,
        email: "asamiullah084@gmail.com",
        home: "Mujauna",
    },
    {
        name : "Punita",
        standard: "9th",
        rollno: 221055,
        mobileno: 7525088293,
        email: "punita084@gmail.com",
        home: "Mujauna",
    },
    {
        name : "Pooja",
        standard: "10th",
        rollno: 221055,
        mobileno: 9973018672,
        email: "pooja084@gmail.com",
        home: "Anjua",
    }
];

Stuinfo.insertMany(allData);