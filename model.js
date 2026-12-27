(function(root,factory){ const model=factory(); if(typeof module==='object'&&module.exports) module.exports=model; else root.SurveyModel=model })(typeof globalThis==='object'?globalThis:this,function(){
  const sites=[{id:'hub',name:'Central interchange',area:'City centre',positive:9,description:'Frequent buses; mainly commuters.'},{id:'west',name:'West housing',area:'Residential district',positive:5,description:'Less frequent suburban routes.'},{id:'east',name:'East hillside',area:'Outlying district',positive:2,description:'Long waits, fewer transport choices.'}];
  const truth=Math.round(sites.reduce((a,s)=>a+s.positive,0)/30*100);
  function evaluate(visits){
    if(visits.length!==3||visits.some(v=>!sites.some(s=>s.id===v)))throw Error('Three valid visits required');
    const positives=visits.reduce((sum,v)=>sum+sites.find(s=>s.id===v).positive,0);
    const percent=Math.round(100*positives/30);
    return {positive:positives,total:30,percent,truth,error:Math.abs(percent-truth),covered:new Set(visits).size,missing:sites.filter(s=>!visits.includes(s.id)).map(s=>s.name)};
  }
  // Transparent, deterministic rubric. Never claim to understand meaning like an AI.
  function rubric(answer){
    const a=answer.toLowerCase();
    const coverage=/only|miss|exclude|left out|not include|under.?represent|one area|one location|one place/.test(a);
    const difference=/different|wait|frequen|less|more|reliab|service|experience|route/.test(a);
    const sample=/represent|bias|general|valid|population|skew/.test(a);
    if(!coverage)return {pass:false,hint:'Who could never be selected when all interviews happen at the interchange?'};
    if(!difference)return {pass:false,hint:'How could bus experiences elsewhere differ from those in the centre?'};
    if(!sample)return {pass:false,hint:'Connect that missing group to whether the sample represents the whole city.'};
    return {pass:true,hint:'Your explanation contains coverage, differing experiences, and representativeness. Read it back to make sure the reasoning connects.'};
  }
  return {sites,truth,evaluate,rubric};
});
