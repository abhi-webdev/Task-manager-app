// import mongoose from "mongoose";

// const connectDB = async() =>{
//     await mongoose
//     .connect(process.env.MONGO_URI)
//     .then(() => {
//         console.log("MongoDB Connected");
//     })
//     .catch((err) => {
//         console.log("Connection Error ", err);
//     })
// }


// export default connectDB

import mongoose from "mongoose";

const connectDB = async() => {
    await mongoose.connect(process.env.MONGO_URL)
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((err) => {
        console.log("Connection Error ", err);
    })
}

export default connectDB