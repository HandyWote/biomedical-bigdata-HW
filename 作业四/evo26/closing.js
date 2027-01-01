module.exports=({page,t,rect,line,dot,C,mark,urls})=>{
 const s=page(26,'','','','开场我们说，学完大模型，能不能去生物学界炸鱼？读完论文，我们理解了单碱基表示的取舍，也保留了对训练版本比较的疑问。最让我们改观的是，DNA 确实只有四个主要字母，但人很难直接判断模型写出来的东西究竟有没有用。能不能为一个任务找到可靠又负担得起的评价方式，是我最想带回计算机专业继续思考的问题。谢谢大家。');
 s.background={color:C.navy};const green='63E7CB',ice='BDD1F3';mark(s,82,62,green,'557DFF');t(s,'好文分享    /    读完 Evo 1.5 之后',156,46,710,65,24,ice,true);
 t(s,'学完大模型，能去生物学界“炸鱼”吗？',79,153,1430,77,40,ice,true);
 t(s,'DNA 只有四个主要的字母。',74,259,1450,105,76,C.white,true);
 t(s,'可模型写得好不好，光靠读很难判断。',77,369,1460,107,68,green,true,'left','click1_last');
 [['表示','逐碱基读，保留位置。'],['对照','换个基线，重新看增幅。'],['评价','用独立证据验证功能。']].forEach(([a,b],i)=>{
  const x=82+i*488;t(s,a,x,496,84,52,24,green,true,'left','take'+i);t(s,b,x+82,496,395,52,24,C.white);
 });
 const links=[['paper1','Nguyen et al.    /    Science 2024','Evo 1'],['paper15','Merchant et al.    /    Nature 2026','Evo 1.5'],['paper2','Brixi et al.    /    Nature 2026','Evo 2'],['gpt','Brown et al.    /    NeurIPS 2020','GPT-3'],['prot','Xu et al.    /    ICML 2023','ProtST'],['instruct','Ouyang et al.    /    NeurIPS 2022','InstructGPT']];
 line(s,80,576,1520,576,'31527E',2);t(s,'论文与延伸阅读   /   点击打开原文',80,591,820,57,23,ice);t(s,'黄应辉     ·     谢谢大家',1040,591,478,57,24,C.white,true,'right');
 links.forEach(([k,by,title],i)=>{let x=80+i%3*492,y=i<3?664:762;let url=urls[k]||'https://arxiv.org/abs/2203.02155';t(s,title+'   ↗',x,y,432,42,28,green,true,'left','ref'+i,{hyperlink:{url,tooltip:title}});t(s,by,x,y+40,455,39,21,ice);});
};
