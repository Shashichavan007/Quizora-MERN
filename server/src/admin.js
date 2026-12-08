import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import {User} from './models.js';
import {validEmail,validPassword} from './auth.js';
import {connectDB} from './db.js';
try{const email=process.env.ADMIN_EMAIL?.trim().toLowerCase(),password=process.env.ADMIN_PASSWORD;if(!validEmail(email)||!validPassword(password))throw Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (8+ characters, maximum 72 bytes).');await connectDB();await User.init();if(await User.exists({email}))throw Error('Email is already registered. Use a new dedicated admin email.');await User.create({name:'Quizora Admin',email,passwordHash:await bcrypt.hash(password,12),role:'admin'});console.log('Admin created. Remove ADMIN_PASSWORD from your environment.');}catch(e){console.error(e.message);process.exitCode=1;}finally{await mongoose.disconnect();}
