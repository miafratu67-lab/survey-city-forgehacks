(function(root,factory){const M=factory();if(typeof module==='object'&&module.exports)module.exports=M;else root.RunnerModel=M})(globalThis,function(){
const districts=[{id:'hub',label:'Centre',yes:9,color:'#e4b36b'},{id:'west',label:'West',yes:5,color:'#7cc4aa'},{id:'east',label:'East',yes:2,color:'#8caeec'}];
const routes={
  balanced:{title:'City Dash',goal:'Collect 2 samples from each district',target:[2,2,2],population:[1,1,1],duration:2.65},
  proportional:{title:'City Rush',goal:'Collect 3 Centre, 2 West, 1 East (population 3:2:1)',target:[3,2,1],population:[3,2,1],duration:2.05}
};
const evidence=[
 {prompt:'Collect PRIMARY evidence (new data collected for your research).',items:[{text:'Your own interview',correct:true},{text:'Published census',correct:false},{text:'Old news report',correct:false}]},
 {prompt:'Collect QUANTITATIVE evidence (numerical data).',items:[{text:'47 bus users',correct:true},{text:'Diary entry',correct:false},{text:'Personal story',correct:false}]},
 {prompt:'Collect QUALITATIVE evidence (words, accounts or descriptions).',items:[{text:'Interview account',correct:true},{text:'Average wait: 9 min',correct:false},{text:'42% satisfied',correct:false}]},
 {prompt:'Collect SECONDARY evidence (already existing information).',items:[{text:'Published survey',correct:true},{text:'Your new interview',correct:false},{text:'Your observation',correct:false}]},
 {prompt:'Collect PRIMARY evidence.',items:[{text:'Your experiment data',correct:true},{text:'Historical archive',correct:false},{text:'Published statistics',correct:false}]},
 {prompt:'Collect QUANTITATIVE evidence.',items:[{text:'12 interviews per day',correct:true},{text:'Opinion quotation',correct:false},{text:'Field notes story',correct:false}]},
 {prompt:'Collect QUALITATIVE evidence.',items:[{text:'Resident testimony',correct:true},{text:'Number of departures',correct:false},{text:'15-minute mean',correct:false}]},
 {prompt:'Collect SECONDARY evidence.',items:[{text:'Existing census table',correct:true},{text:'Your new questionnaire',correct:false},{text:'Your new field notes',correct:false}]}
];
function sampleRows(){return Array.from({length:9},(_,i)=>{const blocked=[2,0,1,1,2,0,2,1,0][i];return districts.map((d,j)=>j===blocked?{kind:'block',label:'Barrier'}:{kind:'sample',district:d.id,label:d.label})})}
function evidenceRows(){return evidence.map((e,i)=>({prompt:e.prompt,items:[0,1,2].map(j=>{const x=e.items[(j+i)%3];return {kind:'evidence',label:x.text,correct:x.correct}})}))}
function assess(ids,mode){const r=routes[mode];if(!r||ids.length>6||ids.some(id=>!districts.some(d=>d.id===id)))throw Error('Invalid sample')
const counts=districts.map(d=>ids.filter(i=>i===d.id).length),total=ids.length*10,positive=ids.reduce((n,id)=>n+districts.find(d=>d.id===id).yes,0);
const truth=Math.round(10*districts.reduce((n,d,i)=>n+d.yes*r.population[i],0)/r.population.reduce((a,b)=>a+b));
const estimate=total?Math.round(100*positive/total):null;
return {counts,estimate,truth,error:estimate===null?null:Math.abs(estimate-truth),complete:ids.length===6&&counts.every((v,i)=>v===r.target[i])};
}
return {districts,routes,sampleRows,evidenceRows,assess};
});
