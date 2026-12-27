(function(root,factory){const m=factory();if(typeof module==='object'&&module.exports)module.exports=m;else root.StudyModel=m})(globalThis,function(){
 const DAY=86400000,intervals=[0,1,3,7,14,30];
 const due=(s,now)=>!!s?.attempts&&Number.isFinite(s.due)&&s.due<=now;
 const retained=(s,now)=>!!s?.attempts&&s.step>=3&&!due(s,now);
 const weak=s=>!!s?.attempts&&s.lastCorrect===false;
 function priority(s,now){return weak(s)?0:due(s,now)?1:!s?.attempts?2:3+(s.step||0)}
 function update(s={},correct,now,allowAdvance=true){let step=s.step||0,nextDue=s.due;if(!correct){step=0;nextDue=now}else if(!step||(allowAdvance&&due(s,now))){step=Math.min(5,step+1);nextDue=now+intervals[step]*DAY}return {attempts:(s.attempts||0)+1,lastCorrect:correct,step,due:nextDue}}
 function ordered(items,stats,now){return items.slice().sort((a,b)=>priority(stats[a.id],now)-priority(stats[b.id],now))}
 return {DAY,due,retained,weak,update,ordered,priority}
})
