const mongoose = require('mongoose');

main()
    .then(()=>{
        console.log("connection Successful");
    })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/amazon');
}

const bookSchema = new mongoose.Schema({
    title :{
        type: String,
        required : true,
        maxLength : 20,
    },
    author :{
        type : String,
    },
    price :{
        type : Number,
        min : [1, "Price is Too Low For Amazon Selling"],
    },
    discount :{
        type : Number,
        default : 0,
    },
    category :{
        type : String,
        enum : ["fiction", "non-fiction"],
    },
    genre : [String],
});

const Book = mongoose.model("Book", bookSchema);

// let book1 = new Book({
//     title: "Marvel comics",
//     author: "Samiullah",
//     price: 1000,
//     discount : 12,
//     category : "fiction",
//     genre : ["comics", "superheros", "fictions"],
// });

// book1.save().then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// });

Book.findByIdAndUpdate("688108a89fcc6ebf09976173", {price : -100}, {runValidators: true})
.then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err.errors.price.properties.message);
});