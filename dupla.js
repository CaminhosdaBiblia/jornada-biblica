const duoStorageKey='jornada-biblica-duplas-v1';
const validDuoId=id=>/^[0-9a-f]{32}$/.test(id || '');
const duoPeer=role=>role==='anfitriao'?'convidado':'anfitriao';
function duoById(id) {
    return validDuoId(id) ? loadJournal(duoStorageKey,{})[id] : undefined;
}
function saveDuo(id,room) {
    return storeJournal(duoStorageKey,{...loadJournal(duoStorageKey,{}),[id]:room});
}
function startDuo(mission) {
    const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
    const room={mission:mission.key,role:'anfitriao',done:false,peerDone:false};
    if(saveDuo(id,room))location.hash='dupla/'+mission.key+'/'+id;
    else duoUnavailable('O aparelho não conseguiu salvar a dupla.');
}
function duoUrl(mission,route,id,role) {
    const url=new URL(missionInviteUrl(mission));
    url.hash=[route,mission.key,id,role].filter(Boolean).join('/');
    return url.href;
}
function duoUnavailable(message='Abra o link do convite para acessar esta dupla.') {
    const section=panel('Jornada em dupla');
    journeyHeading(section);
    section.append(node('p',message,'journey-parchment'),journeyLink('Minhas duplas','duplas'));
}
function duoList() {
    const section=panel('Minhas duplas');
    journeyHeading(section);
    for(const [id,room] of Object.entries(loadJournal(duoStorageKey,{})).reverse()) {
        const mission=missions.find(m=>m.key===room.mission);
        if(!mission || !validDuoId(id))continue;
        const item=node('article','','journey-parchment journey-map-detail');
        item.append(node('h2',mission.name),node('p',room.done && room.peerDone?'Concluímos juntos':'Em andamento'),
            journeyLink('Abrir dupla','dupla/'+mission.key+'/'+id));
        section.append(item);
    }
    if(section.childElementCount===1)section.append(node('p','Abra uma missão e toque em Jogar em dupla para criar um convite.','journey-parchment'));
    section.append(journeyLink('Ver missões','jornada'));
}
function duoInviteView(mission,id) {
    if(!validDuoId(id)) {duoUnavailable('O link deste convite está incompleto.');return;}
    const existing=duoById(id);
    if(existing?.mission===mission.key) {duoView(mission,id);return;}
    if(existing) {duoUnavailable('O convite pertence a outra missão.');return;}
    const section=panel('Jornada em dupla');
    journeyHeading(section,mission.name);
    const status=node('p','','feedback');
    status.setAttribute('role','status');
    section.append(journeyIllustration('jornada-caminho','Dois caminhos de pegadas sobre a areia'),
        node('p','Aceite o convite, jogue no seu ritmo e envie o link de conclusão à outra pessoa.','journey-parchment'),
        button('Aceitar convite',()=>{
            if(saveDuo(id,{mission:mission.key,role:'convidado',done:false,peerDone:false}))location.hash='dupla/'+mission.key+'/'+id;
            else status.textContent='O aparelho não conseguiu salvar a dupla.';
        }),status);
}
function duoReceiveView(mission,id,sender) {
    const room=duoById(id);
    if(room?.mission!==mission.key || sender!==duoPeer(room.role)) {
        duoUnavailable('Este link confirma a conclusão para o outro participante da dupla.');
        return;
    }
    if(!room.peerDone && !saveDuo(id,{...room,peerDone:true})) {
        duoUnavailable('O aparelho não conseguiu salvar a confirmação.');
        return;
    }
    history.replaceState(null,'','#dupla/'+mission.key+'/'+id);
    duoView(mission,id);
}
function duoShareLink(section,label,link,message) {
    const status=node('p','','feedback');
    status.setAttribute('role','status');
    const field=node('input','','card-link duo-manual-link');
    field.value=link;
    field.readOnly=true;
    field.hidden=true;
    field.setAttribute('aria-label',label);
    const copy=button(label,async()=>{
        try {
            await navigator.clipboard.writeText(link);
            status.textContent=message;
        } catch {
            field.hidden=false;
            field.focus();
            field.select();
            status.textContent='Copie o link selecionado para enviar.';
        }
    });
    section.append(copy,field,status);
}
function duoView(mission,id) {
    const room=duoById(id);
    if(room?.mission!==mission.key) {duoUnavailable();return;}
    const section=panel('Jornada em dupla');
    journeyHeading(section);
    section.append(journeyIllustration('jornada-caminho','Dois caminhos de pegadas sobre a areia'));
    const tile=node('div','','journey-parchment duo-mission');
    tile.append(missionImage(mission),node('h2',mission.name));
    const people=node('div','','duo-people');
    for(const [label,done] of [['Você',room.done],[room.role==='anfitriao'?'Convidado':'Anfitrião',room.peerDone]]) {
        const person=node('div','','journey-parchment duo-person');
        person.append(node('strong',label),node('span',done?'✓ Concluído':'Aguardando',done?'duo-done':''));
        people.append(person);
    }
    section.append(tile,people);
    const actions=node('div','','controls');
    if(!room.done)actions.append(journeyLink('Jogar missão','dupla-jogar/'+mission.key+'/'+id,'btn'));
    if(room.role==='anfitriao' && !room.peerDone)duoShareLink(actions,'Copiar convite',
        duoUrl(mission,'dupla-convite',id),'Convite copiado. Envie à outra pessoa.');
    if(room.done)duoShareLink(actions,'Copiar link de conclusão',
        duoUrl(mission,'dupla-receber',id,room.role),'Link copiado. Envie para atualizar o progresso da outra pessoa.');
    if(room.done && room.peerDone)actions.append(button('Compartilhar · Concluímos juntos',()=>openCardEditor({
        heading:'Concluímos juntos',
        cards:[{kind:'duo',title:'Concluímos juntos',ref:missionCardReference(mission)}],
        background:missionCardArt(mission)
    })));
    section.append(actions,journeyLink('Minhas duplas','duplas'));
}
function finishDuo(mission,id) {
    const room=duoById(id);
    return room?.mission===mission.key && (room.done || saveDuo(id,{...room,done:true}));
}
