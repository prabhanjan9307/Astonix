const mongoose=require("mongoose");
const Schema=mongoose.Schema;

const listingSchema=new Schema({
    title:
    {
        type:String,
        required:true,
    },
    description:String,
    image: {
    filename: {
        type: String,
        default: "listingimage"
    },
    url: {
        type: String,
        default: "https://www.bing.com/images/search?view=detailV2&ccid=mDv2Yza%2f&id=EABC207DA47D9B7665E72BED400B008CA225323B&thid=OIP.mDv2Yza_os7N9qb2o-iXlQHaD4&mediaurl=https%3a%2f%2fcdn.presslabs.com%2fwp-content%2fuploads%2f2018%2f10%2fupload-error.png&exph=630&expw=1200&q=img+did+not+upload&FORM=IRPRST&ck=1D7BB3A1C968E534131C653A7CEC5695&selectedIndex=3&itb=0",
        set: (v) => v === "" ? "https://www.bing.com/images/search?view=detailV2&ccid=mDv2Yza%2f&id=EABC207DA47D9B7665E72BED400B008CA225323B&thid=OIP.mDv2Yza_os7N9qb2o-iXlQHaD4&mediaurl=https%3a%2f%2fcdn.presslabs.com%2fwp-content%2fuploads%2f2018%2f10%2fupload-error.png&exph=630&expw=1200&q=img+did+not+upload&FORM=IRPRST&ck=1D7BB3A1C968E534131C653A7CEC5695&selectedIndex=3&itb=0" : v
    }
},
    price:Number,
    location:String,
    country:String,
});

const Listing=mongoose.model("Listing",listingSchema);
module.exports=Listing;