const express = require("express");
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema,reviewSchema} = require("../schema.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const { isloggedIn, isReviewAuthor} = require("../middelware.js");
const reviewController  = require("../controller/reviews.js");
const validateReview =(req,res,next)=>{
    let {error} = listingSchema.validate(req.body);
    
    if(error){
      let errMsg = error.details.map((el)=>el.message).join(",")
      throw new ExpressError(400,errMsg);
    }else{
      next();
    }
  }
  
//Reviews
//post route
router.post("/",
  isloggedIn,
  wrapAsync(reviewController.creatReview));
  
  //Reviews delete route
  router.delete("/:reviewId",
    isloggedIn,isReviewAuthor,
    wrapAsync(reviewController.destroyReview));

  module.exports = router;