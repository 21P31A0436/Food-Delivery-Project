import userModel from "../models/userModel.js";
// import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";
import jsonwebtoken from "jsonwebtoken";
import { transporter, mailObj } from "../config/mailconfig.js";
//login
const createToken = (user) =>{
    return jsonwebtoken.sign({ id:user._id,email: user.email },process.env.JWT_SECRET,{ expiresIn:"30d" });
}

export const loginUser = async (req,res)=>{
    const {email,password} = req.body;
    try {
        const user  = await userModel.findOne({email}).select("+password").lean();
        if(!user){
            logger.warn(`Login failed - no user found: ${email}`);
            return res.status(403).json({
                success:false,
                message:"User does not exist. Please register."
            })
        }
        
        const match = await bcrypt.compare(password,user.password)
        if(!match){
            return res.status(403).json({
                success:false,
                message:"Invalid credential"
            })
        }


        const token = createToken(user)

        return res.status(201).json({
            success:true,
            message:"Login successful",
            token,
            email,
            name: user.name,
            role: user.role,
        })
    } catch (error) {
        console.log(error);
        logger.error("Login error", { error });
        return res.json({
            success:false,
            message:"error occured"
        })
    }   
}

//create token 

//reg 
export const registerUser =  async (req,res) =>{

    const {name,email,password} = req.body;
    try {
        const exist = await userModel.findOne({email}).lean();
        if (exist){
            return res.status(400).json({
                success:false,
                message:"user already exist"
            })
        }

        if(!validator.isEmail(email)){
            return res.json({
                success:false,message:"please provide correct email"
            })
        }
        if(password.length<4){
            return res.json({
                success:false,message:"please provide strong password"
            })
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt)
        const newUser = new userModel({
            name:name,
            email:email,
            password:hashedPassword,
            
        });

        const user = await newUser.save();
        // const token = createToken(user._id);
        // res.json({success:true,token})

        // ✅ create JWT with user data
        const token = jsonwebtoken.sign(
        { id: user._id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: "30d" }
        );
        const mailOptions=  await mailObj({
            mailto: user.email,
            subject: "Welcome to Food Delivery App",
            html: `<h2>Welcome to the Food Deliverary!</h2>
            <p>Dear User,</p>
            <p>Your account has been created successfully. Below are your login credentials:</p>
            <h2>Welcome, ${name}!</h2>
            <ul>
                <li><b>User Name:</b> ${name}!</li>
                <li><b>Password:</b> ${password}</li>
            </ul>
            <p>You can now log in and enjoy our services.</p>
            <p>Best regards</p>
            `,
        });

        transporter.sendMail(mailOptions, (err, info) => {
            if (err) {
                console.error("Error sending email:", err.message);
            } else {
                console.log("Welcome email sent:", info.response);
            }
        });
        return res.status(201).json({
            success:true,
            message:"Registration successful",
            token,
            email: user.email,
            name: user.name,
        });
    } catch (error) {
        console.log(error);
        if(!res.headersSent){

                return res.status(500).json ({
                success:false,
                message:"error occured",
                error:error.message
            });
        } 
    }
}

export default { loginUser, registerUser };