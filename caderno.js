const colors = {amarelo:'Amarelo',rosa:'Rosa',lilas:'Lilás',laranja:'Laranja',verde:'Verde'};
function loadJournal(key,fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function storeJournal(key,value) {
    try {localStorage.setItem(key,JSON.stringify(value));return true;} catch {return false;}
}
const notebookKey='jornada-biblica-caderno-v1';
const reviewKey='jornada-biblica-revisao-v1';
const notebook=loadJournal(notebookKey,{});
const review=new Set(loadJournal(reviewKey,[]));
function recordReview(mission,wrong) {
    if (wrong) review.add(mission.key);
    else review.delete(mission.key);
    storeJournal(reviewKey,[...review]);
}
function verseTools(book,chapter,number,text,row) {
    const id=[book.key,chapter,number].join('/');
    const ref=book.label+' '+chapter+':'+number;
    if(row.nextElementSibling?.classList.contains('verse-tools')) {row.nextElementSibling.remove();return;}
    root.querySelector('.verse-tools')?.remove();
    const box=node('div','','verse-tools');
    const actions=node('div','','verse-tool-actions');
    const palette=node('div','','verse-palette');
    const status=node('p');
    status.setAttribute('role','status');
    const noteField=node('textarea');
    noteField.setAttribute('aria-label','Minha anotação');
    noteField.maxLength=4000;noteField.rows=3;
    const editor=node('div','','verse-note');editor.hidden=true;
    let record={...notebook[id]};
    function save(message) {
        if (record.color || record.note || record.favorite) notebook[id]=record;
        else delete notebook[id];
        row.dataset.mark=record.color||'';
        status.textContent=storeJournal(notebookKey,notebook)?message:'O navegador não conseguiu salvar.';
        favorite.setAttribute('aria-pressed',String(!!record.favorite));
        for(const swatch of palette.querySelectorAll('[data-mark]')) swatch.setAttribute('aria-pressed',String(swatch.dataset.mark===record.color));
    }
    palette.hidden=true;
    const highlight=button('Destacar',()=>{palette.hidden=!palette.hidden;highlight.setAttribute('aria-expanded',String(!palette.hidden));},'small');
    highlight.setAttribute('aria-expanded','false');
    const favorite=button('Favorito',()=>{record.favorite=!record.favorite;save(record.favorite?'Favorito salvo.':'Favorito removido.');},'small');
    actions.append(highlight,button('Anotar',()=>{
        editor.hidden=!editor.hidden;
        if(!editor.hidden)noteField.focus();
    },'small'),favorite,button('Copiar',async()=>{
        try{await navigator.clipboard.writeText(text+' — '+ref);status.textContent='Versículo copiado.';}
        catch{status.textContent='A cópia automática está indisponível neste navegador.';}
    },'small'),button('Compartilhar',async()=>{
        const payload={title:ref,text:text+' — '+ref};
        try{
            if(navigator.share)await navigator.share(payload);
            else {await navigator.clipboard.writeText(payload.text);status.textContent='Texto copiado para compartilhar.';}
        }catch(error){if(error.name!=='AbortError')status.textContent='Compartilhamento indisponível neste navegador.';}
    },'small'));
    for(const [key,label] of Object.entries(colors)){
        const swatch=button(label,()=>{record.color=key;save('Destaque salvo.');},'small');
        swatch.dataset.mark=key;swatch.setAttribute('aria-pressed',String(record.color===key));palette.append(swatch);
    }
    palette.append(button('Remover cor',()=>{delete record.color;save('Cor removida.');},'small'));
    favorite.setAttribute('aria-pressed',String(!!record.favorite));
    noteField.value=record.note||'';
    editor.append(noteField,button('Guardar anotação',()=>{record.note=noteField.value.trim();save(record.note?'Anotação salva.':'Anotação removida.');},'small'));
    box.append(actions,palette,editor,status);row.after(box);
}
function notebookView() {
    const section=panel('Meu caderno');
    const toolbar=node('div','','controls inline');
    const bookFilter=node('select');bookFilter.setAttribute('aria-label','Filtrar por livro');
    bookFilter.add(new Option('Todos os livros',''));
    for(const book of bibleBooks)bookFilter.add(new Option(book.label,book.key));
    const colorFilter=node('select');colorFilter.setAttribute('aria-label','Filtrar por cor');
    colorFilter.add(new Option('Todas as cores',''));
    for(const [key,label] of Object.entries(colors))colorFilter.add(new Option(label,key));
    toolbar.append(bookFilter,colorFilter);
    const tabs=node('div','','controls inline');
    let mode='color';
    for(const [key,label] of [['color','Destaques'],['note','Anotações'],['favorite','Favoritos']]){
        const item=button(label,()=>{mode=key;draw();},'btn secondary');
        item.dataset.mode=key;tabs.append(item);
    }
    const list=node('div','','journal-list');
    function draw(){
        list.replaceChildren();
        for(const tab of tabs.children)tab.setAttribute('aria-pressed',String(tab.dataset.mode===mode));
        for(const book of bibleBooks){
            if(bookFilter.value&&bookFilter.value!==book.key)continue;
            for(const [id,record] of Object.entries(notebook)){
                const [key,c,v]=id.split('/');
                if(key!==book.key||!record[mode]||(colorFilter.value&&colorFilter.value!==record.color))continue;
                const verse=bibleText[key][Number(c)-1]?.find(([n])=>n===Number(v))?.[1];
                if(!verse)continue;
                const card=button('',()=>{location.hash=bibleHref(key,c,v);},'parchment journal-card');
                card.dataset.mark=record.color||'';
                card.append(node('strong',book.label+' '+c+':'+v),node('span',mode==='note'?record.note:verse));
                list.append(card);
            }
        }
        if(!list.children.length)list.append(node('p','Nenhum item neste filtro. Abra um versículo para guardar algo.'));
    }
    for(const filter of [bookFilter,colorFilter])filter.addEventListener('change',draw);
    section.append(tabs,toolbar,list);draw();
}
function reviewView() {
    const section=panel('Revisar missões');
    const entries=missions.filter((m,i)=>review.has(m.key)&&unlocked(i));
    if(!entries.length)section.append(node('p','As missões em que você errar aparecerão aqui.','parchment'));
    for(const mission of entries){
        const card=node('article','','review-card');
        const info=node('div','','parchment');
        info.append(node('h2',mission.name),node('p',refLabel(mission.ref)));
        const actions=node('div','','controls inline');
        actions.append(button('Tentar novamente',()=>{location.hash='praticar/'+mission.key;}),
            button('Ler passagem',()=>{location.hash=bibleHref(mission.ref[0],mission.ref[2],mission.ref[3]);},'btn secondary'));
        card.append(missionHero(mission),info,actions);section.append(card);
    }
}
