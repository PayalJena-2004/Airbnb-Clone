const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema} = require("../schema.js");
const {isloggedIn, isOwner} = require("../middelware.js");
const Listing = require("../models/listing.js");
const ListingController =require("../controller/listings.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });





const validateListing =(req,res,next)=>{
  
    let {error} = listingSchema.validate(req.body);
    
    if(error){
      let errMsg = error.details.map((el)=>el.message).join(",")
      throw new ExpressError(400,errMsg);
    }else{
      next();
    }
  };

  router
  .route("/")
  .get(wrapAsync( ListingController.index))
  .post(
    isloggedIn,
      
      upload.single("listing[image]"),
      validateListing,
      wrapAsync(ListingController.creatListing)
    );
  
 //New route
 router.get("/new", isloggedIn,wrapAsync(ListingController.renderNewForm));

 //filter route
 router.get("/filter",wrapAsync(ListingController.filterListing));
 //search route
 router.get("/search",wrapAsync(ListingController.findListing));
router
.route("/:id")

.get(wrapAsync(ListingController.showListing))

.put(isloggedIn,
  isOwner,
  upload.single("listing[image]"),
  validateListing,
    wrapAsync(ListingController.updateListing))

.delete( isloggedIn,  isOwner,wrapAsync(ListingController.destroyListing));








//Edit Route
router.get("/:id/edit",isloggedIn, isOwner,wrapAsync(ListingController.renderEditForm));






module.exports = router;