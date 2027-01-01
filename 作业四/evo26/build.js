const pptxgen = require('pptxgenjs');
const fs = require('fs'), path=require('path'),{imageSize}=require('image-size');
const p=new pptxgen(); p.layout='LAYOUT_WIDE';
p.author='黄应辉'; p.company='计算机科学与技术'; p.subject='生物医学大数据 · 作业四 · 好文分享'; p.title='当大语言模型开始阅读 DNA｜Evo 1.5 论文分享与思考';
const sc='Noto Sans CJK SC';p.theme={headFontFace:sc,bodyFontFace:sc,lang:'zh-CN'};
const C={ink:'10234A',blue:'165CE6',teal:'00847A',orange:'BC500D',muted:'506583',line:'D3DFEE',pale:'EDF4FF',mint:'E1F5EF',warm:'FFF0DF',white:'FFFFFF',navy:'0B1E42'};
const u=n=>n/120, name=id=>id?{objectName:'!!'+id}:{};
function box(x,y,w,h){return {x:u(x),y:u(y),w:u(w),h:u(h)}}
function t(s,text,x,y,w,h,sz,c=C.ink,bold=false,align='left',id='',opts={}){
  const latin=/^[\x00-\x7f·×→–—≠≤≥≈“”%]+$/.test(text);
  const width=v=>Array.from(v).reduce((a,m)=>a+(/[\u2e80-\u9fff\uf900-\uffff]/.test(m)?1:/[ .:;|!'il]/.test(m)?.29:/[MW@]/.test(m)?.91:/[A-Z0-9]/.test(m)?.638:.543),0);
  const lines=String(text).split('\n'), longest=Math.max(...lines.map(width));
  const wrap=longest*sz>1.12*w && h>=sz*(lines.length+1)*1.09;
  const size=wrap?sz:Math.min(sz, w/longest*.995);
  s.addText(String(text),{...box(x,y,w,h),fontFace:latin?'Arial':sc,fontSize:+(size*.6).toFixed(2),margin:0,align,bold,color:c,lang:'zh-CN',valign:'middle',wrap,paraSpaceBefore:0,paraSpaceAfter:0,lineSpacingMultiple:1,isTextBox:true,...name(id),...opts});
}
function rect(s,x,y,w,h,fill,id='',stroke='',r=0,tr=0){s.addShape(r?'roundRect':'rect',{...box(x,y,w,h),fill:{color:fill||C.white,transparency:fill?tr:100},line:stroke?{color:stroke,width:1.2}:{transparency:100},rectRadius:u(r),...name(id)})}
function line(s,x,y,X,Y,c=C.line,width=2,id='',arrow=false,dash=false){s.addShape('line',{...box(Math.min(x,X),Math.min(y,Y),Math.abs(X-x),Math.abs(Y-y)),flipH:X<x,flipV:Y<y,line:{color:c,width:width*.6,...(arrow?{endArrowType:'triangle'}:{}),...(dash?{dashType:'dash'}:{})},...name(id)})}
function dot(s,x,y,r,c,id=''){s.addShape('ellipse',{...box(x-r,y-r,r*2,r*2),line:{transparency:100},fill:{color:c},...name(id)})}
const urls={paper1:'https://doi.org/10.1126/science.ado9336',paper15:'https://doi.org/10.1038/s41586-025-09749-7',paper2:'https://doi.org/10.1038/s41586-026-10176-5',gpt:'https://arxiv.org/abs/2005.14165',prot:'https://proceedings.mlr.press/v202/xu23t.html'};
function img(s,file,x,y,w,h,id=''){
 const f=path.join(__dirname,'media',file);if(!fs.existsSync(f)){if(!process.env.PREVIEW)throw Error(f);rect(s,x,y,w,h,C.pale,id);return}
 const {width,height}=imageSize(fs.readFileSync(f)),a=Math.min(w/width,h/height),url=urls[path.parse(file).name];
 s.addImage({path:f,...box(x+(w-width*a)/2,y+(h-height*a)/2,width*a,height*a),...name(id),altText:file.replace('.png',''),...(url?{hyperlink:{url}}:{})});
}
function callout(s,v,label='我们的判断',id=''){
 const k=id?`${id}_`:'';const alt=/作者|论文|研究|证据|发现|结果/.test(label);
 rect(s,80,688,1440,96,alt?C.mint:C.warm,k+'opbox');rect(s,80,688,7,96,alt?C.teal:C.orange,k+'opline');
 const a=Math.max(188,label.length*25+48);t(s,label,111,696,a-38,80,24,alt?C.teal:C.orange,true,'left',k+'oplab');
 t(s,v,100+a,696,1390-a,80,28,C.ink,true,'left',k+'optext');
}
function dna(s,x,y,w,h,mode='single'){
 const groups={triple:[3,3,3,3,3,3], mixed:[3,3,0,0,0,0,0,3,3,0],bpe:[2,4,1,2,3,4,2],single:Array(18).fill(1),plain:Array(18).fill(0)}[mode];
 const delta=w/18,seq='ACGTACGTACGTACGTAC';let j=0;
 groups.forEach((n,i)=>{let non=n===0&&mode==='mixed',fill=n===0?(non?'F0F3F9':C.pale):[C.pale,C.mint][i%2];let len=n||1;
  rect(s,x+j*delta+3,y,delta*len-6,h,fill,`seqBox${j}`,n>=2?(i%2?'80C8BB':'83AAF8'):'',5);
  for(let k=0;k<len;k++,j++) t(s,seq[j],x+j*delta,y,delta,h,Math.min(37,h*.54),non?C.muted:(i%2&&n?C.teal:C.blue),true,'center','base'+j);
 });
}
function layers(s,x,y,w,h,v=1){for(let i=0;i<32;i++){
 let att=v===1?[8,16,24].includes(i):[3,10,17,24,31].includes(i);
 rect(s,x+i*w/32+2,y+(att?0:h*.1),w/32-4,h*(att?1:.8),att?C.orange:v===1?C.teal:['58C9BA',C.teal,C.blue][i%3],'layer'+i,'',2);
}}
function papers(s,x,y,w,h,focus=1){['paper1','paper15','paper2'].forEach((f,i)=>{const b=i===focus?1:.8;img(s,f+'.png',x+i*w/3+(1-b)*w/6,y+(1-b)*h/2,w/3*b,h*b,f)})}
function mark(s,x,y,c1,c2){for(let i=0;i<7;i++){const a=Math.sin(i*.65-.4);rect(s,x+i*7,y+12-11*a,4,6+14*Math.abs(a),i%3?c1:c2,'mark'+i)}}
function page(n,title,sub,src,note){
 if(n!==p._slides.length+1)throw Error('Page order '+n);
 const s=p.addSlide();s.background={color:C.white};s.addNotes(note);
 if(n===1||n===26)return s;
 const j=[4,10,17,20,26].findIndex(k=>n<=k);
 mark(s,80,23,C.blue,C.teal);t(s,'Evo',146,16,80,47,30,C.ink,true,'left','brand');
 ['论文分享','模型设计','研究结果','后续发展','我们的思考'].forEach((v,i)=>{t(s,v,272+169*i,17,145,48,22,i===j?C.blue:C.muted,i===j,'center','nav'+i)});
 line(s,80,77,1520,77,C.line,1.6,'headRule');rect(s,295+169*j,74,100,5,C.blue,'headTab');
 let active=j===1?0:j===3?2:1;
 ['Evo 1','Evo 1.5','Evo 2'].forEach((v,i)=>{const x=1160+i*123;dot(s,x,41,5.2,i===active?C.teal:C.line,'indicator'+i);t(s,v,x+14,19,98,44,21,i===active?C.teal:C.muted,i===active,'left','paperTxt'+i)});
 t(s,title,78,87,1440,79,49,C.ink,true);t(s,sub,81,160,1439,46,26,C.muted);
 line(s,80,818,1520,818,C.line,1.6,'footRule');t(s,src,80,834,1280,42,19,C.muted);
 t(s,String(n).padStart(2,'0'),1378,831,67,49,24,C.blue,true,'right');t(s,' / 26',1449,831,71,49,22,C.muted,false,'right','totalPages');
 return s;
}
const api={page,t,rect,line,dot,img,C,dna,layers,papers,callout,urls,mark};
for(const [f,start,end] of [['opening',1,4],['model',5,10],['results',11,14],['findings',15,20],['debate',21,25],['closing',26,26]]){
 if(process.env.PREVIEW && !fs.existsSync(path.join(__dirname,f+'.js'))){for(let i=start;i<=end;i++)page(i,'','','','In progress');continue;}
 require('./'+f)(api);
}
if(p._slides.length!==26) throw Error('Wrong page count');
p.writeFile({fileName:process.argv[2]||'/tmp/f26/raw.pptx',compression:true});
