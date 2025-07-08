const mongoose = require('mongoose');
const initData = require("./data.js");
const Listing = require("../models/listing.js");
main()
.then(()=>{
    console.log("connection successful");
})
.catch(err => console.log(err));



async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");

}
const initDB = async() =>{
   await Listing.deleteMany({});
   initData.data = initData.data.map((obj)=>({...obj,owner:"67d4e0f32179e0c856d653b7"}));
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
}

initDB();

// const initDB = async () => {
//   try {
//     await Listing.deleteMany({});
//     console.log("initData.data:", initData.data); // check the data array.
//     if (!initData.data || initData.data.length === 0) {
//         console.log("initData.data is empty. No data was inserted");
//         return;
//     }

//     initData.data = initData.data.map((obj) => ({
//       ...obj,
//       owner: "67d4e0f32179e0c856d653b7",
//       filter: obj.filter,
//     }));
//     const inserted = await Listing.insertMany(initData.data);
//     console.log(inserted);
//     console.log("data was initialized");
//   } catch (err) {
//     console.error("Error initializing database:", err);
//   }
// };