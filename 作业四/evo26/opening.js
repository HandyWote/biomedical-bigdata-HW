module.exports=({page,t,rect,line,dot,img,C,dna,callout,mark})=>{
 let s=page(1,'','','','大家平时都让大模型做些什么？写完代码，我一般先运行一次，看看它有没有把事情做对。找课程选题的时候，我们也开过玩笑，学完大模型，能不能去生物学界炸鱼？后来我们读到 Merchant 团队这篇 Nature。它让我们重新想了一遍，模型写出的东西，究竟由谁来判对错。');
 s.background={color:C.navy};
 const green='63E7CB',ice='BDD1F3';
 mark(s,82,62,green,'557DFF');t(s,'生物医学大数据    /    作业四    ·    好文分享',156,46,730,65,24,ice,true);
 t(s,'Evo 1.5',79,180,760,66,44,green,true,'left','mainModel');
 t(s,'当大语言模型',74,263,785,125,93,C.white,true);
 t(s,'开始阅读 DNA',74,390,786,128,94,C.white,true);
 t(s,'从计算机科学的角度重读一篇 Nature 论文',82,544,800,60,31,ice);
 // A native, editable helix also frames the paper on the last slide.
 for(let i=0;i<52;i++){
  const a=i*.169+.35,x=784+i*15.35,y=180-76*Math.sin(i*.031),h=74*Math.sin(a);
  line(s,x,y-h,x,y+h,'244A87',2.5,'hlink'+i);dot(s,x,y-h,5+1.9*Math.cos(a),'427CE2','ha'+i);dot(s,x,y+h,5-1.9*Math.cos(a),green,'hb'+i);
 }
 rect(s,900,260,604,490,'20447A','paperGlow');rect(s,882,244,604,490,C.white,'paperShade');img(s,'paper15.png',899,261,570,456,'paper15');
 t(s,'Merchant et al.    ·    Nature 649, 749–758 (2026)',881,747,625,47,22,ice,false,'center');
 line(s,82,710,792,710,'314B76',2);t(s,'黄应辉     /     2024611031',82,741,708,57,32,C.white,true);
 t(s,'计算机科学与技术',84,805,640,44,24,ice);
 s=page(2,'我们先读到的是中间这篇 Nature','读 Evo 1.5 时，我们向前追溯模型的来源，又向后查了它能否适应更长的序列。','论文按首次在线发表时间排列    ·    点击论文标题图打开原文','我们最先看到的是中间的研究。它提出一个有意思的问题，能不能从基因周围的序列推断它可能承担的功能？为了弄懂作者为什么选择这个模型，我们回头读了前一篇 Science。再查下去，发现作者还在后续研究中扩展了模型处理的序列长度。今天主要想谈的是中间这篇，以及我们几次改变看法的过程。');
 const ideas=[['paper1','Science    /    2024.11','Evo 1','模型从哪里来','逐碱基建模与长序列计算'],['paper15','Nature    /    2025.11 在线','Evo 1.5','上下文能透露功能吗？','今天的主论文'],['paper2','Nature    /    2026.03 在线','Evo 2','再把窗口扩到百万','跨物种评测与长距离信息']];
 line(s,270,590,1330,590,'A5BDDF',3);
 ideas.forEach(([file,date,version,title,extra],i)=>{let x=[277,800,1323][i],w=i===1?467:368,h=w*.72,y=560-h,main=i===1;
 rect(s,x-w/2+6,y+7,w,h,main?'AECEEF':C.pale,file+'Glow');rect(s,x-w/2,y,w,h,C.white,file+'Shade',main?C.blue:C.line);
 img(s,file+'.png',x-w/2+8,y+9,w-16,h-18,file);dot(s,x,590,main?14:9,main?C.blue:C.muted,'paperDot'+i);
 t(s,date,x-218,602,436,45,22,C.muted,false,'center');t(s,version+'   '+title,x-244,649,488,61,main?32:27,main?C.blue:C.ink,true,'center',main?'mainModel':'');
 t(s,extra,x-231,715,462,47,main?27:24,main?C.teal:C.muted,main,'center');});
 s=page(3,'Evo 1.5 续写的序列中，有些确实能发挥作用','团队要检验的是，基因周围的 DNA 能否为预测生物功能提供线索。','Merchant et al.    /    Nature 2026    ·    摘要与 Fig. 1–3','一句话概括，研究者让一个学过大量 DNA 的模型接着往下写，然后检验写出来的序列到底能不能发挥预期作用。让我们意外的是，论文既报告了蛋白质的功能实例，也报告了直接由 RNA 发挥作用的实例。这两类结果的共同起点，是一个只练习过预测下一位的模型。那么功能线索是从哪里来的？');
 const parts=[['模型学到什么','序列规律','根据前文预测下一个碱基'],['论文要检验什么','上下文关联','附近的基因是否常有相关功能'],['作者观察到什么','部分功能得到验证','证据来自对受测对象的独立实验']];
 for(let i=0;i<3;i++){let x=80+500*i,col=[C.blue,C.teal,C.orange][i];
 t(s,parts[i][0],x,235,428,46,23,col,true);line(s,x,297,x+420,297,col,3,'stageLine'+i);t(s,parts[i][1],x,320,438,76,41,C.ink,true,'left','stageTitle'+i);t(s,parts[i][2],x,399,443,62,25,C.muted);
 if(i<2)line(s,x+422,354,x+480,354,C.muted,2.5,'',true);
 }
 rect(s,80,490,1440,151,C.pale,'exampleRow');t(s,'同一套模型',117,508,330,64,32,C.blue,true);t(s,'无须逐项微调',118,571,330,47,24,C.muted);
 line(s,476,515,476,615,'BED2ED',2);t(s,'蛋白质',528,516,375,52,29,C.ink,true,'left','protein');t(s,'由蛋白质发挥作用',528,570,390,45,24,C.muted);
 line(s,942,515,942,615,'BED2ED',2);t(s,'非编码 RNA',991,516,476,52,29,C.ink,true,'left','rna');t(s,'RNA 本身就能发挥作用',991,570,490,45,24,C.muted);
 callout(s,'模型只练习过预测下一个字母，功能线索从哪里来？','读到这里','click1_core');
 s=page(4,'论文的灵感来自自然语言处理','分布语义学关注一个词经常和哪些词一起出现。作者把这个想法带到了基因组研究。','Merchant et al.    /    Nature 2026    ·    Fig. 1a–b    /    下图为概念示意','先看一个中文词。只看到苹果两个字，可能想到水果，也可能想到一家公司。看到果园或者手机，我们的理解就变了。论文借用了分布语义学的直觉。某些细菌中，功能相关的基因经常相邻，这种共现关系可能提供功能线索。可是 DNA 连空格都没有，模型究竟把什么当成一个词？我们为此找到了前一篇 Science。');
 t(s,'文字里的上下文',82,236,450,54,29,C.blue,true);t(s,'同一个词出现在不同位置，含义也会变。',82,295,610,53,24,C.muted);
 [['果园里的','苹果','成熟了。'],['新款','苹果','手机发布了。']].forEach(([a,b,c],i)=>{let y=220+i*85;t(s,a,699,y,228,71,30,C.ink,false,'right');rect(s,953,y,117,71,C.pale,'word'+i,'',6);t(s,b,953,y,117,71,32,C.blue,true,'center');t(s,c,1095,y,380,71,30,C.ink)});
 line(s,80,417,1520,417,C.line,2);t(s,'基因组里的上下文',82,435,470,60,29,C.teal,true);t(s,'作者把这个思路称为“语义设计”。一些细菌中，功能相关的基因常常相邻。',490,436,1030,60,25,C.ink);
 dna(s,80,523,1400,74,'plain');[[0,6],[6,13],[13,18]].forEach(([a,b],i)=>{let x=80+1400*a/18,w=1400*(b-a)/18;rect(s,x+3,603,w-6,5,[C.blue,C.teal,C.blue][i],'region'+i);t(s,['相邻区域','当前区域','相邻区域'][i],x,611,w,45,22,i===1?C.teal:C.muted,true,'center')});
 callout(s,'如果我们来设计模型，DNA 里多长的一段才算一个“词”？','我们的疑问');
};
