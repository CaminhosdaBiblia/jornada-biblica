const prefix = 'caminhos-biblia:' + new URL(self.registration.scope).pathname + ':';
const cacheKey = prefix + '3.9.0';
const files = ['index.html','style.css','seletores.js','atividades.js','oracoes.js','caderno.js','cartoes.js','cartoes-missoes.js','assets/moises-cesto.webp','assets/moises-descoberta.webp','assets/moises-reencontro.webp','assets/cartao-floresta.webp','assets/cartao-marfim.webp','assets/devocional-jardim.webp','assets/prayer.webp','historia.js','campanha.js','trilhas.js','biblia.js','leitor.js','jogo.js','ajustes.js','manifest.webmanifest',
    'LICENCA-BIBLIA-LIVRE.md','assets/icon-192.png','assets/icon-512.png','assets/capa-compartilhamento.jpg',
    ...['mapa','arca','diluvio','arco','travessia','ester','paulo','joao','mapa-paulo'].map(key=>'assets/'+key+'.webp')];
files.push(...["genesis","exodo","levitico","numeros","deuteronomio","josue","juizes","rute","1samuel","2samuel","1reis","2reis","1cronicas","2cronicas","esdras","neemias","esther","jo","salmos","proverbios","eclesiastes","canticos","isaias","jeremias","lamentacoes","ezequiel","daniel","oseias","joel","amos","obadias","jonas","miqueias","naum","habacuque","sofonias","ageu","zacarias","malaquias","mateus","marcos","lucas","joao","atos","romanos","1corintios","2corintios","galatas","efesios","filipenses","colossenses","1tessalonicenses","2tessalonicenses","1timoteo","2timoteo","tito","filemom","hebreus","tiago","1pedro","2pedro","1joao","2joao","3joao","judas","apocalipse"].map(key=>'assets/capas/'+key+'.webp'));
files.push(...Array.from({length:6},(_,i)=>'assets/regiao-'+(i+1)+'.webp'));
const pages = new Set(files.map(file=>new URL(file,self.registration.scope).href));
self.addEventListener('install',event=>{
    event.waitUntil(caches.open(cacheKey).then(cache=>cache.addAll(files)));
});
self.addEventListener('activate',event=>{
    event.waitUntil((async ()=>{
        const keys=await caches.keys();
        await Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==cacheKey).map(key=>caches.delete(key)));
        await self.clients.claim();
    })());
});
self.addEventListener('fetch',event=>{
    const {request}=event;
    const navigation = request.mode==='navigate' &&
        [self.registration.scope,new URL('index.html',self.registration.scope).href].includes(request.url.split(/[?#]/)[0]);
    if (request.method!=='GET' || (!navigation&&!pages.has(request.url))) return;
    event.respondWith((async ()=>{
        const cache=await caches.open(cacheKey);
        return await cache.match(navigation?'index.html':request) || fetch(request);
    })());
});
self.addEventListener('message',event=>{
    if (event.data==='APLICAR_ATUALIZACAO') event.waitUntil(self.skipWaiting());
});
