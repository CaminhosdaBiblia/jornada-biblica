function dayId(date=new Date()) {
    return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
}
function monday(date=new Date()) {
    const start=new Date(date.getFullYear(),date.getMonth(),date.getDate(),12);
    start.setDate(start.getDate()-(start.getDay()+6)%7);
    return start;
}
const activityKey='jornada-biblica-atividade-v1';
let dailyActivity=loadJournal(activityKey,{});
function logActivity(type,id) {
    const day=dayId();
    const today=dailyActivity[day]||={readings:[],missions:[]};
    if(today[type].includes(id))return;
    today[type].push(id);
    const recent=Object.keys(dailyActivity).sort().slice(-370);
    dailyActivity=Object.fromEntries(recent.map(key=>[key,dailyActivity[key]]));
    storeJournal(activityKey,dailyActivity);
}
function diaryView() {
    const section=panel('Diário da jornada');
    const card=node('section','','parchment activity-paper');
    const start=monday();
    const week=node('div','','diary-week');
    let readings=0,finished=0;
    for(const [i,name] of ['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'].entries()){
        const date=new Date(start);date.setDate(start.getDate()+i);
        const entry=dailyActivity[dayId(date)];
        readings+=entry?.readings.length||0;finished+=entry?.missions.length||0;
        const mark=node('span',name);
        mark.append(node('strong',entry?'✓':'○'));
        mark.setAttribute('aria-label',name+(entry?' com atividade':' sem atividade registrada'));
        week.append(mark);
    }
    const next=nextMission();
    const target=next&&campaignBooks.get(next.campaignBook);
    card.append(node('h2','Minha semana'),week,node('p','Missões concluídas · '+finished),
        node('p','Capítulos abertos · '+readings),node('h2','Próximo marco'),
        node('p',target?'Concluir '+target.label+' · '+target.primary.filter(m=>progress.completed.includes(m.key)).length+'/5':'Toda a campanha principal concluída'));
    if(next)card.append(button('Continuar campanha',()=>{location.hash='missao/'+next.key;},'btn'));
    section.append(card);
    appendReflections(section);
}
const expeditions=[
    ['Do deserto à promessa','travessia',['exodo',14,22],'exodo-3-5','travessia'],
    ['Aliança e esperança','arca',['genesis',9,13],'genesis-1-3','arca'],
    ['Cuidado e coragem','joao',['salmos',23,1],'ester','pastor'],
    ['Uma nova direção','paulo',['atos',16,12],'paulo','ester']
];
const expeditionKey='jornada-biblica-expedicoes-v1';
function currentExpedition() {
    const start=monday();
    const week=dayId(start);
    const ordinal=Math.floor(Date.UTC(start.getFullYear(),start.getMonth(),start.getDate())/604800000);
    const route=expeditions[ordinal%expeditions.length];
    const saved=loadJournal(expeditionKey,{});
    return {week,route,step:saved.week===week?Math.max(0,Math.min(3,Number(saved.step)||0)):0};
}
function completeExpedition(state) {
    const live=currentExpedition();
    if(live.week!==state.week||live.step!==state.step)return false;
    return storeJournal(expeditionKey,{week:state.week,step:state.step+1});
}
function expeditionView() {
    const section=panel('Expedição da semana');
    const state=currentExpedition();
    const [title,artKey,[book,chapter,verse],first,last]=state.route;
    section.append(showImage(artKey));
    const card=node('section','','parchment activity-paper');
    const steps=node('ol','','expedition-steps');
    [missions.find(m=>m.key===first).name,'Ler '+bibleBooks.find(b=>b.key===book).label+' '+chapter+':'+verse,missions.find(m=>m.key===last).name].forEach((label,i)=>{
        steps.append(node('li',(state.step>i?'✓ ':state.step===i?'▶ ':'○ ')+label));
    });
    card.append(node('h2',title),node('p',state.step+' de 3 etapas'),steps);
    if(state.step<3)card.append(button(state.step?'Continuar expedição':'Começar expedição',()=>{
        location.hash=state.step===1?'expedicao-leitura':'expedicao-jogar';
    },'btn'));
    section.append(card);
}
function expeditionReading() {
    const state=currentExpedition();
    if(state.step!==1){expeditionView();return;}
    const [book,c,v]=state.route[2];
    const section=panel('Leitura da expedição');
    section.append(node('p',verseContent(book,c,v),'parchment'),
        button('Abrir capítulo',()=>{location.hash=bibleHref(book,c,v);},'btn secondary'),
        button('Concluir leitura',()=>{if(completeExpedition(state)){logActivity('readings',book+'/'+c);location.hash='expedicao';}}));
}
const connections=[
    ['O bom pastor',['salmos',23,1],['joao',10,11],'O salmo descreve o cuidado do Senhor. Jesus retoma a imagem do pastor e fala da entrega pelas ovelhas.'],
    ['Descanso',['salmos',46,10],['mateus',11,28],'As duas passagens convidam a encontrar descanso em Deus em meio à inquietação.'],
    ['Andar pela fé',['habacuque',2,4],['romanos',1,17],'Romanos retoma as palavras de Habacuque ao apresentar a justiça que se revela pela fé.'],
    ['Amar o próximo',['levitico',19,18],['marcos',12,31],'Jesus cita o mandamento de amar o próximo como a si mesmo.'],
    ['A esperança que permanece',['lamentacoes',3,22],['romanos',15,13],'A misericórdia no sofrimento e a oração pela esperança dão dois pontos de partida para a confiança.'],
    ['A luz da Palavra',['salmos',119,105],['joao',8,12],'As duas passagens usam a imagem da luz que orienta o caminho.']
];
function connectionsView(key,chapter,verse) {
    const section=panel('Versículos conectados');
    const ref=[key,Number(chapter),Number(verse)].join('/');
    const related=connections.filter(([,a,b])=>a.join('/')===ref||b.join('/')===ref);
    if(key&&!related.length)section.append(node('p','Veja os temas disponíveis na coleção.','parchment'));
    for(const [title,a,b,explanation] of related.length?related:connections){
        const card=node('article','','parchment activity-paper');
        card.append(node('h2',title));
        for(const [book,c,v] of [a,b]){
            const label=bibleBooks.find(item=>item.key===book).label+' '+c+':'+v;
            card.append(node('h3',label),node('p',verseContent(book,c,v)),
                button('Abrir '+label,()=>{location.hash=bibleHref(book,c,v);},'btn secondary'));
        }
        card.append(node('p',explanation));section.append(card);
    }
}
function prayerView(initialBook) {
    const section=panel('Orações por livro');
    const picker = pickerButton('Livro da oração', bookChoices().map(option => ({
        ...option, detail: prayerBooks[option.value].length + ' orações'
    })), {value:prayerBooks[initialBook]?initialBook:'genesis', search:'Buscar livro', books:true});
    section.classList.add('list-screen');
    const list=scrollingList('Orações do livro');
    const speech=window.speechSynthesis;
    const feedback=node('p','','feedback');feedback.setAttribute('role','status');
    let playback=0;
    function draw(){
        playback++;speech?.cancel();list.replaceChildren();list.scrollTop=0;feedback.textContent='';
        const key=picker.value;
        for(const [i,[title,paragraphs]] of prayerBooks[key].entries()){
            const card=node('article','','parchment activity-paper prayer-book-card');
            const cover=bookCover(key);cover.style.backgroundPositionX=((i+1)*100/3)+'%';
            card.append(cover,node('h2',title));
            for(const text of paragraphs)card.append(node('p',text));
            const tools=node('div','','controls inline');
            const play=button('Ouvir oração',()=>{
                if(!speech||typeof SpeechSynthesisUtterance==='undefined')return;
                const id=++playback;speech.cancel();
                const chunks=paragraphs.flatMap(line=>line.match(/.{1,170}(?:\s|$)|\S+/gu)||[]);
                feedback.textContent='Narrando '+title;
                function speak(index){
                    if(id!==playback||!section.isConnected)return;
                    if(index>=chunks.length){feedback.textContent='Oração concluída.';return;}
                    const utterance=new SpeechSynthesisUtterance(chunks[index].trim());
                    utterance.lang='pt-BR';utterance.rate=Number(readerState.rate)||1;
                    const voice=speech.getVoices().find(v=>/^pt[-_]BR$/i.test(v.lang));
                    if(voice)utterance.voice=voice;
                    utterance.onend=()=>speak(index+1);
                    utterance.onerror=()=>{if(id===playback&&section.isConnected)feedback.textContent='Não foi possível narrar esta oração.';};
                    speech.speak(utterance);
                }
                speak(0);
            });
            play.disabled=!gamePreferences.narration||!speech||typeof SpeechSynthesisUtterance==='undefined';
            tools.append(play,button('Parar',()=>{playback++;speech?.cancel();feedback.textContent='Narração interrompida.';},'btn secondary'),
                button('Compartilhar oração',()=>showVerseCard(paragraphs.join(' '),title,'Compartilhar oração'),'btn secondary'));
            card.append(tools);list.append(card);
        }
    }
    picker.addEventListener('change',()=>{history.replaceState(null,'','#oracoes/'+picker.value);draw();});
    section.append(picker,feedback);
    if(!gamePreferences.narration)section.append(node('p','A narração está desativada em Ajustes.'));
    section.append(list);
    draw();
}
