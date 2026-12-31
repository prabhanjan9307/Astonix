const express=require("express");
const app=express();
const mongoose=require("mongoose");
const Listing=require("../WEBDEV/models/listing.js");
const path=require("path");
const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine('ejs',ejsMate);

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

app.get("/listings",async(req,res)=>{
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
//Create Route
app.post("/listings",async(req,res)=>{
    const newListing=new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings");
})
//Edit Route
app.get("/listings/:id/edit",async(req,res)=>{
    let {id}=req.params;
    const listing=await Listing.findById(id);
    res.render("edit.ejs",{listing});
})
//Update Route
app.put("/listings/:id",async(req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    res.redirect(`/listings/${id}`);
});
//Delete Route
app.delete("/listings/:id",async(req,res)=>{
    let {id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
})
app.listen(8080,()=>{
    console.log("Server LISTENING");
});