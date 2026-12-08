export const QUESTION_COUNT=10;
export const DURATION_MS=10*60*1000;
export function grade(questions,answers){
  return questions.reduce((score,q,i)=>score+(answers[i]===q.correctIndex?1:0),0);
}
export function isAnswer(value){return value===null||(Number.isInteger(value)&&value>=0&&value<=3);}
export function expired(deadline,now=Date.now()){return now>=new Date(deadline).getTime();}
export function publicAttempt(a,now=Date.now()){
  return {id:String(a._id),status:a.status,startedAt:a.startedAt,deadline:a.deadline,serverNow:now,answers:a.answers,questions:a.questions.map(q=>({id:String(q.questionId),prompt:q.prompt,options:q.options,topic:q.topic,difficulty:q.difficulty}))};
}
export function resultView(a){return {id:String(a._id),status:a.status,score:a.score,total:a.questions.length,startedAt:a.startedAt,deadline:a.deadline,submittedAt:a.submittedAt,reason:a.reason,questions:a.questions.map((q,i)=>({id:String(q.questionId),prompt:q.prompt,options:q.options,topic:q.topic,difficulty:q.difficulty,correctIndex:q.correctIndex,selectedIndex:a.answers[i]??null,explanation:q.explanation,correct:a.answers[i]===q.correctIndex}))};}
export function historyView(a){return {id:String(a._id),score:a.score,total:a.questions.length,startedAt:a.startedAt,submittedAt:a.submittedAt,reason:a.reason};}
