import jwt from "jsonwebtoken"
import { User } from "../models/user.model.js"


// const protect = async(req, res, next ) => {
//     try {
//         let token = req.headers.authorization;
//         console.log(token);
        
//         if(token && token.startsWith("Bearer")){
//             token = token.split(" ")[1];
//             const decoded = jwt.verify(token, process.env.JWT_SECRET);
//             req.user = await User.findById(decoded.id).select("-password");
//             next()
//         } else {
//             res.status(401).json({
//                 success: false,
//                 message: "Not authorized Login again "
//             })
//         }
//     } catch (error) {
//         console.log(error);
//         return res.status(404).json({
//             success: false,
//             message: "Protect Not Authorized "
//         })
//     }
// }



const protect = async(req, res, next) => {
    const { token } = req.cookies;

    if (!token) {
        return res.json({
            success: false,
            message: "Not Authorized login again"
        })
    }
    try {
        
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET)
        
        if (decodedToken.id) {
            req.userId = decodedToken.id
        } else {
            return res.json({
                success: false,
                message: "Not Authorized login again "
            })
        }

        req.user = await User.findById(decodedToken.id).select("-password");

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "User not found, authorization failed"
            });
        }

        next()
        
    } catch (error) {
        console.log(error.message);
        return res.json({
            success: false,
            message: "Error found in auth middleware", 
        })
    }
}


// middleware for admin 

const adminOnly = (req, res, next) => {
    if (req.user && req.user.role === "admin") {
        
        next()
    } else {
        res.status(404).json({
            success: false,
            message: "Admin authorization failed"
        })
    }
}


export {protect, adminOnly}