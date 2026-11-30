const readerKey = 'caminhos-biblia-leitor-v2';
let readerState = {book:'genesis',chapter:1,verse:1,rate:1};
try {
    const old = JSON.parse(localStorage.getItem(readerKey));
    if (old && typeof old === 'object') readerState = {...readerState,...old};
} catch {}
function saveReader() {
    try { localStorage.setItem(readerKey,JSON.stringify(readerState)); } catch {}
}
function bookCover(key) {
    const cover = node('span','', 'book-cover');
    cover.setAttribute('aria-hidden','true');
    cover.style.backgroundImage = 'url("./assets/capas/' + key + '.webp")';
    return cover;
}
function missionImage(mission) {
    if (mission.art) return art(mission.art);
    const cover=bookCover(mission.cover);
    if (mission.step) {
        cover.dataset.missionArt=mission.step;
        cover.style.backgroundPositionX=([0,100/3,200/3,100,100/3][mission.step-1])+'%';
        if (mission.step===5) cover.style.backgroundImage='linear-gradient(145deg,#3a1c5177,transparent 65%),'+cover.style.backgroundImage;
    }
    return cover;
}
function missionHero(mission) {
    const frame = node('div','', 'hero');
    frame.append(missionImage(mission));
    return frame;
}
const readerNormalize = value => value.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
function bibleHref(key, chapter, verse=1) {
    return '#biblia/'+key+'/'+chapter+'/'+verse;
}
function readerLibrary() {
    const section = panel('Bíblia da Jornada');
    section.classList.add('list-screen','bible-library');
    const toolbar = node('div','','compact-shortcuts');
    toolbar.append(
        shortcut('Ler',shortcutIcons.read,()=>{
            location.hash=bibleHref(readerState.book,readerState.chapter,readerState.verse);
        }),
        shortcut('Orações',shortcutIcons.pray,()=>{location.hash='oracoes';}),
        shortcut('Mapa das conexões',shortcutIcons.chain,()=>{location.hash='mapa-conexoes';}),
        shortcut('Caderno',shortcutIcons.note,()=>{location.hash='caderno';})
    );
    const search = node('input');
    search.type='search';search.placeholder='Buscar livro ou referência';
    search.setAttribute('aria-label','Buscar livro ou referência');
    section.append(toolbar,search);
    const filters = node('div','', 'controls inline library-filters');
    const shelf = scrollingList('Livros da Bíblia');
    const results = node('div','', 'book-gallery');
    const feedback = node('p','', 'feedback');
    feedback.setAttribute('role','status');
    let testament = '';
    for (const [value,label] of [['','Todos'],['old','Antigo'],['new','Novo']]) {
        const filter = button(label,()=>{
            testament=value;
            for(const item of filters.children) item.setAttribute('aria-pressed',String(item===filter));
            display();
        },'btn secondary');
        filter.setAttribute('aria-pressed',String(!value));
        filters.append(filter);
    }
    function display() {
        results.replaceChildren();
        shelf.scrollTop=0;
        const query = readerNormalize(search.value);
        const ref = /^(.+?)\s+(\d+)(?::(\d+))?$/.exec(query);
        for (const book of bibleBooks) {
            if(ref) {
                const chapter=Number(ref[2]),verse=Number(ref[3]||1);
                if (readerNormalize(book.label)!==ref[1] || !bibleText[book.key][chapter-1]?.some(([n])=>n===verse)) continue;
                results.append(button(book.label+' '+chapter+':'+verse,()=>{location.hash=bibleHref(book.key,chapter,verse);}));
                continue;
            }
            if ((testament && book.testament!==testament) || !readerNormalize(book.label).includes(query)) continue;
            const card = button('',()=>{location.hash='#biblia/'+book.key;},'book-tile');
            card.append(bookCover(book.key),node('strong',book.label));
            results.append(card);
        }
        feedback.textContent = results.childElementCount ? '' : 'Nenhum livro ou referência encontrado.';
    }
    search.addEventListener('input',display);
    shelf.append(feedback,results);
    section.append(filters,shelf);display();
}
function chapterList(book) {
    const section = panel(book.label);
    const frame=node('div','','hero');frame.append(bookCover(book.key));section.append(frame);
    section.append(node('h2','Capítulos'));
    const list=node('div','','chapter-grid');
    for (let chapter=1;chapter<=book.chapters;chapter++) {
        const item=button(String(chapter),()=>{location.hash=bibleHref(book.key,chapter);},'small');
        item.setAttribute('aria-label',book.label+' capítulo '+chapter);
        list.append(item);
    }
    section.append(list);
}
function chapterView(book,chapter,requestedVerse) {
    const verses = bibleText[book.key][chapter-1];
    if (!verses) {chapterList(book);return;}
    const section = panel(book.label+' '+chapter);
    logActivity('readings',book.key+'/'+chapter);
    section.classList.add('bible-reader');
    const bookMenu = node('div','','controls inline');
    const bookPicker = pickerButton('Escolher livro',bookChoices(),{
        value:book.key, search:'Buscar livro', books:true
    });
    bookPicker.addEventListener('change', () => {location.hash=bibleHref(bookPicker.value,1);});
    const chapterPicker = pickerButton('Escolher capítulo de '+book.label,
        Array.from({length:book.chapters},(_,index)=>({value:index+1,label:String(index+1)})),
        {value:chapter, search:'Buscar capítulo', grid:true});
    chapterPicker.addEventListener('change', () => {location.hash=bibleHref(book.key,chapterPicker.value);});
    bookMenu.append(bookPicker,chapterPicker);
    bookMenu.append(button('Orações de '+book.label,()=>{location.hash='oracoes/'+book.key;},'btn secondary'));
    section.append(bookMenu);
    const frame=node('div','','hero reader-cover');frame.append(bookCover(book.key));section.append(frame);
    const player=node('section','','reader-player');
    const commands=node('div','','controls inline');
    const rates = [.75,1,1.25,1.5];
    let testing = false;
    const speed = pickerButton('Velocidade da narração', rates.map((rate,index)=>({
        value:rate, label:rate.toLocaleString('pt-BR')+'×',
        detail:['Mais devagar','Normal','Mais rápido','Bem rápido'][index]
    })), {
        value:rates.includes(readerState.rate)?readerState.rate:1,
        test(rate) {
            if (rate === null) {
                if (testing) {testing = false;synthesis.cancel();}
                return;
            }
            stopAudio();
            testing = true;
            const sample = new SpeechSynthesisUtterance('Esta é a velocidade da narração.');
            sample.lang='pt-BR';sample.rate=rate;
            synthesis.speak(sample);
        }
    });
    const status=node('p','','feedback');
    status.setAttribute('role','status');
    const text=node('article','','reader-text');
    const available=new Map();
    for (const [number,value] of verses) {
        const row=button('',()=>{selectVerse(number);verseTools(book,chapter,number,value,row);},'reader-verse');
        row.dataset.mark=notebook[[book.key,chapter,number].join('/')]?.color||'';
        row.append(node('strong',String(number)),node('span',value));
        available.set(number,row);text.append(row);
    }
    let current=available.has(Number(requestedVerse))?Number(requestedVerse):verses[0][0];
    let speaking=false,paused=false,ticket=0;
    const synthesis=window.speechSynthesis;
    const play=button('Ouvir capítulo',()=>{
        if (paused) {synthesis.resume();paused=false;reflectPlayer();return;}
        if (speaking) {synthesis.pause();paused=true;reflectPlayer();return;}
        narrate(verses.findIndex(([n])=>n===current));
    });
    const stop=button('Parar',()=>stopAudio(),'btn secondary');
    speed.addEventListener('change',()=>{
        readerState.rate=Number(speed.value);saveReader();
        if (speaking) narrate(verses.findIndex(([n])=>n===current));
    });
    commands.append(play,stop,speed);
    player.append(commands,status);
    section.append(player,text);
    const navigation = node('div','','controls inline');
    const previous=button('← Capítulo anterior',()=>moveChapter(-1),'btn secondary');
    const next=button('Próximo capítulo →',()=>moveChapter(1),'btn secondary');
    previous.disabled=chapter===1;next.disabled=chapter===book.chapters;
    navigation.append(previous,next);
    section.append(navigation);
    function moveChapter(delta) {location.hash=bibleHref(book.key,chapter+delta);}
    function reflectPlayer() {
        play.textContent=paused?'Continuar narração':speaking?'Pausar':'Ouvir capítulo';
        play.disabled=!gamePreferences.narration||!synthesis||typeof SpeechSynthesisUtterance==='undefined';
        stop.disabled=!speaking;
        speed.disabled=play.disabled;
        status.textContent=play.disabled?(gamePreferences.narration?'Seu navegador não disponibiliza narração.':'Narração desativada em Ajustes.'):'Versículo '+current+' · '+(paused?'Pausado':speaking?'Narrando':'Pronto para ouvir');
    }
    function stopAudio() {
        ++ticket;speaking=false;paused=false;synthesis?.cancel();reflectPlayer();
    }
    function selectVerse(number,follow=false) {
        const active=available.get(number);
        if (!active) return;
        if (speaking&&!follow) stopAudio();
        available.get(current)?.removeAttribute('aria-current');
        current=number;active.setAttribute('aria-current','true');
        readerState={...readerState,book:book.key,chapter,verse:number};saveReader();
        reflectPlayer();
        if (follow) active.scrollIntoView({block:'nearest'});
    }
    function narrate(index) {
        stopAudio();
        const run=ticket;
        speaking=true;
        function speakVerse(at) {
            if (run!==ticket||!section.isConnected) return;
            if (at>=verses.length) {speaking=false;paused=false;reflectPlayer();return;}
            const [number,verse]=verses[at];
            selectVerse(number,true);
            const speech=new SpeechSynthesisUtterance(verse);
            speech.lang='pt-BR';speech.rate=Number(speed.value);
            const voices=synthesis.getVoices();
            speech.voice=voices.find(item=>/^pt[-_]BR$/i.test(item.lang)&&item.localService)||
                voices.find(item=>/^pt[-_]BR$/i.test(item.lang))||null;
            speech.onend=()=>speakVerse(at+1);
            speech.onerror=()=>{
                if (run!==ticket||!section.isConnected)return;
                stopAudio();status.textContent='Não foi possível narrar com a voz selecionada pelo aparelho.';
            };
            synthesis.speak(speech);
        }
        speakVerse(index);
    }
    selectVerse(current);
    if (current!==verses[0][0]) requestAnimationFrame(()=>available.get(current)?.scrollIntoView({block:'center'}));
}
function openBible(bookKey,chapter,verse) {
    const book=bibleBooks.find(item=>item.key===bookKey);
    if (!book) readerLibrary();
    else if (!chapter) chapterList(book);
    else chapterView(book,Number(chapter),verse);
}
