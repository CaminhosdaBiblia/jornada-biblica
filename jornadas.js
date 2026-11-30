const interactiveMissionKey='exodo-2-3';
const mosesConnections=[
    ['exodo-2-3','Moisés no Nilo','A filha do faraó encontra Moisés. Anos depois, ele recebe um chamado para voltar ao Egito.','moises-cesto'],
    ['exodo-3-5','O chamado de Moisés','Na sarça ardente, Deus chama Moisés para tirar o povo do Egito.','capas/exodo'],
    ['travessia','A saída do Egito','O povo atravessa o mar em terra seca e continua a jornada.','travessia']
];
const reflectionKey='jornada-biblica-reflexoes-v1';
const reflectionPrompt=mission=>mission.key===interactiveMissionKey
    ? 'Quem me ajudou quando eu precisei?'
    : 'O que esta passagem me ensinou hoje?';

function journeyHeading(section,subtitle) {
    section.classList.add('journey-feature');
    if(subtitle)section.querySelector('h1').after(node('p',subtitle,'journey-subtitle'));
}

function journeyLink(label,route,css='btn secondary') {
    const link=node('a',label,css+' journey-link');
    link.href='#'+route;
    return link;
}

function missionBibleLink(mission,label='Ler passagem') {
    const [book,,chapter,verse]=mission.ref;
    return journeyLink(label,'biblia/'+[book,chapter,verse].join('/'));
}

function journeyIllustration(path,label) {
    const image=art(path);
    image.className='journey-art';
    image.alt=label;
    return image;
}

function playInteractiveMission(mission,practice,duo) {
    const section=panel(mission.name);
    journeyHeading(section,'Escolha o que fazer');
    const visual=journeyIllustration('jornada-nilo','Miriã diante do Nilo, observando o cesto entre os juncos');
    const body=node('div','','journey-story-body');
    const stages=[
        {
            text:'Você está à margem do Nilo. Um cesto está escondido entre os juncos.',
            art:'jornada-nilo',alt:'Miriã observa o cesto à margem do Nilo',
            choices:[
                ['Observar de longe','Da margem, você pode acompanhar o que acontece sem chamar atenção.'],
                ['Aproximar-se do cesto','Entre os juncos, você percebe que o cesto foi preparado para proteger o menino.']
            ]
        },{
            text:'A filha do faraó chega ao rio. Ao abrir o cesto, encontra o menino chorando.',
            art:'moises-descoberta',alt:'A filha do faraó encontra o menino no cesto',
            choices:[
                ['Observar a reação','Ela reconhece que o menino é hebreu e sente compaixão.'],
                ['Acompanhar a irmã do menino','A irmã de Moisés se aproxima e oferece ajuda para encontrar uma mulher que possa amamentá-lo.']
            ]
        },{
            text:'A irmã do menino vai chamar uma mulher para cuidar dele.',
            art:'moises-reencontro',alt:'Moisés volta aos braços da mãe',
            choices:[
                ['Acompanhar o reencontro','A irmã chama a própria mãe. Ela recebe o menino para amamentá-lo.'],
                ['Notar o papel da irmã','A irmã fez a ligação entre a filha do faraó e a mãe de Moisés.']
            ]
        }
    ];
    const step=node('p','','journey-reference');
    step.setAttribute('aria-live','polite');
    section.append(visual,body,step);
    let index=0;
    function draw(detail) {
        const scene=stages[index];
        visual.src='./assets/'+scene.art+'.webp';
        visual.alt=scene.alt;
        step.textContent='Cena '+(index+1)+' de '+stages.length+' · Êxodo 2:1–10';
        const caption=node('p',detail || scene.text,'journey-parchment');
        caption.tabIndex=-1;
        const actions=node('div','','controls');
        if(detail) {
            actions.append(button(index<stages.length-1 ? 'Próxima cena' : 'Veja como aconteceu',()=>{
                if(index===stages.length-1)victory(mission,section,practice,duo);
                else {index++;draw();}
            }));
        } else {
            for(const [label,result] of scene.choices)actions.append(button(label,()=>draw(result),'btn journey-choice'));
        }
        body.replaceChildren(caption,actions);
        if(index || detail)caption.focus({preventScroll:true});
    }
    draw();
}

function connectionsMap() {
    const section=panel('Mapa das conexões');
    journeyHeading(section,'A trajetória de Moisés');
    const map=node('ol','','journey-connection-map');
    const detail=node('section','','journey-parchment journey-map-detail');
    const pins=[];
    mosesConnections.forEach(([key,,,image],index)=>{
        const mission=missions.find(item=>item.key===key);
        if(!mission)return;
        const pin=button('',()=>select(index),'journey-map-pin');
        pin.append(journeyIllustration(image,''),node('strong',mission.name));
        const item=node('li');
        item.append(pin);
        map.append(item);
        pins[index]=pin;
    });
    function select(index) {
        const [key,title,description]=mosesConnections[index];
        const mission=missions.find(item=>item.key===key);
        pins.forEach((pin,i)=>pin.setAttribute('aria-pressed',String(i===index)));
        const controls=node('div','','controls inline');
        controls.append(missionBibleLink(mission,'Ler '+refLabel(mission.ref,false)),
            journeyLink('Jogar missão',(prerequisite(mission)?'desafio/':'missao/')+key));
        detail.replaceChildren(node('h2',title),node('p',description),controls);
    }
    section.append(map,detail,journeyLink('Versículos conectados','conexoes'));
    select(0);
}

function reflectionView(mission) {
    const section=panel('Diário da jornada');
    journeyHeading(section,'Minha reflexão');
    const visual=journeyIllustration(mission.key===interactiveMissionKey?'jornada-caminho':mission.art || 'capas/'+mission.cover,'');
    const form=node('form','','journey-parchment journey-reflection');
    const prompt=node('label',reflectionPrompt(mission));
    prompt.htmlFor='journey-reflection';
    const field=node('textarea');
    field.id=prompt.htmlFor;
    field.required=true;
    field.maxLength=3000;
    field.rows=4;
    field.value=loadJournal(reflectionKey,{})[mission.key]?.text || '';
    const submit=node('button','Salvar reflexão','btn');
    submit.type='submit';
    const status=node('p','','journey-form-status');
    status.setAttribute('role','status');
    form.addEventListener('submit',event=>{
        event.preventDefault();
        const text=field.value.trim();
        if(!text) {status.textContent='Escreva uma reflexão para salvar.';field.focus();return;}
        const saved=loadJournal(reflectionKey,{});
        saved[mission.key]={text,date:new Date().toISOString()};
        status.textContent=storeJournal(reflectionKey,saved)?'Reflexão salva.':'Não foi possível salvar no aparelho.';
    });
    form.append(prompt,field,submit,node('small','Privado · salvo neste aparelho'),status);
    const actions=node('div','','controls inline');
    actions.append(missionBibleLink(mission),journeyLink('Voltar ao diário','diario'));
    section.append(visual,form,actions);
}

function appendReflections(section) {
    section.classList.add('journey-feature');
    const box=node('section','','journey-parchment journey-reflections');
    box.append(node('h2','Minhas reflexões'));
    const saved=Object.entries(loadJournal(reflectionKey,{}))
        .filter(([,item])=>typeof item?.text==='string')
        .sort(([,a],[,b])=>String(b.date).localeCompare(String(a.date)));
    for(const [key,item] of saved) {
        const mission=missions.find(m=>m.key===key);
        if(!mission)continue;
        const row=node('article');
        row.append(node('h3',mission.name),node('p',item.text,'reflection-excerpt'));
        const controls=node('div','','controls inline');
        controls.append(journeyLink('Abrir reflexão','reflexao/'+key),missionBibleLink(mission));
        row.append(controls);
        box.append(row);
    }
    if(box.childElementCount===1)box.append(node('p','Ao terminar uma missão, toque em Escrever reflexão.'));
    section.append(box);
}

const collectionTitles={
    'exodo-2-3':['O cesto','A descoberta','O reencontro'],
    arca:['A arca','O dilúvio','A aliança']
};
const collectionVerseStarts={
    'exodo-2-3':[['exodo',2,3],['exodo',2,5],['exodo',2,7]],
    arca:[['genesis',6,14],['genesis',7,17],['genesis',9,13]]
};
function showcaseView() {
    const section=panel('Mostruário da jornada');
    journeyHeading(section);
    for(const [key,scenes] of Object.entries(missionStories)) {
        const mission=missions.find(m=>m.key===key);
        const unlocked=progress.completed.includes(key);
        const group=node('section','','journey-collection');
        group.style.setProperty('--collection-cover','url(./assets/'+mission.art+'.webp)');
        group.append(node('h2',mission.region),node('p',mission.name));
        const cards=node('div','','journey-collection-cards');
        scenes.forEach(([,,,image],i)=>{
            const card=journeyLink(collectionTitles[key][i],'colecao/'+key+'/'+(i+1),'journey-collection-card');
            if(unlocked)card.prepend(journeyIllustration(image,''));
            else {
                card.removeAttribute('href');
                card.setAttribute('aria-disabled','true');
                card.prepend(node('span','◇','journey-collection-locked'));
            }
            cards.append(card);
        });
        group.append(cards,node('p',unlocked?'3 de 3 cenas':'0 de 3 cenas'));
        group.append(unlocked
            ? button('Compartilhar coleção',()=>showMissionStory(mission))
            : journeyLink('Ver missão','missao/'+key));
        section.append(group);
    }
    section.append(journeyLink('Voltar ao álbum','conquistas'));
}

function collectionSceneView(mission,index) {
    const story=missionStories[mission.key];
    if(!story || !progress.completed.includes(mission.key) || !story[index]) {showcaseView();return;}
    const [title,text,ref,image]=story[index];
    const section=panel(title);
    journeyHeading(section,mission.name+' · '+(index+1)+' de '+story.length);
    const details=node('div','','journey-parchment journey-map-detail');
    const [book,chapter,verse]=collectionVerseStarts[mission.key][index];
    details.append(node('p',text),journeyLink(ref,'biblia/'+[book,chapter,verse].join('/')));
    const arrows=node('div','','controls inline');
    if(index>0)arrows.append(journeyLink('← Cena anterior','colecao/'+mission.key+'/'+index));
    if(index+1<story.length)arrows.append(journeyLink('Próxima cena →','colecao/'+mission.key+'/'+(index+2)));
    const actions=node('div','','controls inline');
    actions.append(button('Compartilhar cena',()=>showMissionStory(mission,index)),
        journeyLink('Voltar ao mostruário','mostruario'));
    section.append(journeyIllustration(image,''),details,arrows,actions);
}
