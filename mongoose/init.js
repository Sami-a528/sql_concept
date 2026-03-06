const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main().then(()=>{
    console.log("Connection Successfull");
}).catch((err)=>{
    console.log(err);
});
async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/fakewhatsapp");
}

let allChats = [
    {
        from: "Sami",
        to: "Pooja",
        msg: "send me your exam seet",
        created_at : new Date(),
    },
    {
        from: "Ravi",
        to: "Rahul",
        msg: "Hii give me your red pen",
        created_at: new Date(),
    },
    {
        from: "Nibha",
        to: "Shiwani",
        msg: "Hii, What are you doing at night",
        created_at: new Date(),
    },
    {
        from: "Nitish",
        to: "Salni",
        msg: "Hii, I love You",
        created_at: new Date(),
    },
    {
        from: "Salni",
        to: "Nitish",
        msg: "I do not like You",
        created_at: new Date(),
    },
];

Chat.insertMany(allChats);