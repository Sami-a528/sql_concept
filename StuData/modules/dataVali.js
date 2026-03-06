const mongoose = require("mongoose");

const Stuschema = new mongoose.Schema({
    name :{
        type: String,
        required : true,
        maxLength : 30,
    },
    standard :{
        type: String,
        required: true,
    },
    rollno: {
        type: Number,
        required: true,
    },
    mobileno:{
        type: Number,
        required : true
    },
    email:{
        type: String,
        required: true,
    },
    home: {
        type: String,
        required: true,
    },
});

const Stuinfo = mongoose.model("Stuinfo", Stuschema);
module.exports = Stuinfo;