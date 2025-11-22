
import jsonwebtoken from "jsonwebtoken";
import usermodel from "../models/userModel.js";

const authMiddleware = (req,res,next) =>{
    try {
        // const authHeader = req.headers.authorization;
        // if (!authHeader || !authHeader.startsWith("Bearer ")) {
        //     return res.status(401).json({ success: false, message: "No token provided or invalid format" });
        // }
        const authHeader = req.headers.authorization || req.headers.token;
        console.log('🔑 Auth Header:', authHeader ? 'Present' : 'Missing');
        const token = authHeader?.startsWith("Bearer")?  authHeader.split(' ')[1]: authHeader;
        console.log('🎫 Token extracted:', token ? 'Yes' : 'No');
        if(!token) {
            console.log('❌ No token found');
                return res.status(403).json({
                status: false,
                message: 'Invalid token or expired!',
                data: null,
            });
        }

        jsonwebtoken.verify(token, process.env.SECRET || "token", async(err, decoded)=>{
            if(err){
                console.log('❌ JWT verification error:', err.message);
                return res.status(401).json({
                    status: 401,
                    message: 'You are Not Authorized',
                });
            }
            console.log('✅ Token verified successfully');
            console.log('📄 Decoded payload:', JSON.stringify(decoded, null, 2));
            const { id, email } = decoded;
            if(!email) {
                console.log('❌ No email token');
                return res.status(401).json({
                status: 401,
                message: 'Token must include email',
                });
            }
            const searchCriteria =  email ? { email } : { _id: id };
            console.log('🔍 Searching user with criteria:', searchCriteria);
            try {
                const userrecord = await usermodel.findOne(searchCriteria);
                console.log('👤 User found:', userrecord ? 'Yes' : 'No');
                if(!userrecord){
                    console.log('❌ User not found in database');
                    return res.status(401).json({
                        status: 401,
                        message: 'User not found',
                    });
                }
                req.user = {
                    id: userrecord._id,
                    email: userrecord.email,
                    role: userrecord.role,
                    
                };
                console.log('✅ User attached to request:', JSON.stringify(req.user, null, 2));
                return next();
            } catch (dbErr) {
                console.error('❌ Database error:', dbErr);
                return res.status(500).json({
                status: false,
                message: 'Internal server error',
                data: null,
                });
                
            }
        })

        // const token_decode = jwt.verify(token,process.env.JWT_SECRET);

        // req.body.userId= token_decode.id;
        // next();
    } catch (error) {
        console.error('❌ Unexpected error:', e);
            return res.status(500).json({
            status: false,
            message: 'Invalid token or expired!',
            data: null,
         });
     }

}

export default  authMiddleware;