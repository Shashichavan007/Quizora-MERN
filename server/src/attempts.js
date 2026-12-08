import {Attempt} from './models.js';
import {expired,grade} from './logic.js';
// Compare-and-swap ensures a concurrent save cannot silently be lost at submission.
export async function finalize(attempt,requestedReason='manual'){
  let a=attempt;
  for(let i=0;i<15;i++){
    if(!a||a.status==='submitted')return a;
    const now=new Date(),reason=expired(a.deadline,now.getTime())?'timeout':requestedReason;
    const updated=await Attempt.findOneAndUpdate({_id:a._id,status:'in_progress',revision:a.revision},{$set:{status:'submitted',score:grade(a.questions,a.answers),reason,submittedAt:reason==='timeout'?a.deadline:now},$inc:{revision:1}},{new:true});
    if(updated)return updated;
    a=await Attempt.findById(a._id);
  }
  throw Object.assign(new Error('The attempt is busy. Please retry.'),{status:409});
}
export async function settle(a){return a?.status==='in_progress'&&expired(a.deadline)?finalize(a,'timeout'):a;}
export async function sweepExpired(user){
  const filter={status:'in_progress',deadline:{$lte:new Date()}};if(user)filter.user=user;
  const attempts=await Attempt.find(filter).limit(100);
  await Promise.all(attempts.map(a=>finalize(a,'timeout')));
}
