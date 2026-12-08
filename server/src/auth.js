import jwt from 'jsonwebtoken';
import {User} from './models.js';
const cookieName='quizora_session';
const cookieOptions=()=>({httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict',path:'/'});
export function issueSession(res,user){const token=jwt.sign({sub:String(user._id)},process.env.JWT_SECRET,{algorithm:'HS256',expiresIn:'12h'});res.cookie(cookieName,token,{...cookieOptions(),maxAge:12*60*60*1000});}
export function clearSession(res){res.clearCookie(cookieName,cookieOptions());}
export function userView(user){return {id:String(user._id),name:user.name,email:user.email,role:user.role};}
export async function requireAuth(req,res,next){
  try{
    const token=(req.headers.cookie||'').split(';').map(v=>v.trim()).find(v=>v.startsWith(cookieName+'='))?.slice(cookieName.length+1);
    if(!token)return res.status(401).json({message:'Please sign in to continue.'});
    let payload;try{payload=jwt.verify(token,process.env.JWT_SECRET,{algorithms:['HS256']});}catch{return res.status(401).json({message:'Your session expired. Please sign in again.'});}
    const user=await User.findById(payload.sub);if(!user)return res.status(401).json({message:'Account not found.'});req.user=user;next();
  }catch(e){next(e);}
}
export function requireAdmin(req,res,next){if(req.user.role!=='admin')return res.status(403).json({message:'Administrator access required.'});next();}
export function validEmail(value){return typeof value==='string'&&value.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);}
export function validPassword(value){return typeof value==='string'&&value.length>=8&&Buffer.byteLength(value)<=72;}
