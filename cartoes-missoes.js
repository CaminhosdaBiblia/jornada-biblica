const missionStories = {
    'exodo-2-3': [
        ['Um cesto entre os juncos','A mãe de Moisés colocou o menino num cesto à beira do Nilo.','Êxodo 2:3','moises-cesto'],
        ['A descoberta','A filha do faraó viu o cesto e mandou buscá-lo. Ao abrir, encontrou o menino chorando.','Êxodo 2:5–6','moises-descoberta'],
        ['De volta à mãe','A irmã do menino chamou a própria mãe, que recebeu o filho para amamentá-lo.','Êxodo 2:7–9','moises-reencontro']
    ],
    arca: [
        ['A construção da arca','Deus orientou Noé a construir uma arca de madeira.','Gênesis 6:14','arca'],
        ['As águas subiram','As águas do dilúvio cresceram e levantaram a arca acima da terra.','Gênesis 7:17','diluvio'],
        ['O sinal da aliança','Deus colocou o arco nas nuvens como sinal da aliança com a terra.','Gênesis 9:13','arco']
    ]
};

function missionCardArt(mission) {
    const path=mission.art || 'capas/'+mission.cover;
    const position=mission.art ? .5 : [0,1/3,2/3,1,1/3][mission.step-1];
    return ['Arte da missão',path+'.webp','#fff3cf',false,position];
}

function missionCardReference(mission) {
    return mission.key==='exodo-2-3' ? 'Êxodo 2:1–10' : refLabel(mission.ref);
}

function missionInviteQuestion(mission) {
    if(mission.key==='exodo-2-3')return 'Quem encontrou o cesto?';
    // Prompts that quote the verse or describe a mechanic stay inside the mission.
    if(['Descubra na passagem','Quem sou eu?'].includes(mission.mode))return mission.prompt;
    return 'Você consegue resolver o desafio desta passagem?';
}

function missionInviteUrl(mission) {
    const isLocal=['localhost','127.0.0.1','[::1]'].includes(location.hostname);
    const base=location.protocol==='file:' || isLocal
        ? document.querySelector('link[rel="canonical"]').href
        : new URL('./',location.href);
    return new URL('#convite/'+mission.key,base).href;
}

function inviteMessage(card,link) {
    return 'Jornada Bíblica · '+card.title+'\n'+card.text+'\nAceite o convite e jogue: '+link;
}

function showMissionInvite(mission) {
    openCardEditor({
        heading:'Convite para jogar',
        cards:[{kind:'invite',title:mission.name,text:missionInviteQuestion(mission),ref:missionCardReference(mission)}],
        background:missionCardArt(mission),link:missionInviteUrl(mission)
    });
}

function showMissionAchievement(mission) {
    openCardEditor({
        heading:'Compartilhar conquista',
        cards:[{kind:'achievement',title:mission.name,ref:missionCardReference(mission)}],
        background:missionCardArt(mission),
        progress:{done:mainCampaign.filter(m=>progress.completed.includes(m.key)).length,total:mainCampaign.length}
    });
}

function showBookAchievement(book) {
    openCardEditor({
        heading:'Conquista por livro',
        cards:[{kind:'book',title:book.label+' concluído',text:book.primary.length+' de '+book.primary.length+' missões'}],
        background:['Capa do livro','capas/'+book.key+'.webp','#fff3cf',false]
    });
}

function showMissionVerse(mission) {
    const refs=mission.key==='exodo-2-3'
        ? Array.from({length:10},(_,i)=>['exodo','Êxodo',2,i+1])
        : [mission.ref,...(mission.extra || [])];
    const cards=refs.map(ref=>({kind:'verse',ref:refLabel(ref),text:verseContent(ref[0],ref[2],ref[3])}));
    openCardEditor({
        heading:'Compartilhar trecho da missão',cards,background:missionCardArt(mission),
        choices:cards.length>1 ? {title:'Versículo da passagem',items:cards.map((card,i)=>({
            value:String(i),label:card.ref,detail:card.text
        }))} : null
    });
}

function showMissionStory(mission,index=0) {
    const cards=missionStories[mission.key].map(([title,text,ref,art],i)=>({
        kind:'scene',story:mission.name,title,text,ref,scene:i+1,
        background:['Arte da cena',art+'.webp','#fff3cf',false]
    }));
    openCardEditor({
        heading:'História em 3 cartões',cards,background:cards[0].background,
        choices:{title:'Cena da história',index,items:cards.map((card,i)=>({
            value:String(i),label:card.scene+'/3 · '+card.title,detail:card.ref
        }))}
    });
}

function appendMissionResultCards(controls,mission,earned) {
    if(earned) controls.append(button('Compartilhar conquista',()=>showMissionAchievement(mission),'btn secondary'));
    controls.append(button('Compartilhar trecho',()=>showMissionVerse(mission),'btn secondary'));
    if(missionStories[mission.key]) {
        controls.append(button('História em 3 cartões',()=>showMissionStory(mission),'btn secondary'));
    }
}

function cardText(ctx,text,x,y,width,maxHeight,size,style='',lineHeight=1.12) {
    let lines;
    do {
        ctx.font=style+' '+size+'px Georgia';
        lines=wrapVerse(ctx,text,width);
        if(lines.length*size*lineHeight<=maxHeight || size<=18)break;
        size-=2;
    } while(true);
    lines.forEach((line,i)=>ctx.fillText(line,x,y+(i-(lines.length-1)/2)*size*lineHeight,width));
}

function cardPlate(ctx,label,x,y,width,height) {
    const metal=ctx.createLinearGradient(x,y,x,y+height);
    metal.addColorStop(0,'#fff0ad');
    metal.addColorStop(.5,'#ba7a27');
    metal.addColorStop(1,'#f8d77a');
    ctx.beginPath();
    ctx.roundRect(x,y,width,height,Math.min(25,height/2));
    ctx.fillStyle='#0b2a1e';
    ctx.fill();
    ctx.lineWidth=5;
    ctx.strokeStyle=metal;
    ctx.stroke();
    ctx.fillStyle='#fff1cd';
    cardText(ctx,label,x+width/2,y+height/2,width-32,height-12,37,'bold');
}

function paintGoldSeal(ctx,x,y,radius) {
    ctx.fillStyle='#0e4833';
    ctx.strokeStyle='#e0ad55';
    ctx.lineWidth=4;
    for(const side of [-1,1]) {
        ctx.beginPath();
        ctx.moveTo(x,y+radius*.33);
        ctx.lineTo(x+side*radius*.53,y+radius*1.47);
        ctx.lineTo(x+side*radius*.8,y+radius*1.12);
        ctx.lineTo(x+side*radius*1.13,y+radius*1.17);
        ctx.lineTo(x+side*radius*.68,y+radius*.16);
        ctx.closePath();
        ctx.fill();ctx.stroke();
    }
    const metal=ctx.createLinearGradient(x-radius,y-radius,x+radius,y+radius);
    metal.addColorStop(0,'#fff7bf');
    metal.addColorStop(.22,'#d58416');
    metal.addColorStop(.49,'#f6c454');
    metal.addColorStop(.72,'#9d5815');
    metal.addColorStop(1,'#ffdd7c');
    ctx.beginPath();
    for(let i=0;i<72;i++) {
        const angle=i*Math.PI/36;
        const edge=radius*(1+.035*Math.cos(angle*18));
        ctx.lineTo(x+edge*Math.cos(angle),y+edge*Math.sin(angle));
    }
    ctx.closePath();
    ctx.fillStyle=metal;ctx.fill();
    ctx.strokeStyle='#fff1a1';ctx.stroke();
    ctx.beginPath();
    ctx.arc(x,y,radius*.81,0,Math.PI*2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x-radius*.42,y);
    ctx.lineTo(x-radius*.12,y+radius*.28);
    ctx.lineTo(x+radius*.43,y-radius*.33);
    ctx.lineJoin='round';
    ctx.lineCap='round';
    ctx.lineWidth=radius*.14;
    ctx.stroke();
}

function paintJourneyCard(ctx,card,image,position,width,height,campaign) {
    const scene=card.kind==='scene',invite=card.kind==='invite';
    const middle=width/2;
    const background=ctx.createLinearGradient(0,0,width,height);
    background.addColorStop(0,scene?'#fff1ce':'#163b2c');
    background.addColorStop(.52,scene?'#e5bb77':'#061f17');
    background.addColorStop(1,scene?'#f9e5b8':'#0c2a20');
    ctx.fillStyle=background;
    ctx.fillRect(0,0,width,height);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(22,22,width-44,height-44,38);
    ctx.clip();
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    if(scene) {
        drawCardArt(ctx,image,44,height*.31,width-88,height*.35,position);
        ctx.strokeStyle='#9d6325';
        ctx.lineWidth=3;
        ctx.strokeRect(44,height*.31,width-88,height*.35);
        cardPlate(ctx,'A HISTÓRIA EM 3 CARTÕES',85,height*.048,width-170,72);
        ctx.fillStyle='#153022';
        cardText(ctx,card.title,middle,height*.218,880,height*.14,81,'bold');
        cardText(ctx,card.text,middle,height*.761,870,height*.15,56);
        cardPlate(ctx,card.scene+'/3',84,height*.866,132,72);
        cardPlate(ctx,card.ref,width-449,height*.866,365,72);
    } else {
        drawCardArt(ctx,image,20,20,width-40,height*(invite ? .93 : .72),position);
        const shade=ctx.createLinearGradient(0,0,0,height);
        shade.addColorStop(0,'#0a1b1777');
        shade.addColorStop(.31,'#0c241800');
        shade.addColorStop(invite ? .53 : .46,'#071c15a3');
        shade.addColorStop(invite ? .86 : .70,'#071f17');
        shade.addColorStop(1,'#071f17');
        ctx.fillStyle=shade;
        ctx.fillRect(0,0,width,height);
        if(invite) {
            cardPlate(ctx,'DESAFIO BÍBLICO',85,height*.055,width-170,86);
            ctx.fillStyle='#fff2ce';
            cardText(ctx,card.title,middle,height*.598,880,height*.18,106,'bold');
            cardText(ctx,card.text,middle,height*.765,850,height*.12,59,'italic');
            cardPlate(ctx,'Jornada Bíblica · '+card.ref,85,height*.885,width-170,72);
        } else {
            paintGoldSeal(ctx,middle,height*.22,Math.min(170,height*.117));
            cardPlate(ctx,card.kind==='book'?'COLEÇÃO DA JORNADA':card.kind==='duo'?'JORNADA EM DUPLA':'MISSÃO CONCLUÍDA',85,height*.425,width-170,78);
            ctx.fillStyle='#fff2ce';
            cardText(ctx,card.title,middle,height*.607,890,height*.16,91,'bold');
            cardPlate(ctx,card.ref || card.text,185,height*.705,width-370,74);
            if(campaign) {
                ctx.fillStyle='#fff2ce';
                cardText(ctx,campaign.done+' de '+campaign.total+' missões',middle,height*.826,850,60,49);
                ctx.strokeStyle='#eac275';
                ctx.lineWidth=3;
                ctx.strokeRect(184,height*.865,width-368,14);
                ctx.fillStyle='#eac275';
                ctx.fillRect(184,height*.865,(width-368)*campaign.done/campaign.total,14);
            }
            ctx.fillStyle='#fff2ce';
            cardText(ctx,'Jornada Bíblica',middle,height*.941,850,55,44,'bold');
        }
    }
    ctx.restore();
    const gold=ctx.createLinearGradient(0,0,width,height);
    gold.addColorStop(0,'#fff1b3');
    gold.addColorStop(.5,'#ad712e');
    gold.addColorStop(1,'#f9dc95');
    ctx.strokeStyle=gold;
    ctx.lineWidth=9;
    ctx.beginPath();
    ctx.roundRect(23,23,width-46,height-46,38);
    ctx.stroke();
}
