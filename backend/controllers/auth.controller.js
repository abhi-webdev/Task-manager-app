import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// const generateToken = (userId) => {
//     return jwt.sign({id: userId}, process.env.JWT_SECRET, {
//         expiresIn: '7d'
//     })
// }

export const register = async (req, res) => {
  const { name, email, password, profileImageUrl, adminInviteToken } = req.body;

//   if (!name || !email || !password || !adminInviteToken) {
//     return res.status(401).json({
//       success: false,
//       message: "All fields are required",
//     });
//   }

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(401).json({
        success: false,
        message: "User already exist",
      });
    }

    let role = "member"

    if(adminInviteToken && adminInviteToken === process.env.ADMIN_INVITE_TOKEN) {
        role = "admin"
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      profileImageUrl,
      role
    });

    await user.save();

    const token = jwt.sign({
        id: user._id,
    }, process.env.JWT_SECRET,
    {
        expiresIn: '7d'
    })

    res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "None",
        maxAge: 7 * 24 * 60 * 60 * 1000

    })
     res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profileImageUrl: user.profileImageUrl,
        token: user._id
    })

  } catch (error) {
    console.log(error);
    return res.status(404).json({
        success: false,
        message: "registered failed"
    })
    
  }
};


export const login = async (req, res) => {
    try {
        const {email, password} = req.body

        const user = await User.findOne({email})
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password in user"
            })
        }

        //compare password
        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password in isMatch"
            })
        }

        const token = jwt.sign({
            id: user._id,
        }, process.env.JWT_SECRET,
        {
            expiresIn: '7d'
        })
    
        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "None",
            maxAge: 7 * 24 * 60 * 60 * 1000
    
        })

        return res.status(200).json({
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            profileImageUrl: user.profileImageUrl,
            token: user._id
        })
    } catch (error) {
        console.log(error);
        
        return res.status(404).json({
            success: false,
            message: "Login failed"
        })
    }
}

// export const logout = async(req, res) => {
//     try {
//         res.cookie("token", "", {
//             httpOnly: true,
//             secure: true,
//             sameSite: "None",
//             maxAge: 7 * 24 * 60 * 60 * 1000
//         })
//         return res.status(200).json({
//             success: true,
//             message: "Logout successfully"
//         })
//     } catch (error) {
//         console.log(error);
//         return res.status(404).json({
//             success: false,
//             message: "Logout failed"
//         })
        
//     }
// }

export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.userId).select("-password")
        // console.log(user);
        
        if (!user) {
            return res.status(404).json({
                success: false ,
                message: "UserProfile not found"
            })
        }

        return res.status(200).json({
            user
        })
    } catch (error) {
        console.log(error);
        
        return res.status(404).json({
            message: "get Profile not found "
        })
    }
}


export const updateUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.userId).select("-password")
        if (!user) {
            return res.status(401).json({
                success: false,
                message: true
            })
        }

        user.name = req.body.name || user.name
        user.email = req.body.email || user.email

        if (req.body.password) {
            user.password = await bcrypt.hash(password, 10)
        }

        const updateUser = await user.save()

        res.status(200).json({
            id: updateUser._id,
            name: updateUser.name,
            email: updateUser.email,
            role: updateUser.role,
            token : updateUser._id
        })


    } catch (error) {
        console.log(error);
        return res.status(404).json({
            success: false,
            message: "Update user profile failed "
        })
        
    }
}