const mongoose = require('mongoose');

main()
    .then(()=>{
        console.log("connection Successful");
    })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

const userSchema = new mongoose.Schema({
    name : String,
    email : String,
    age : Number,
});

const User = mongoose.model("User", userSchema);

// const user1 = new User({
//     name : "Sami",
//     email : "sami023@gmail.com",
//     age : 20,
// });
//user1.save();

// const user2 = new User({
//     name : "Punita",
//     email : "punita@gmail.com",
//     age : 17,
// });
// user2
//     .save()
//         .then((res)=>{
//             console.log(res)
//         })
//         .catch((err)=>{
//             console.log(err);
//         });

// User.find({age:{$gte:20}}).then((data)=>{
//     console.log(data[0].name);
//     console.log(data[0].email);
//     console.log(data[0].age);
// }).catch((err)=>{
//     console.log(err);
// });

// User.updateOne({name: "Sami"}, {age: 50}).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// });

// User.findByIdAndUpdate("687fe3a43b8aa757cae5f904",{name: "Ravin"}, {new:true}).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// });

// User.findOneAndUpdate({name: "Sami"}, {age: 42}, {new: true}).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// });

User.findByIdAndDelete("687fe3a43b8aa757cae5f904").then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
});