/* Módulo de relatório: roda do eneagrama (SVG) + corpo do relatório.
   Usa TIPOS, FORCA e lead (globais definidos no index). */
const COR={1:"#E4572E",2:"#E84393",3:"#F39C12",4:"#F7CA18",5:"#27AE60",6:"#2E86DE",7:"#5DADE2",8:"#34495E",9:"#16A085"};
/* o que cada tipo traz quando é secundário (dá a cor do eixo principal) */
const SECUND={1:"traz método e padrão",2:"traz o relacional e o acolhimento",3:"traz velocidade e foco em meta",4:"traz propósito e um jeito próprio",5:"traz análise e fundamento",6:"traz cautela e garantia",7:"traz energia e flexibilidade",8:"assume a frente e dá peso",9:"traz calma e conciliação"};
/* cobrar / feedback / exigir por tipo (do método) */
const GESTAO={
1:{cobrar:"Pelo combinado e pelo critério, não pelo esforço. Esse perfil já se cobra; reforçar a falha alimenta a autocobrança.",feedback:"Separar o fato do juízo sobre a pessoa. Reconhecer o rigor e a entrega; crítica genérica pesa demais.",exigir:"Apontar o padrão objetivo e o prazo. Firmeza funciona, com cuidado pra não virar rigidez."},
2:{cobrar:"Pelo vínculo e pelo impacto no time ou no cliente.",feedback:"Reconhecer em público e corrigir em particular. Crítica seca, sem passar pela relação, fecha a pessoa.",exigir:"Enquadrar como confiança. Evitar expor diante dos outros."},
3:{cobrar:"Direta, em número e prazo. Responde a meta clara e a placar.",feedback:"Foco no resultado, não na pessoa; tende a confundir desempenho com valor próprio.",exigir:"Meta clara com prazo e ganho. Evitar crítica pública, que mexe na imagem."},
4:{cobrar:"Ligada ao sentido e ao padrão combinado, não à produtividade crua.",feedback:"Específico e sincero, sem comparar com outra pessoa. Comparação desmotiva.",exigir:"Prazo e critério de conclusão mesmo sem inspiração, valorizando a contribuição."},
5:{cobrar:"Com dado e lógica, com prazo pra fechar a análise.",feedback:"Técnico e fundamentado, sem apelo emocional.",exigir:"Cobrar a decisão no prazo combinado, sem interromper a concentração."},
6:{cobrar:"Com clareza e combinado firme, reduzindo a incerteza. Cobrança no susto trava.",feedback:"Previsível e consistente; incoerência da liderança é o que mais afeta.",exigir:"Apresentar o quadro completo e o porquê. Segurança destrava; ameaça paralisa."},
7:{cobrar:"Sobre o que ficou inacabado, pedindo fechamento, não tarefa nova.",feedback:"Leve no tom e concreto, mostrando o acúmulo de pendências.",exigir:"Compromisso de concluir antes de abrir nova frente; engessar o método dispersa."},
8:{cobrar:"Direta e objetiva. Rodeio ou cobrança diante dos outros vira confronto.",feedback:"Direto e em particular; correção diante da equipe é lida como desafio.",exigir:"Definir o objetivo e dar espaço de decisão. Microgestão gera reação."},
9:{cobrar:"Com acompanhamento próximo e passos curtos; tende a procrastinar.",feedback:"Calmo e valorizando, com pedido claro. Tom agressivo faz recuar.",exigir:"Prazo curto e checagem combinada. Pressão forte paralisa; constância move."}
};
/* setores/funções onde o perfil tende a render bem — genérico da indústria, sem viés */
const SETOR={
1:"qualidade, processos, auditoria, controle e produção com padrão",
2:"atendimento, RH, treinamento, pós-venda e vendas de relacionamento",
3:"comercial, metas e expansão, gestão de projetos e negociação",
4:"marketing, criação e design, desenvolvimento de produto e comunicação de marca",
5:"planejamento, análise de dados, engenharia, PCP, P&D e controladoria",
6:"segurança do trabalho, qualidade, compliance, estoque e logística, manutenção preventiva e financeiro",
7:"inovação e novos projetos, gestão de imprevisto e crise, vendas e eventos",
8:"liderança operacional, negociação difícil, operações e gestão de equipe sob pressão",
9:"mediação, atendimento, RH e funções de integração e trabalho em equipe"
};

function buildWheel(sc){
 const cx=220,cy=212,R=150,rMax=140,labelR=176;
 const order=[9,1,2,3,4,5,6,7,8]; // 9 no topo, horário
 const ang=t=>-90+order.indexOf(t)*40;
 const pt=(a,r)=>[ (cx+r*Math.cos(a*Math.PI/180)).toFixed(1), (cy+r*Math.sin(a*Math.PI/180)).toFixed(1) ];
 const maxSc=108;
 // linhas internas do eneagrama
 const linha=(seq,extra='')=>{const pts=seq.map(t=>pt(ang(t),R).join(',')).join(' ');return `<polyline points="${pts}" fill="none" stroke="#c7ccd6" stroke-width="1.3" ${extra}/>`;};
 let svg=`<svg viewBox="0 0 440 500" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;max-width:420px;display:block;margin:0 auto">`;
 svg+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#c7ccd6" stroke-width="1.6"/>`;
 svg+=linha([9,3,6,9]); // triângulo
 svg+=linha([1,4,2,8,5,7,1]); // hexad
 // pétalas
 for(const t of order){
  const v=Math.max(sc[t]/maxSc,0.06); const r=rMax*v;
  const a0=ang(t)-19,a1=ang(t)+19;
  const p0=pt(a0,r),p1=pt(a1,r);
  svg+=`<path d="M${cx},${cy} L${p0[0]},${p0[1]} A${r.toFixed(1)},${r.toFixed(1)} 0 0 1 ${p1[0]},${p1[1]} Z" fill="${COR[t]}" fill-opacity="0.9" stroke="#fff" stroke-width="1"/>`;
 }
 // rótulos T1..T9
 for(const t of order){
  const [x,y]=pt(ang(t),labelR);
  svg+=`<g><rect x="${(x-15)}" y="${(y-11)}" rx="5" width="30" height="22" fill="#fff" stroke="#c7ccd6" stroke-width="1"/><text x="${x}" y="${(+y+4)}" text-anchor="middle" font-size="12" font-weight="700" fill="#15171c" font-family="Arial">T${t}</text></g>`;
 }
 // legenda (ordenada por pontuação desc)
 const ordem=Object.keys(sc).map(Number).sort((a,b)=>sc[b]-sc[a]);
 let lx=18,ly=452,col=0;
 ordem.forEach((t,i)=>{
  const px=18+(i%3)*140, py=452+Math.floor(i/3)*18;
  const pc=Math.round(sc[t]/maxSc*100);
  svg+=`<rect x="${px}" y="${py-9}" width="11" height="11" rx="2" fill="${COR[t]}"/><text x="${px+16}" y="${py}" font-size="12" fill="#15171c" font-family="Arial">T${t} · ${pc}%</text>`;
 });
 svg+=`</svg>`;
 return svg;
}

function dedupR(arr){const s=new Set(),o=[];arr.forEach(x=>{const k=x.toLowerCase();if(!s.has(k)){s.add(k);o.push(x);}});return o;}

/* mode: 'user' (participante, enxuto) ou 'lider' (liderança, completo com gráfico) */
function buildReportBody(top3,sc,mode){
 const [a,b,c]=top3,T=TIPOS;
 const cont={};top3.forEach(t=>cont[FORCA[t]]=(cont[FORCA[t]]||0)+1);
 let fm=FORCA[a],mx=0;Object.entries(cont).forEach(([k,v])=>{if(v>mx){mx=v;fm=k;}});
 const li=x=>x.map(y=>`<li>${y}</li>`).join('');
 const chip=(t,i)=>`<div class="tag ${i===0?'p1':''}"><div class="r">${i===0?'Principal':'Também forte'}</div><div class="nm">${t} · ${T[t].perfil}</div><div class="sc">Potencial: ${T[t].gph}</div></div>`;

 /* ===== PARTICIPANTE: só os principais + breve explicação ===== */
 if(mode==='user'){
  return `
  <div class="logo"><img src="logo-atrius.png" alt="Atrius"></div>
  <div class="tophead"><h1>Resultado de ${lead.nome||'você'}</h1></div>
  <p class="sub">Teu mapeamento apontou três perfis que mais te representam, começando pelo principal. Não existe perfil melhor ou pior.</p>
  <div class="tri">${top3.map(chip).join('')}</div>
  <div class="sec"><h3>O que isso quer dizer</h3>
   <p>Teu perfil principal é o <b>${a} · ${T[a].perfil}</b> (Potencial ${T[a].gph}). O teu forte é <b>${T[a].pot}</b>, e no fundo o que te move é <b>${T[a].motivacao.toLowerCase()}</b>.</p>
   <p>Os outros dois dão a cor do teu eixo: o <b>${b} · ${T[b].perfil}</b> ${SECUND[b]}, e o <b>${c} · ${T[c].perfil}</b> ${SECUND[c]}.</p></div>
  <div class="sec" style="text-align:center"><h3 style="color:#0F52A0">Obrigado pela participação!</h3></div>`;
 }

 /* ===== LIDERANÇA: completo, com o gráfico do mapa ===== */
 return `
  <div class="logo"><img src="logo-atrius.png" alt="Atrius"></div>
  <div class="tophead"><span class="pill">Leitura da liderança</span>
   <h1>Mapa de ${lead.nome_completo||'Participante'}</h1>
   <p class="sub">${lead.telefone} · ${lead.email}</p></div>
  <p class="sub">Tríade: <b>${a} · ${T[a].perfil}</b>, <b>${b} · ${T[b].perfil}</b> e <b>${c} · ${T[c].perfil}</b>. Força-motriz que domina: <b>${fm}</b>.</p>
  <div class="tri">${top3.map(chip).join('')}</div>
  <div class="sec"><h3>Mapa dos potenciais</h3>${buildWheel(sc)}
   <p class="note" style="text-align:center">Quanto maior a pétala, mais forte o potencial. O percentual é a força de cada tipo no perfil.</p></div>
  <div class="sec"><h3>O circuito do perfil principal</h3>
   <div class="camadas">
    <div class="cam"><div class="k">Potencial (o forte)</div><div class="v">${T[a].pot}</div></div>
    <div class="cam"><div class="k">Motivação (o que busca)</div><div class="v">${T[a].motivacao}</div></div>
    <div class="cam"><div class="k">Medo (o que evita)</div><div class="v">${T[a].medo}</div></div>
    <div class="cam"><div class="k">Ação automática</div><div class="v">${T[a].acao}</div></div>
    <div class="cam"><div class="k">Vício emocional (pra cuidar)</div><div class="v">${T[a].vicio}</div></div>
   </div></div>
  <div class="sec"><h3>Como essa pessoa funciona</h3>
   <p>Eixo no <b>${a} · ${T[a].perfil}</b> (Potencial ${T[a].gph}), com influência do <b>${b} · ${T[b].perfil}</b> e do <b>${c} · ${T[c].perfil}</b>. O principal diz como conduzir; os secundários mostram como a pessoa reage conforme a situação.</p></div>
  <div class="sec"><h3>Pontos fortes</h3><ul>${li(dedupR([...T[a].forcas,...T[b].forcas,...T[c].forcas]).slice(0,7))}</ul></div>
  <div class="sec"><h3>Pontos de atenção</h3><ul>${li(dedupR([...T[a].melhorar,...T[b].melhorar,...T[c].melhorar]).slice(0,7))}</ul></div>
  <div class="gestor">
    <h3>Para a liderança — como conduzir, cobrar e dar feedback</h3>
    <div class="grow">
     <div class="gcol"><div class="gk">Onde rende mais</div><ul>${li(dedupR([...T[a].rende,...T[b].rende]).slice(0,5))}</ul></div>
     <div class="gcol"><div class="gk">O que desgasta</div><ul>${li(dedupR([...T[a].desgasta,...T[b].desgasta]).slice(0,5))}</ul></div>
    </div>
    <p><b>Como cobrar:</b> ${GESTAO[a].cobrar}</p>
    <p><b>Como dar feedback:</b> ${GESTAO[a].feedback}</p>
    <p><b>Como exigir:</b> ${GESTAO[a].exigir}</p>
    <p><b>O que trava a conversa:</b> ${T[a].convTrava}</p>
    <p><b>Setores onde o perfil tende a render bem:</b> ${SETOR[a]}. Com o reforço do <b>${b} · ${T[b].perfil}</b>, soma também em ${SETOR[b]}.</p>
    <p><b>Como os secundários agem no principal:</b> o eixo é o <b>${a} · ${T[a].perfil}</b>; o <b>${b} · ${T[b].perfil}</b> ${SECUND[b]} e o <b>${c} · ${T[c].perfil}</b> ${SECUND[c]}. São eles que dão a cor do eixo, por isso duas pessoas com o mesmo principal agem diferente.</p>
    <p><b>Movimento de desenvolvimento (pra trabalhar com a pessoa):</b> ${T[a].mov}</p>
  </div>
  <p class="note">Leitura da liderança. Ponto de partida pra conversa. Não substitui o mapeamento completo com avaliador certificado.</p>`;
}

/* ===== versão para E-MAIL: tudo inline, barras no lugar da roda (SVG não renderiza em e-mail) ===== */
const LOGO_URL="https://eneagrama.atrius.ind.br/logo-atrius.png";
function barrasEmail(sc){
 const ord=Object.keys(sc).map(Number).sort((a,b)=>sc[b]-sc[a]);
 return ord.map(t=>{const pc=Math.round(sc[t]/108*100);
  return `<tr><td style="font-size:13px;color:#15171c;padding:3px 8px 3px 0;white-space:nowrap">${t} · ${TIPOS[t].gph}</td>`+
   `<td style="width:100%;padding:3px 0"><div style="background:#ececf1;border-radius:9px;height:11px;width:100%"><div style="background:${COR[t]};height:11px;border-radius:9px;width:${pc}%"></div></div></td>`+
   `<td style="font-size:13px;color:#64748b;padding:3px 0 3px 8px">${pc}%</td></tr>`;}).join('');
}
/* roda radial como IMAGEM (renderiza em e-mail): polarArea via QuickChart */
function buildWheelImg(sc){
 const order=[9,1,2,3,4,5,6,7,8];
 const labels=order.map(t=>'T'+t+' '+Math.round(sc[t]/108*100)+'%');
 const data=order.map(t=>Math.round(sc[t]/108*100));
 const colors=order.map(t=>COR[t]);
 const cfg={type:'polarArea',data:{labels:labels,datasets:[{data:data,backgroundColor:colors,borderColor:'#ffffff',borderWidth:1}]},
  options:{legend:{position:'bottom',labels:{boxWidth:11,fontSize:11,padding:7}},
   scale:{ticks:{display:false,max:100,beginAtZero:true},gridLines:{color:'#e5e7eb'}},title:{display:false}}};
 const url='https://quickchart.io/chart?bkg=white&w=380&h=460&c='+encodeURIComponent(JSON.stringify(cfg));
 return '<div style="text-align:center;margin-top:8px"><img src="'+url+'" alt="Mapa dos potenciais" width="340" style="width:340px;max-width:100%"></div>';
}
function buildEmailHTML(top3,sc,mode){
 const [a,b,c]=top3,T=TIPOS;
 const cont={};top3.forEach(t=>cont[FORCA[t]]=(cont[FORCA[t]]||0)+1);
 let fm=FORCA[a],mx=0;Object.entries(cont).forEach(([k,v])=>{if(v>mx){mx=v;fm=k;}});
 const ded=arr=>{const s=new Set(),o=[];arr.forEach(x=>{const k=x.toLowerCase();if(!s.has(k)){s.add(k);o.push(x);}});return o;};
 const liI=arr=>arr.map(y=>`<li style="margin:3px 0">${y}</li>`).join('');
 const tag=(t,i)=>`<td style="padding:6px"><div style="border:1.5px solid ${i===0?'#C8102E':'#e5e7eb'};background:${i===0?'rgba(200,16,46,.07)':'#fff'};border-radius:12px;padding:10px 12px"><div style="font-size:11px;color:#6a7180;font-weight:700">${i===0?'Principal':'Também forte'}</div><div style="font-weight:800;margin:2px 0;color:#0f172a">${t} · ${T[t].perfil}</div><div style="font-size:11px;color:#6a7180">Potencial: ${T[t].gph}</div></div></td>`;
 const head=`<div style="margin:0;padding:0;background:#f4f4f4"><div style="max-width:640px;margin:0 auto;padding:20px;font-family:Arial,Helvetica,sans-serif;color:#15171c"><div style="background:#fff;border-radius:14px;padding:26px;border:1px solid #e5e7eb">`+
  `<div style="text-align:center;margin-bottom:10px"><img src="${LOGO_URL}" alt="Atrius" height="40" style="height:40px"></div>`;
 const triTable=`<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:separate"><tr>${top3.map(tag).join('')}</tr></table>`;
 const foot=`<p style="font-size:11px;color:#94a3b8;margin-top:20px">Resultado de autoconhecimento, ponto de partida pra conversa. Não substitui o mapeamento completo com avaliador certificado.</p></div></div></div>`;

 if(mode==='user'){
  return head+
   `<h1 style="font-size:23px;text-align:center;margin:4px 0 2px;color:#0f172a">Resultado de ${lead.nome||'você'}</h1>`+
   `<p style="font-size:14px;color:#6a7180;text-align:center;margin:0 0 14px">Teu mapeamento apontou três perfis que mais te representam, começando pelo principal.</p>`+
   triTable+
   `<div style="font-size:12px;color:#0F52A0;font-weight:800;text-transform:uppercase;letter-spacing:.4px;margin-top:20px">O que isso quer dizer</div>`+
   `<p style="font-size:14.5px;line-height:1.5">Teu perfil principal é o <b>${a} · ${T[a].perfil}</b> (Potencial ${T[a].gph}). O teu forte é <b>${T[a].pot}</b>, e no fundo o que te move é <b>${T[a].motivacao.toLowerCase()}</b>.</p>`+
   `<p style="font-size:14.5px;line-height:1.5">Os outros dois dão a cor do teu eixo: o <b>${b} · ${T[b].perfil}</b> ${SECUND[b]}, e o <b>${c} · ${T[c].perfil}</b> ${SECUND[c]}.</p>`+
   `<p style="font-size:16px;font-weight:800;color:#0F52A0;text-align:center;margin-top:18px">Obrigado pela participação!</p>`+
   foot;
 }
 // ===== liderança =====
 const camada=(k,v)=>`<tr><td style="padding:7px 0;color:#64748b;width:42%;vertical-align:top;font-size:14px">${k}</td><td style="padding:7px 0;font-weight:700;color:#0f172a;font-size:14px">${v}</td></tr>`;
 return head+
  `<div style="text-align:center"><span style="display:inline-block;background:rgba(200,16,46,.10);color:#C8102E;border-radius:99px;padding:3px 12px;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.4px">Leitura da liderança</span></div>`+
  `<h1 style="font-size:22px;text-align:center;margin:6px 0 2px;color:#0f172a">Mapa de ${lead.nome_completo||'Participante'}</h1>`+
  `<p style="font-size:13px;color:#6a7180;text-align:center;margin:0 0 6px">${lead.telefone} · ${lead.email}</p>`+
  `<p style="font-size:14px;color:#6a7180;text-align:center;margin:0 0 12px">Tríade: <b>${a} · ${T[a].perfil}</b>, <b>${b} · ${T[b].perfil}</b> e <b>${c} · ${T[c].perfil}</b> · Força-motriz: <b>${fm}</b></p>`+
  triTable+
  `<div style="font-size:12px;color:#0F52A0;font-weight:800;text-transform:uppercase;letter-spacing:.4px;margin-top:20px">Mapa dos potenciais</div>`+
  `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;margin-top:6px">${barrasEmail(sc)}</table>`+
  `<div style="font-size:12px;color:#0F52A0;font-weight:800;text-transform:uppercase;letter-spacing:.4px;margin-top:20px">O circuito do perfil principal</div>`+
  `<table style="width:100%;border-collapse:collapse;margin-top:4px">`+
   camada('Potencial (o forte)',T[a].pot)+camada('Motivação (o que busca)',T[a].motivacao)+camada('Medo (o que evita)',T[a].medo)+camada('Ação automática',T[a].acao)+camada('Vício emocional (pra cuidar)',T[a].vicio)+`</table>`+
  `<div style="font-size:12px;color:#0F52A0;font-weight:800;text-transform:uppercase;letter-spacing:.4px;margin-top:20px">Pontos fortes</div><ul style="margin:6px 0;padding-left:20px;font-size:14px">${liI(ded([...T[a].forcas,...T[b].forcas,...T[c].forcas]).slice(0,7))}</ul>`+
  `<div style="font-size:12px;color:#0F52A0;font-weight:800;text-transform:uppercase;letter-spacing:.4px;margin-top:14px">Pontos de atenção</div><ul style="margin:6px 0;padding-left:20px;font-size:14px">${liI(ded([...T[a].melhorar,...T[b].melhorar,...T[c].melhorar]).slice(0,7))}</ul>`+
  `<div style="background:#13151b;color:#eef0f4;border-radius:14px;padding:20px;margin-top:20px;line-height:1.55">`+
   `<div style="font-size:15px;font-weight:900;color:#8fb8e8">Para a liderança — como conduzir, cobrar e dar feedback</div>`+
   `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;margin:10px 0"><tr>`+
    `<td style="width:50%;vertical-align:top;padding-right:10px"><div style="font-size:11px;color:#ffb15e;font-weight:800;text-transform:uppercase">Onde rende mais</div><ul style="margin:4px 0;padding-left:18px;font-size:13.5px">${liI(ded([...T[a].rende,...T[b].rende]).slice(0,5))}</ul></td>`+
    `<td style="width:50%;vertical-align:top"><div style="font-size:11px;color:#ffb15e;font-weight:800;text-transform:uppercase">O que desgasta</div><ul style="margin:4px 0;padding-left:18px;font-size:13.5px">${liI(ded([...T[a].desgasta,...T[b].desgasta]).slice(0,5))}</ul></td>`+
   `</tr></table>`+
   `<p style="margin:9px 0;font-size:14px"><b>Como cobrar:</b> ${GESTAO[a].cobrar}</p>`+
   `<p style="margin:9px 0;font-size:14px"><b>Como dar feedback:</b> ${GESTAO[a].feedback}</p>`+
   `<p style="margin:9px 0;font-size:14px"><b>Como exigir:</b> ${GESTAO[a].exigir}</p>`+
   `<p style="margin:9px 0;font-size:14px"><b>O que trava a conversa:</b> ${T[a].convTrava}</p>`+
   `<p style="margin:9px 0;font-size:14px"><b>Setores onde o perfil tende a render bem:</b> ${SETOR[a]}. Com o reforço do <b>${b} · ${T[b].perfil}</b>, soma também em ${SETOR[b]}.</p>`+
   `<p style="margin:9px 0;font-size:14px"><b>Como os secundários agem no principal:</b> o eixo é o <b>${a} · ${T[a].perfil}</b>; o <b>${b} · ${T[b].perfil}</b> ${SECUND[b]} e o <b>${c} · ${T[c].perfil}</b> ${SECUND[c]}. São eles que dão a cor do eixo.</p>`+
   `<p style="margin:9px 0;font-size:14px"><b>Movimento de desenvolvimento:</b> ${T[a].mov}</p>`+
  `</div>`+
  foot;
}
