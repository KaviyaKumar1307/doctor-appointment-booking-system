import jwt from 'jsonwebtoken'
const authAdmin = async (req,res,next)=>{
  try{
     const {atoken} = req.headers
     if(!atoken){
        return res.status(403).json({success:false,message:'Not Authorized Login Again'})
     }
     const token_decode = jwt.verify(atoken, process.env.JWT_SECRET)

     if(!token_decode){
        return res.status(403).json({success:false,message:'Not Authorized Login Again'})
}
     next()
  }catch(error){
    console.log(error)
    return res.status(403).json({success:false,message:error.message})
  }
}
export default authAdmin