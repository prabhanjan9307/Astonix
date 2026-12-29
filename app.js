const express=require("express");
const app=express();
const mongoose=require("mongoose");
const Listing=require("../WEBDEV/models/listing.js");
const path=require("path");
const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));

main()
    .then(()=>{
        console.log("connected to db");
    })
    .catch((err )=>{
         console.log(err);
    });

async function main() {
  await mongoose.connect(MONGO_URL);
};

app.get("/",(req,res)=>{
    res.send("I AM BOT");
});

app.get("/testListing",async(req,res)=>{
    let allListings=await Listing.find({});
    res.render("index.ejs",{allListings});
});

app.get("/listings/new",(req,res)=>{
    res.render("new.ejs");
});

app.get("/listings/:id",async(req,res)=>{
    let {id}=req.params;
    const listing=await Listing.findById(id);
    res.render("show.ejs",{listing});
});

app.post("/listings",async(req,res)=>{
    const newListings=new Listings(req.body.listing);
    await newListings.save();
    res.redirect("/listings");
})

app.listen(8080,()=>{
    console.log("Server LISTENING");
});