/* StoneStar Expansion Pack — migração aditiva, compatível com saves antigos. */
(() => {
'use strict';
const rivalsSeed = [
 ['Pixel Harbor','Nina Costa',8,18000],['CopperFox Studio','Rafael Mota',13,32000],
 ['Blue Comet Games','Lia Nunes',18,60000],['Moonbyte','Caio Reis',24,95000],
 ['Redwood Interactive','Maya Torres',30,160000],['Lotus Mind','Akira Sato',38,260000],
 ['NimbusPlay','Vera Prado',48,420000],['Iron Lantern','Bruno Vale',55,650000],
 ['Aurora Byte','Sofia Luz',62,900000],['Titan Pixel','Dante Rocha',68,1400000],
 ['Quantum Acorn','Íris Melo',74,2200000],['Eclipse Works','Theo Martins',82,3500000],
 ['Vertex Nova','Helena Cruz',90,6000000],['Northstar Games','Alice Freire',95,8500000],
 ['Obsidian Lab','Ícaro Mendes',98,12000000]
];
const personalities=['Criativo','Metódico','Colaborativo','Competitivo','Tranquilo','Visionário'];
OFF.push('Torre StoneStar','Centro de Pesquisa','Campus Tecnológico','Complexo Global','Distrito Corporativo','Império StoneStar');
CAP.push(8,10,12,16,20,28);UP.push(50000,120000,300000,750000,1800000,5000000);
const $x=id=>document.getElementById(id);
const money=n=>'$ '+Math.floor(n||0).toLocaleString('pt-BR');
function migrate(){
 S.exp=S.exp||{};const e=S.exp;
 if(!Array.isArray(e.rivals))e.rivals=rivalsSeed.map(([name,ceo,power,cash])=>({name,ceo,power,cash,owned:false,relation:0}));
 if(!Array.isArray(e.staff))e.staff=[];
 if(!Array.isArray(e.focus))e.focus=[1,1,1,1,1,1];
 if(!Array.isArray(S.tech))S.tech=[0,0,0,0];
 while(S.tech.length<6)S.tech.push(0);
 e.floor=Math.max(1,e.floor||1);e.efficiency=e.efficiency||0;e.solar=e.solar||0;e.servers=e.servers||0;
 e.debt=e.debt||0;e.billAcc=e.billAcc||0;e.revenue=e.revenue||0;e.expenses=e.expenses||0;
 e.lastOffline=e.lastOffline||Date.now();e.owned=e.owned||0;e.offlineClaimed=false;
 e.challenge=e.challenge||{day:S.day||1,kind:'release',target:(S.released||0)+1,reward:500,done:false};
}
function addCard(parent,title,html){
 const d=document.createElement('section');d.className='card expansion-card';
 const h=document.createElement('h2');h.textContent=title;d.append(h);
 const body=document.createElement('div');body.innerHTML=html;d.append(body);parent.append(d);return body;
}
function action(parent,label,fn,disabled=false){
 const b=document.createElement('button');b.textContent=label;b.disabled=disabled;b.addEventListener('click',fn);parent.append(b);return b;
}
function pay(cost){if(S.money<cost){toast('Caixa insuficiente: '+money(cost));return false}S.money-=cost;return true;}
function assignStaff(){
 const e=S.exp;
 while(e.staff.length<Math.max(0,(S.employees||0)-1)){
  const i=e.staff.length;
  e.staff.push({name:['Bia','Leo','Marina','Pedro','Júlia','Ravi','Luna','Enzo','Camila','Noah','Sofia','Miguel'][i%12],personality:personalities[i%personalities.length],fatigue:0,salary:60,raise:false});
 }
}
function challengeLabel(){const c=S.exp.challenge;return c.kind==='players'?'Alcance '+Math.ceil(c.target).toLocaleString('pt-BR')+' jogadores':'Publique '+c.target+' jogo(s)';}
function render(){
 if(!S.started||!$x('teamV'))return;const e=S.exp;assignStaff();const host=$x('empire');if(!host)return;host.innerHTML='';
 const floors=Math.max(1,Math.min(12,(S.office||0)+1));
 const b=addCard(host,'🏢 Complexo StoneStar','<p><b>'+OFF[Math.min(S.office,OFF.length-1)]+'</b> · Capacidade: '+CAP[Math.min(S.office,CAP.length-1)]+' funcionários</p><div id="floor-select" class="row"></div><p>Andar ativo: <b>'+e.floor+'</b> · Bônus passivo: '+(e.floor*2)+'% de produtividade.</p><div id="office-up" class="row"></div>');
 for(let i=1;i<=floors;i++)action(b.querySelector('#floor-select'),'Andar '+i,()=>{e.floor=i;update()});
 if(S.office<OFF.length-1){const cost=UP[Math.min(S.office,UP.length-1)];action(b.querySelector('#office-up'),'Construir '+OFF[S.office+1]+' · '+money(cost),()=>{if(pay(cost)){S.office++;e.floor=S.office+1;log('Nova instalação inaugurada: '+OFF[S.office]+'.');update()}},S.money<cost)}
 else b.querySelector('#office-up').textContent='Complexo global concluído.';
 const kw=Math.max(.2,(S.gpus*.38+e.servers*2.4+S.office*1.5)*(1-e.efficiency*.07-e.solar*.11)),daily=Math.round(kw*22);
 const energy=addCard(host,'⚡ Energia e infraestrutura','<p>Consumo: <b>'+kw.toFixed(1)+' kW</b> · Custo estimado: <b>'+money(daily)+'/dia</b></p><p>Eficiência '+e.efficiency+'/5 · Solar '+e.solar+'/5 · Servidores '+e.servers+'</p><p>Conta acumulada: '+money(e.billAcc)+' · Dívida: '+money(e.debt)+'</p><div id="energy-actions" class="row"></div>');
 action(energy.querySelector('#energy-actions'),'Eficiência '+money(2500*(e.efficiency+1)),()=>{let c=2500*(e.efficiency+1);if(e.efficiency<5&&pay(c)){e.efficiency++;log('Infraestrutura energética otimizada.');update()}},e.efficiency>=5);
 action(energy.querySelector('#energy-actions'),'Painéis solares '+money(6500*(e.solar+1)),()=>{let c=6500*(e.solar+1);if(e.solar<5&&pay(c)){e.solar++;log('Energia solar ampliada.');update()}},e.solar>=5);
 action(energy.querySelector('#energy-actions'),'Servidor próprio '+money(14000*(e.servers+1)),()=>{let c=14000*(e.servers+1);if(pay(c)){e.servers++;log('Servidor próprio StoneStar instalado.');update()}});
 const market=addCard(host,'🌐 Mercado e aquisições empresariais','<p>Estúdios no mercado: '+e.rivals.length+' · Empresas adquiridas: '+e.owned+'</p><div id="rivals"></div>');
 e.rivals.forEach(r=>{
  const row=document.createElement('div');row.className='card';row.innerHTML='<b>'+r.name+'</b> · '+r.ceo+'<p>Força '+r.power+' · Valor estimado '+money(r.cash)+' · '+(r.owned?'Integrada ao grupo':r.name==='NimbusPlay'?'Rival principal — Vera Prado':'Concorrente independente')+'</p>';
  if(!r.owned){const price=Math.round(r.cash*(1+Math.max(0,r.power-S.power)*.012));action(row,'Negociar aquisição · '+money(price),()=>{
   if(S.power<r.power*.55)return toast('A reputação da StoneStar ainda é insuficiente.');
   if(r.name==='NimbusPlay'&&S.power<75)return toast('Vera Prado só aceita negociar com uma potência global.');
   if(!pay(price))return;r.owned=true;e.owned++;S.users+=Math.round(r.power*350);S.rep+=Math.ceil(r.power/5);S.power=Math.min(100,S.power+Math.ceil(r.power/10));e.debt+=Math.round(price*.08);
   log('Aquisição: '+r.name+' incorporada. Catálogo e talentos integrados; dívida assumida: '+money(price*.08)+'.');update();modal('Aquisição concluída',r.name+' agora integra o grupo StoneStar.');
  },S.money<price)}
  market.querySelector('#rivals').append(row);
 });
 const bank=addCard(host,'🏦 Banco e decisões financeiras','<p>Empréstimo em aberto: <b>'+money(e.debt)+'</b></p><div id="bank-actions" class="row"></div>');
 action(bank.querySelector('#bank-actions'),'Solicitar $ 10.000',()=>{if(e.debt)return toast('Quite o empréstimo atual primeiro.');S.money+=10000;e.debt=11500;log('Empréstimo de $ 10.000 contratado. Total a devolver: $ 11.500.');update()},!!e.debt);
 action(bank.querySelector('#bank-actions'),'Quitar dívida',()=>{if(e.debt&&pay(e.debt)){log('Dívida bancária quitada.');e.debt=0;update()}},!e.debt||S.money<e.debt);
 const ch=e.challenge,dailyCard=addCard(host,'🎯 Desafio diário','<p>'+challengeLabel()+'</p><p>Recompensa: '+money(ch.reward)+' · '+(ch.done?'Concluído':'Pendente')+'</p><div id="challenge-actions" class="row"></div>');
 action(dailyCard.querySelector('#challenge-actions'),'Conferir objetivo',()=>{const done=ch.kind==='players'?S.users>=ch.target:S.released>=ch.target;if(ch.done)return toast('Desafio já concluído.');if(!done)return toast('Objetivo ainda não alcançado.');ch.done=true;S.money+=ch.reward;log('Desafio diário concluído. Recompensa: '+money(ch.reward)+'.');update()});
 const staff=addCard(host,'🧑‍💻 Equipe, personalidade e bem-estar','<div id="staff-list"></div>');
 e.staff.forEach(p=>{const row=document.createElement('div');row.className='card';row.innerHTML='<b>'+p.name+'</b> · '+p.personality+'<p>Fadiga: '+p.fatigue+'/100 · Salário: '+money(p.salary)+'/dia</p>';
  action(row,p.raise?'Aumento concedido':'Conceder aumento (+$ 25/dia)',()=>{if(!p.raise){p.raise=true;p.salary+=25;log(p.name+' recebeu aumento salarial.');update()}},p.raise);
  action(row,'Descanso remunerado · $ 250',()=>{if(pay(250)){p.fatigue=Math.max(0,p.fatigue-45);log(p.name+' recebeu descanso remunerado.');update()}});
  staff.querySelector('#staff-list').append(row);
 });
 addCard(host,'📊 Relatório mensal','<p>Receita do período: '+money(e.revenue)+' · Despesas: '+money(e.expenses)+'</p><p>Energia acumulada: '+money(e.billAcc)+' · Lucro operacional/dia estimado: '+money(S.users*PR[S.price][2]-SAL()-daily)+'</p><small>Fechamento a cada 30 dias de jogo.</small>');
}
function dailyExpansion(){
 const e=S.exp, fallbackKw=Math.max(.2,(S.gpus*.38+e.servers*2.4+S.office*1.5)*(1-e.efficiency*.07-e.solar*.11));
 const kw=Number.isFinite(e.rustKw)?e.rustKw:fallbackKw;
 const bill=Number.isFinite(e.rustDailyBill)?Math.round(e.rustDailyBill):Math.round(kw*22),sales=S.users*PR[S.price][2],salary=SAL(),debtFee=e.debt?Math.ceil(e.debt*.002):0;
 e.billAcc+=bill;e.revenue+=sales;e.expenses+=bill+salary+debtFee;S.money=Math.max(0,S.money-bill-debtFee);
 e.staff.forEach(p=>{p.fatigue=Math.min(100,p.fatigue+2+(S.projects.length?2:0))});
 if(e.staff.some(p=>p.fatigue>=90)&&Math.random()<.18){S.energy=Math.max(0,S.energy-12);log('Burnout: a equipe reduziu o ritmo para se recuperar.')}
 if(e.debt)e.debt=Math.max(0,e.debt-Math.min(e.debt,Math.max(0,Math.floor((sales-salary-bill)*.1))));
 if(S.day%30===0){log('Fechamento mensal: receita '+money(e.revenue)+', despesas '+money(e.expenses)+', energia '+money(e.billAcc)+'.');modal('📊 Fechamento mensal','Receita: '+money(e.revenue)+' · Despesas: '+money(e.expenses)+' · Energia: '+money(e.billAcc));e.revenue=0;e.expenses=0;e.billAcc=0}
 if(e.challenge.day!==S.day){const kind=Math.random()<.5?'players':'release';e.challenge={day:S.day,kind,target:kind==='players'?Math.max(1000,Math.ceil(S.users*1.15)):S.released+1,reward:500+S.day*20,done:false}}
 e.lastOffline=Date.now();
 if(window.StoneStarHybrid?.simulateDay){
  window.StoneStarHybrid.simulateDay({gpus:S.gpus,servers:e.servers,office:S.office,efficiency:e.efficiency,solar:e.solar,pricePerKw:22,fatigue:e.staff.map(p=>p.fatigue),targetFps:window.StoneStarPlatform?.quality?.fps||30})
   .then(result=>{if(result){e.rustKw=result.kw;e.rustDailyBill=result.dailyBill;e.rustAverageFatigue=result.averageFatigue;}});
 }
}
function buildProjectControls(){
 const form=$x('projV')?.querySelector('.card');if(!form)return;
 let wrap=$x('project-expansion-controls');
 if(!wrap){wrap=document.createElement('div');wrap.id='project-expansion-controls';wrap.className='card';wrap.innerHTML='<b>Categoria de produção</b><select id="project-tier"><option value="0">Indie</option><option value="1">Médio</option><option value="2">AA / Superprodução</option><option value="3">Blockbuster Global</option></select><p><small>Foco técnico (níveis de 1 a 5).</small></p><div id="project-focus" class="row"></div>';form.append(wrap)}
 const host=wrap.querySelector('#project-focus');host.innerHTML='';
 ['Gráficos','Jogabilidade','História','Som','Otimização','Criatividade'].forEach((name,i)=>action(host,'Foco '+name+': '+S.exp.focus[i],()=>{S.exp.focus[i]=S.exp.focus[i]%5+1;buildProjectControls()}));
}
function addStyle(){
 if($x('stonestar-expansion-style'))return;
 const s=document.createElement('style');s.id='stonestar-expansion-style';
 s.textContent='body{max-width:none;width:100%;background:radial-gradient(circle at 50% -15%,#334d67,#111923 60%) fixed;color:#f2f6fb}#stats{border-color:#5c8da5;background:#101c28}.card{border-color:#496579;background:linear-gradient(145deg,#203344,#142330);box-shadow:3px 3px 0 #080e14}#office{border-color:#62cbe5;image-rendering:pixelated}#tabs{border-right-color:#62cbe5}#tabs>.on{background:#56c5df;color:#071923}button{background:linear-gradient(#31566e,#1c3548);border-bottom-color:#09141d}button.gold{background:linear-gradient(#ffe19a,#dca83e);color:#251b09}#empire{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:8px}.expansion-card{border-color:#56a6bd}.expansion-card .card{margin:6px 0}@media(min-width:900px){#game{max-width:1600px;margin:auto}}@media(max-width:600px){body{padding-left:70px;padding-right:6px}#stats .top{flex-wrap:wrap}#stats .top b{font-size:12px}#office{max-height:48vh}#town{min-height:260px}}';
 document.head.append(s);
}
function hook(){
 migrate();addStyle();buildProjectControls();
 const firstUpdate=update;update=function(){migrate();firstUpdate();render();const st=$x('stats');if(st&&S.started){const kw=Math.max(.2,(S.gpus*.38+S.exp.servers*2.4+S.office*1.5)*(1-S.exp.efficiency*.07-S.exp.solar*.11));st.insertAdjacentHTML('beforeend','<small>⚡ '+kw.toFixed(1)+' kW · Conta/dia '+money(kw*22)+'</small>')}};
 const oldNext=$x('next').onclick;$x('next').onclick=function(){if(oldNext)oldNext();dailyExpansion();update()};
 const oldStart=$x('start').onclick;$x('start').onclick=function(){if(oldStart)oldStart();const p=S.projects[S.projects.length-1];if(p){p.tier=+$x('project-tier').value;p.focus=[...S.exp.focus]}};
 const oldRelease=release;release=function(i){const p=S.projects[i];if(p){p.q=(p.q||60)+(p.focus||S.exp.focus).reduce((a,b)=>a+b,0)*.12+(p.tier||0)*.65}oldRelease(i)};
 const prevShow=show;show=function(){
 migrate();
 const elapsed=Math.floor((Date.now()-(S.exp.lastOffline||Date.now()))/86400000);
 if(S.started&&elapsed>0){const days=Math.min(3,elapsed);for(let i=0;i<days;i++){S.day++;dailyExpansion()}log('Progresso offline recuperado: '+days+' dia(s).');}
 prevShow();
};
 document.querySelectorAll('[data-t]').forEach(b=>{const old=b.onclick;b.onclick=function(){if(old)old();if(b.dataset.t==='projV')buildProjectControls()}});
 if(S.started)update();
 const elapsed=Math.floor((Date.now()-(S.exp.lastOffline||Date.now()))/86400000);
 if(S.started&&elapsed>0){const days=Math.min(3,elapsed);for(let i=0;i<days;i++){S.day++;dailyExpansion()}log('Progresso offline recuperado: '+days+' dia(s).');update()}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hook,{once:true});else hook();
})();