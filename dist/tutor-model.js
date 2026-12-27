// Survey City local supervised linear ML classifier.
// Runtime uses a trained weight matrix; no hard-coded topic-keyword routes.
(function(root,factory){const m=factory();if(typeof module==='object'&&module.exports)module.exports=m;else root.TutorModel=m})(globalThis,function(){
function features(text){const tokens=String(text).toLowerCase().normalize('NFKD').replace(/[^a-z0-9%°-]+/g,' ').trim().split(/\s+/).filter(Boolean),bag=new Set();for(let i=0;i<tokens.length;i++){const w=tokens[i];if(w.length<2)continue;bag.add('w:'+w);if(i+1<tokens.length)bag.add('b:'+w+' '+tokens[i+1]);const key='^'+w+'$';for(let n of [3,4])for(let j=0;j+n<=key.length;j++)bag.add('c:'+key.slice(j,j+n))}return [...bag]}
function vector(text,model){const fs=features(text),idx=fs.map(x=>model.vocab[x]).filter(Number.isInteger),v=idx.map(i=>model.idf[i]),norm=Math.sqrt(v.reduce((s,x)=>s+x*x,0))||1;return {idx,v:v.map(x=>x/norm),coverage:idx.length/Math.max(1,fs.length)}}
function softmax(a){const t=Math.max(...a),p=a.map(x=>Math.exp(x-t)),s=p.reduce((x,y)=>x+y,0);return p.map(x=>x/s)}
function infer(text,m){const x=vector(text,m);if(!x.idx.length)return {label:null,confidence:0,reason:'no learned features'};const scores=m.labels.map((_,c)=>m.bias[c]+x.idx.reduce((s,k,i)=>s+m.weights[c][k]*x.v[i],0));const p=softmax(scores),rank=p.map((score,c)=>({score,c})).sort((a,b)=>b.score-a.score),top=rank[0],margin=top.score-rank[1].score;let similarity=0;if(m.centroids)similarity=x.idx.reduce((s,k,i)=>s+m.centroids[top.c][k]*x.v[i],0);return {label:top.score>=m.threshold&&margin>=m.margin&&x.coverage>=m.coverage&&similarity>=m.minSimilarity&&m.labels[top.c]!=='unsupported'?m.labels[top.c]:null,confidence:top.score,margin,coverage:x.coverage,similarity,reason:m.labels[top.c]==='unsupported'?'out of scope':'trained topic classifier'} }
function train(rows,{epochs=220,lr=.28,l2=.001,threshold=.45,margin=.15,coverage=.18,minSimilarity=.10}={}){
const labels=[...new Set(rows.map(r=>r[0]))],df={};
for(const [,t]of rows)for(const k of features(t))df[k]=(df[k]||0)+1;
const vocab=Object.create(null),idf=[];for(const k of Object.keys(df).sort()){if(df[k]<2)continue;vocab[k]=idf.length;idf.push(Math.log((rows.length+1)/(df[k]+1))+1)}
let n=idf.length,weights=labels.map(()=>Array(n).fill(0)),bias=labels.map(()=>0),m={labels,vocab,idf,weights,bias,threshold,margin,coverage,minSimilarity};
const examples=rows.map(([y,t])=>({target:labels.indexOf(y),...vector(t,m)})),centroids=labels.map(()=>Array(n).fill(0));for(const x of examples)x.idx.forEach((k,i)=>centroids[x.target][k]+=x.v[i]);for(const c of centroids){let norm=Math.sqrt(c.reduce((s,x)=>s+x*x,0))||1;for(let i=0;i<n;i++)c[i]/=norm}
let rng=1234567;function random(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296}
for(let e=0;e<epochs;e++){const order=examples.slice();for(let i=order.length-1;i>0;i--){let j=Math.floor(random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}for(let x of order){let scores=labels.map((_,c)=>bias[c]+x.idx.reduce((s,k,i)=>s+weights[c][k]*x.v[i],0)),p=softmax(scores);for(let c=0;c<labels.length;c++){let err=(c===x.target?1:0)-p[c];bias[c]+=lr*err;for(let i=0;i<x.idx.length;i++){const k=x.idx[i];weights[c][k]+=lr*(err*x.v[i]-l2*weights[c][k])}}}}
m.centroids=centroids.map(c=>c.map(x=>+x.toFixed(5)));m.weights=weights.map(c=>c.map(x=>+x.toFixed(5)));m.idf=idf.map(x=>+x.toFixed(5));m.bias=bias.map(x=>+x.toFixed(5));return m}
return {train,infer,features}
})
