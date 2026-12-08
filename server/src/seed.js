import 'dotenv/config';
import mongoose from 'mongoose';
import {pathToFileURL} from 'node:url';
import {Question} from './models.js';
import {questionBank} from './questions.js';
import {connectDB} from './db.js';
export async function seedQuestions(){await Question.bulkWrite(questionBank.map(q=>({updateOne:{filter:{seedKey:q.seedKey},update:{$setOnInsert:q},upsert:true}})));return Question.countDocuments();}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){try{await connectDB();await Question.init();console.log(`Question bank ready: ${await seedQuestions()} questions.`);}catch(e){console.error(e.message);process.exitCode=1;}finally{await mongoose.disconnect();}}
