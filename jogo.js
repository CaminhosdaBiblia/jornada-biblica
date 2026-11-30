const root = document.getElementById('game');
const reading = document.getElementById('reading');
const saveKey = 'caminhos-biblia-jornada-v1';
let progress = {completed:[],drafts:{}};
try {
    const saved = JSON.parse(localStorage.getItem(saveKey));
    if (Array.isArray(saved?.completed)) {
        progress.completed = missions.filter(m => saved.completed.includes(m.key)).map(m => m.key);
    }
    if (saved?.drafts && typeof saved.drafts === 'object') progress.drafts = saved.drafts;
} catch {}

function persist() {
    try { localStorage.setItem(saveKey, JSON.stringify(progress)); } catch {}
}
function node(tag, text, css) {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (css) el.className = css;
    return el;
}
function button(label, callback, css = 'btn') {
    const control = node('button',label,css);
    control.type = 'button';
    control.addEventListener('click',callback);
    return control;
}
function shortcut(label, path, action) {
    const control = button('',action,'compact-shortcut');
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('aria-hidden','true');
    const stroke = document.createElementNS(svg.namespaceURI,'path');
    stroke.setAttribute('d',path);
    svg.append(stroke);
    control.append(svg,node('span',label));
    return control;
}
const shortcutIcons = {
    read:'M12 5v15M12 5C8 2 4 3 2 4v14c3-1 7-1 10 2 3-3 7-3 10-2V4c-2-1-6-2-10 1Z',
    pray:'M4 20l4-6 2-9c.4-2 2-2 2 0v8M20 20l-4-6-2-9c-.4-2-2-2-2 0v8m0 0-3 6-4 3m7-9 3 6 4 3',
    chain:'M10 13l4-4m-6 7-1 1a3 3 0 0 1-4-4l5-5a3 3 0 0 1 4 0m4 0 1-1a3 3 0 0 1 4 4l-5 5a3 3 0 0 1-4 0',
    note:'M13 4H4v16h16v-9m-10 4 1-4L19 3l3 3-8 8-4 1Z',
    map:'m2 7 6-3 8 3 6-3v14l-6 3-8-3-6 3V7Zm6-3v14m8-11v14'
};
function art(key) {
    const image = node('img');
    image.src = './assets/' + key + '.webp';
    image.alt = '';
    return image;
}
function showImage(key) {
    const frame = node('div','', 'hero');
    frame.append(art(key));
    return frame;
}
function scrollingList(label) {
    const list = node('div','','scrolling-list');
    list.tabIndex = 0;
    list.setAttribute('role','region');
    list.setAttribute('aria-label',label);
    return list;
}
function panel(title) {
    const section = node('section','', 'panel');
    section.append(node('h1',title));
    root.append(section);
    return section;
}
function refLabel(ref, withVerse = true) {
    return ref[1] + ' ' + ref[2] + (withVerse ? ':' + ref[3] : '');
}
function showReading(mission) {
    const content = document.getElementById('reading-content');
    content.replaceChildren(node('h2','Leitura bíblica'));
    for (const ref of [mission.ref, ...(mission.extra || [])]) {
        const text = bibleText[ref[0]][ref[2]-1].find(([n])=>n===ref[3])[1];
        const chapterLink = node('a','Abrir '+refLabel(ref,false)+' completo');
        chapterLink.href = bibleHref(ref[0],ref[2],ref[3]);
        content.append(node('strong',refLabel(ref)),node('blockquote',text),chapterLink);
    }
    if (!reading.open) reading.showModal();
}
function prerequisite(mission) {
    if (progress.completed.includes(mission.key)) return null;
    const book = campaignBooks.get(mission.campaignBook);
    const earlier = mission.bonus ? book.primary : mainCampaign.slice(0,mainCampaign.indexOf(mission));
    return earlier.find(item=>!progress.completed.includes(item.key)) || null;
}
function unlocked(index) {
    return !!missions[index] && !prerequisite(missions[index]);
}
function nextMission() {
    return mainCampaign.find(mission=>!progress.completed.includes(mission.key));
}
const regions = [...campaignBooks.keys()];
function selectedRegion() {
    try {
        const saved=localStorage.getItem('caminhos-livro-campanha');
        if (campaignBooks.has(saved)) return saved;
    } catch {}
    return nextMission()?.campaignBook || regions[0];
}
function regionMissions(region) { return campaignBooks.get(region).primary; }
function nextInRegion(region) {
    return regionMissions(region).find(m=>!progress.completed.includes(m.key)&&!prerequisite(m));
}
function lockMessage(mission, required) {
    return 'Conclua “'+required.name+'” ('+campaignBooks.get(required.campaignBook).label+
        ') para liberar “'+mission.name+'”.';
}
function mapView(regionKey) {
    const section=panel('Mapa da jornada');
    const picker=node('div','','campaign-picker');
    const label=node('label','Livro da campanha');
    label.htmlFor='campaign-book';
    const options = bookChoices().map(option => {
        const book = campaignBooks.get(option.value);
        const completed = book.primary.filter(mission => progress.completed.includes(mission.key)).length;
        return {...option, detail: completed + '/5 missões concluídas'};
    });
    const select = pickerButton('Livro da campanha', options, {
        value: campaignBooks.has(regionKey) ? regionKey : selectedRegion(), search:'Buscar livro', books:true
    });
    select.id = 'campaign-book';
    const booksNav=node('div','','campaign-book-nav');
    const previous=button('← Livro anterior',()=>move(-1),'btn secondary');
    const next=button('Próximo livro →',()=>move(1),'btn secondary');
    booksNav.append(previous,next);
    const summary=node('h2','','campaign-book-title');
    const feedback=node('div','','campaign-feedback');
    const status=node('div');
    status.setAttribute('role','status');
    const content=node('div');
    picker.append(label,select,booksNav);
    section.append(picker,summary,feedback,content);

    function move(delta) {
        const key=regions[regions.indexOf(select.value)+delta];
        if (!key) return;
        select.value=key;
        chooseBook();
        if (document.activeElement.disabled) select.focus({preventScroll:true});
    }
    function showLock(mission, required) {
        status.textContent=lockMessage(mission,required);
        feedback.replaceChildren(status,button('Convidar para jogar',()=>showMissionInvite(mission),'btn secondary'));
        feedback.scrollIntoView({block:'nearest'});
    }
    function draw() {
        const region=select.value;
        const book=campaignBooks.get(region);
        const index=regions.indexOf(region);
        previous.disabled=index===0;
        next.disabled=index===regions.length-1;
        const complete=book.primary.filter(m=>progress.completed.includes(m.key)).length;
        summary.textContent=book.label+' · '+complete+'/'+book.primary.length+' concluídas';
        feedback.replaceChildren();

        const map=node('ol','','map region-map');
        map.setAttribute('aria-label','Missões de '+book.label);
        // Os pontos marcam o centro de cada ícone ao longo da trilha.
        const positions=[[15,11],[85,30.5],[15,50],[85,69.5],[15,89]];
        const backdrop=node('li','','campaign-map-backdrop');
        backdrop.setAttribute('aria-hidden','true');
        backdrop.append(bookCover(region));
        const ns='http://www.w3.org/2000/svg';
        const svg=document.createElementNS(ns,'svg');
        const path=document.createElementNS(ns,'path');
        svg.classList.add('track');
        svg.setAttribute('viewBox','0 0 100 100');
        svg.setAttribute('preserveAspectRatio','none');
        path.setAttribute('d',positions.map(([x,y],i)=>{
            if (i===0) return 'M'+x+' '+y;
            const [fromX,fromY]=positions[i-1];
            const middle=(fromY+y)/2;
            return ' C'+fromX+' '+middle+' '+x+' '+middle+' '+x+' '+y;
        }).join(''));
        svg.append(path);
        backdrop.append(svg);
        map.append(backdrop);

        for (const [i,mission] of book.primary.entries()) {
            const done=progress.completed.includes(mission.key);
            const required=prerequisite(mission);
            const item=node('li','','campaign-stop');
            item.style.top=positions[i][1]+'%';
            const pin=button('',()=>{
                if (required) showLock(mission,required);
                else location.hash='missao/'+mission.key;
            },'campaign-mission');
            pin.dataset.state=done?'done':required?'locked':'open';
            if (!done && !required) pin.setAttribute('aria-current','step');
            const dot=node('span',done?'✓':required?'🔒':'▶','node-dot');
            dot.setAttribute('aria-hidden','true');
            const info=node('span','','campaign-mission-info');
            info.append(node('strong',mission.name),node('small',done?'Concluída':required?'Bloqueada':'Disponível · Próxima missão'));
            pin.append(dot,info);
            item.append(pin);
            map.append(item);
        }
        const announcements=book.bonus.length ? 'Desafios extras ('+book.bonus.length+')' : '';
        content.replaceChildren(map);
        if (announcements) {
            const extras=node('details','','bonus-missions parchment');
            extras.append(node('summary',announcements));
            for (const mission of book.bonus) {
                const required=prerequisite(mission);
                extras.append(button(mission.name+(required?' · Bloqueada':progress.completed.includes(mission.key)?' · Concluída':' · Disponível'),()=>{
                    if (required) showLock(mission,required);
                    else location.hash='missao/'+mission.key;
                }));
            }
            content.append(extras);
        }
    }
    function chooseBook() {
        try { localStorage.setItem('caminhos-livro-campanha',select.value); } catch {}
        history.replaceState(null,'','#jornada/'+select.value);
        draw();
    }
    select.addEventListener('change',chooseBook);
    draw();
    return showLock;
}
function launch(mission) {
    const section = panel(mission.name);
    section.prepend(node('p',mission.region + ' · ' + mission.mode,'mode'));
    section.append(missionHero(mission),node('p',mission.intro,'parchment'));
    const controls = node('div','', 'controls');
    controls.append(button(progress.drafts[mission.key] ? 'Continuar missão' : 'Começar missão',()=>{location.hash = 'jogar/' + mission.key;}),
        button('Ler ' + refLabel(mission.ref,false),()=>showReading(mission),'btn secondary'));
    controls.append(button('Convidar para jogar',()=>showMissionInvite(mission),'btn secondary'),
        button('Jogar em dupla',()=>startDuo(mission),'btn secondary'));
    if (gamePreferences.narration && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) {
        controls.append(button('Ouvir introdução',()=>{
            const utterance = new SpeechSynthesisUtterance(mission.intro);
            utterance.lang = 'pt-BR';
            speechSynthesis.cancel();speechSynthesis.speak(utterance);
        },'btn secondary'));
    }
    section.append(controls);
}
function invitationView(mission) {
    const section=panel(mission.name);
    section.prepend(node('p','Convite para jogar','mode'));
    const image=missionCardArt(mission);
    const hero=node('div','','hero');
    const illustration=node('img');
    illustration.alt='';
    illustration.src='./assets/'+image[1];
    illustration.style.objectPosition=(image[4] ?? .5)*100+'% center';
    hero.append(illustration);
    section.append(hero,node('p',missionInviteQuestion(mission),'parchment'));
    const controls=node('div','','controls');
    const locked=Boolean(prerequisite(mission));
    controls.append(button('Aceitar convite e jogar',()=>{
        location.hash=(locked?'desafio/':'jogar/')+mission.key;
    }),button('Instalar aplicativo',()=>{
        installJourneyApp(status);
    },'btn secondary'));
    if(locked) section.append(node('p','Você pode jogar este desafio agora. O avanço da campanha segue a ordem das missões.','notice'));
    const status=node('p','','feedback');
    status.setAttribute('role','status');
    section.append(controls,status);
}
function victory(mission, section, practice, duo) {
    let expeditionFinished=false;
    if (practice==='expedition') {
        const state=currentExpedition();
        expeditionFinished=[0,2].includes(state.step)&&state.route[state.step===0?3:4]===mission.key&&completeExpedition(state);
    } else if (practice!=='invite' && practice!=='duo') recordReview(mission,false);
    if (!practice) {
        if (!progress.completed.includes(mission.key)) {
            progress.completed.push(mission.key);
            logActivity('missions',mission.key);
        }
        delete progress.drafts[mission.key];persist();
    }
    const duoSaved=duo && finishDuo(mission,duo);
    updateHud();
    section.replaceChildren(node('h1',practice==='expedition'?(expeditionFinished?'Etapa concluída':'Expedição atualizada'):(practice==='invite'||practice==='duo')?'Desafio concluído':practice?'Revisão concluída':'Missão concluída'),missionHero(mission),node('p',mission.key===interactiveMissionKey && practice!=='expedition' && practice!==true
        ? 'A filha do faraó encontrou Moisés no cesto. A irmã dele ofereceu ajuda e chamou a própria mãe, que recebeu o menino para amamentá-lo.'
        : mission.explanation,'parchment'));
    const controls = node('div','', 'controls');
    const next = nextMission();
    if (practice==='expedition') controls.append(button('Voltar à expedição',()=>{location.hash='expedicao';}));
    else if (practice==='duo') {
        if(!duoSaved)section.append(node('p','O aparelho não conseguiu salvar a conclusão da dupla.','feedback'));
        controls.append(journeyLink('Ver dupla','dupla/'+mission.key+'/'+duo,'btn'));
    }
    else if (practice==='invite') controls.append(button('Voltar ao convite',()=>{location.hash='convite/'+mission.key;}));
    else if (practice) controls.append(button('Voltar à revisão',()=>{location.hash='revisao';}));
    else if (next) controls.append(button('Próxima missão',()=>{location.hash = 'missao/' + next.key;}));
    controls.append(button('Ler a passagem',()=>showReading(mission),'btn secondary'),
        button('Abrir Álbum da Jornada',()=>{location.hash = 'conquistas';},'btn secondary'));
    controls.append(journeyLink('Escrever reflexão','reflexao/'+mission.key));
    if(mission.key===interactiveMissionKey) {
        controls.append(journeyLink('Ler Êxodo 2:1–10','biblia/exodo/2/1'),journeyLink('Mapa das conexões','mapa-conexoes'));
    }
    appendMissionResultCards(controls,mission,progress.completed.includes(mission.key));
    section.append(controls);
    section.querySelector('h1').tabIndex = -1;
    section.querySelector('h1').focus();
}
function note(section, mission) {
    const text = node('p','', 'feedback');
    text.setAttribute('role','status');
    const help = node('div','', 'controls inline');
    help.append(button('Mostrar pista',()=>{text.textContent = mission.hint;},'btn secondary'),
        button('Consultar ' + refLabel(mission.ref,false),()=>showReading(mission),'btn secondary'));
    section.append(text,help);
    return text;
}
function placement(section, mission, practice, duo) {
    const board = node('div','', 'gameboard');
    const choices = node('div','', 'cards');
    const slots = node('div','', 'slots');
    const ids = new Map(mission.options);
    const placeNames = mission.spots?.map(([,name])=>name) || mission.solution.map((_,i)=>'Posição ' + (i+1));
    const saved = !practice && Array.isArray(progress.drafts[mission.key]) ? progress.drafts[mission.key] : [];
    const values = mission.solution.map((_,i)=>ids.has(saved[i]) && saved.indexOf(saved[i])===i ? saved[i] : null);
    let selected;
    for (const list of [choices,slots]) list.style.setProperty('--columns',String(placeNames.length));
    board.append(choices);
    if (mission.key === 'travessia') {
        const scene = node('div','', 'scene-board');
        scene.append(art(mission.art),slots);
        board.append(scene);
    } else board.append(slots);
    section.append(board);
    const confirm = button('Confirmar ' + (mission.spots ? 'escolhas' : 'ordem'),()=>{
        if (values.every((value,i)=>value===mission.solution[i])) victory(mission,section,practice,duo);
        else {if(practice!=='expedition'&&practice!=='invite'&&practice!=='duo')recordReview(mission,true);feedback.textContent = 'Ainda há elementos fora do lugar. Você pode mudar a ordem ou pedir uma pista.';}
    });
    const reset = button('Limpar posições',()=>{
        values.fill(null);selected=undefined;save();
        feedback.textContent = 'Posições limpas.';
    },'btn secondary');
    const actions = node('div','', 'controls inline');
    actions.append(confirm,reset);section.append(actions);
    const feedback = note(section,mission);
    function save() {
        if (practice) {render();return;}
        if (values.some(Boolean)) progress.drafts[mission.key] = [...values];
        else delete progress.drafts[mission.key];
        persist();render();
    }
    function assign(id,index) {
        if (!ids.has(id)) return;
        const former = values.indexOf(id);
        if (former >= 0 && former !== index) values[former] = values[index];
        values[index] = id;selected=undefined;
        save();slots.children[index].focus({preventScroll:true});
    }
    function choose(id) {
        if (!mission.spots && !values.includes(id) && values.includes(null)) {
            assign(id,values.indexOf(null));return;
        }
        selected = selected === id ? undefined : id;
        render();
        choices.querySelector('[data-id="' + id + '"]').focus({preventScroll:true});
    }
    function render() {
        choices.replaceChildren();slots.replaceChildren();
        for (const [id,label] of mission.options) {
            const card = button('',()=>choose(id),'card');
            card.draggable = true;card.dataset.id = id;
            card.dataset.selected = String(selected===id);
            card.setAttribute('aria-pressed',String(selected===id));
            if (!mission.spots && mission.key === 'arca') card.append(art(id));
            card.append(node('span',label));
            card.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',id);});
            choices.append(card);
        }
        placeNames.forEach((name,index)=>{
            const slot = button(name,()=>{
                if (selected) assign(selected,index);
                else if (values[index]) {values[index]=null;save();slots.children[index].focus({preventScroll:true});}
            },'slot');
            if (values[index]) slot.append(node('strong',ids.get(values[index])));
            slot.addEventListener('dragover',e=>e.preventDefault());
            slot.addEventListener('drop',e=>{e.preventDefault();assign(e.dataTransfer.getData('text/plain'),index);});
            slots.append(slot);
        });
        confirm.disabled = values.some(value=>!value);
    }
    render();
}
function quiz(section, mission, practice, duo) {
    if (mission.key === 'paulo') {
        const route = node('div','', 'route-map');
        for (const stop of ['Trôade','Samotrácia','Neápolis','?']) route.append(node('span',stop));
        section.append(route);
    }
    const answers = node('div','', 'controls');
    for (const [id,label] of mission.options) {
        answers.append(button(label,()=>{
            if (id===mission.solution) victory(mission,section,practice,duo);
            else {if(practice!=='expedition'&&practice!=='invite'&&practice!=='duo')recordReview(mission,true);feedback.textContent = 'Essa opção não corresponde à passagem. Tente novamente ou consulte o texto.';}
        }));
    }
    section.append(answers);
    const feedback = note(section,mission);
}
function play(mission, practice=false, duo) {
    if(mission.key===interactiveMissionKey && practice!==true && practice!=='expedition') {
        playInteractiveMission(mission,practice,duo);
        return;
    }
    const section = panel(mission.mode);
    section.prepend(node('p',mission.name,'mode'));
    if (!['arca','travessia','paulo'].includes(mission.key)) section.append(missionHero(mission));
    section.append(node('p',mission.prompt,'parchment'));
    if (Array.isArray(mission.solution)) placement(section,mission,practice,duo);
    else quiz(section,mission,practice,duo);
}
function home() {
    const section=panel('Jornada Bíblica');
    section.classList.add('compact-home');
    const hero=showImage('mapa');
    hero.classList.add('compact-hero');
    hero.append(section.firstElementChild);
    section.append(hero);
    const next=nextInRegion(selectedRegion()) || nextMission();
    const journeyCard=node('div','','home-journey-card');
    const summary=node('section','','home-progress');
    const meter=node('progress');
    const completed=mainCampaign.filter(m=>progress.completed.includes(m.key)).length;
    meter.value=completed;meter.max=mainCampaign.length;
    meter.setAttribute('aria-label','Progresso da jornada');
    summary.append(node('p',completed+' de '+mainCampaign.length+' missões'),meter);
    if (next) {
        const card=node('div','','campaign-tile home-next');
        const info=node('span');
        info.append(node('small','Próxima missão'),node('strong',next.name));
        card.append(missionImage(next),info);journeyCard.append(card);
    }
    const shortcuts=node('div','','compact-shortcuts');
    shortcuts.append(
        shortcut('Ler Bíblia',shortcutIcons.read,()=>{location.hash=bibleHref(readerState.book,readerState.chapter,readerState.verse);}),
        shortcut('Orações',shortcutIcons.pray,()=>{location.hash='oracoes';}),
        shortcut('Expedição',shortcutIcons.map,()=>{location.hash='expedicao';}),
        shortcut('Diário',shortcutIcons.note,()=>{location.hash='diario';})
    );
    journeyCard.append(summary,button(
        next ? (progress.completed.length?'Continuar jornada':'Começar jornada') : 'Ver jornada',
        ()=>{location.hash=next?'missao/'+next.key:'jornada';},'btn home-primary'));
    section.append(journeyCard,shortcuts);
}
function album() {
    const section = panel('Álbum da Jornada');
    const shortcuts=node('div','','controls inline album-shortcuts');
    shortcuts.append(journeyLink('Mostruário','mostruario','btn'),journeyLink('Revisar missões','revisao'),
        journeyLink('Minhas duplas','duplas'));
    section.append(shortcuts);
    const achievements=node('div','','controls');
    for(const book of campaignBooks.values()){
        if(!book.primary.every(m=>progress.completed.includes(m.key)))continue;
        achievements.append(button('Cartão · '+book.label+' concluído',()=>showBookAchievement(book),'btn secondary'));
    }
    section.classList.add('list-screen');
    const shelf=scrollingList('Ilustrações e cartões');
    shelf.append(achievements);
    const gallery = node('div','', 'album');
    for (const mission of missions) {
        if (!progress.completed.includes(mission.key)) continue;
        const card = node('article');card.append(missionImage(mission),node('h2',mission.name));
        const actions=node('div','','album-card-actions');
        appendMissionResultCards(actions,mission,true);
        card.append(actions);
        gallery.append(card);
    }
    shelf.append(gallery.childElementCount ? gallery : node('p','Conclua sua primeira missão para guardar a ilustração no álbum.','parchment'));
    section.append(shelf);
}
function updateHud() {
    document.getElementById('progress').textContent = '✦ ' + mainCampaign.filter(m=>progress.completed.includes(m.key)).length + '/' + mainCampaign.length + ' missões';
}
function render() {
    document.querySelector('.picker-dialog[open]')?.close();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    if (reading.open) reading.close();
    const cardDialog=document.getElementById('verse-card-dialog');
    if (cardDialog.open) cardDialog.close();
    root.replaceChildren();
    const [view,key,chapter,verse] = location.hash.slice(1).split('/');
    const i = missions.findIndex(mission=>mission.key===key);
    const navTarget = ['caderno','mapa-conexoes','conexoes'].includes(view) ? 'biblia'
        : ['revisao','praticar','mostruario','colecao','duplas'].includes(view) ? 'conquistas'
        : ['missao','jogar','convite','desafio','dupla','dupla-convite','dupla-jogar','dupla-receber'].includes(view) ? 'jornada'
        : ['diario','reflexao'].includes(view) ? 'inicio' : view || 'inicio';
    for (const link of document.querySelectorAll('nav a')) {
        if (link.hash === '#'+navTarget) link.setAttribute('aria-current','page');
        else link.removeAttribute('aria-current');
    }
    updateHud();
    if (view==='jornada') mapView(key);
    else if (view==='biblia') openBible(key,chapter,verse);
    else if (view==='conquistas') album();
    else if (view==='mapa-conexoes') connectionsMap();
    else if (view==='mostruario') showcaseView();
    else if (view==='colecao' && i>=0) collectionSceneView(missions[i],Number(chapter)-1);
    else if (view==='reflexao' && i>=0) reflectionView(missions[i]);
    else if (view==='duplas') duoList();
    else if (view==='dupla' && i>=0) duoView(missions[i],chapter);
    else if (view==='dupla-convite' && i>=0) duoInviteView(missions[i],chapter);
    else if (view==='dupla-receber' && i>=0) duoReceiveView(missions[i],chapter,verse);
    else if (view==='dupla-jogar' && i>=0) {
        if(duoById(chapter)?.mission===key)play(missions[i],'duo',chapter);
        else duoUnavailable();
    }
    else if (view==='caderno') notebookView();
    else if (view==='revisao') reviewView();
    else if (view==='ajustes') settingsView();
    else if (view==='diario') diaryView();
    else if (view==='oracoes') prayerView(key);
    else if (view==='conexoes') connectionsView(key,chapter,verse);
    else if (view==='expedicao') expeditionView();
    else if (view==='expedicao-leitura') expeditionReading();
    else if (view==='expedicao-jogar') {
        const state=currentExpedition();
        const mission=missions.find(m=>m.key===state.route[state.step===0?3:4]);
        if(mission&&[0,2].includes(state.step))play(mission,'expedition');
        else expeditionView();
    }
    else if (view==='convite' && i>=0) invitationView(missions[i]);
    else if (view==='convite') panel('Convite para missão indisponível');
    else if (view==='desafio' && i>=0) play(missions[i],'invite');
    else if (i>=0 && unlocked(i) && view==='missao') launch(missions[i]);
    else if (i>=0 && unlocked(i) && view==='jogar') play(missions[i]);
    else if (i>=0 && unlocked(i) && view==='praticar' && review.has(key)) play(missions[i],true);
    else if (i>=0 && ['missao','jogar'].includes(view)) {
        const mission=missions[i];
        mapView(mission.campaignBook)(mission,prerequisite(mission));
    }
    else home();
    root.scrollTop=0;
    root.focus({preventScroll:true});
}
// Keep the navigation inside the visible area when Android resizes or pans it.
const viewport = window.visualViewport;
function fitAppViewport() {
    const app = root.parentElement;
    if (viewport && Math.abs(viewport.scale - 1) < 0.01 && viewport.height > 0) {
        app.style.setProperty('--viewport-height', Math.floor(viewport.height) + 'px');
        app.style.setProperty('--viewport-top', viewport.offsetTop + 'px');
    } else {
        app.style.removeProperty('--viewport-height');
        app.style.removeProperty('--viewport-top');
    }
}
fitAppViewport();
viewport?.addEventListener('resize',fitAppViewport);
viewport?.addEventListener('scroll',fitAppViewport);
window.addEventListener('resize',fitAppViewport);
window.addEventListener('pageshow',fitAppViewport);

window.addEventListener('hashchange',render);
render();
startGameUpdates();
