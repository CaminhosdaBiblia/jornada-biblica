const prefix = 'caminhos-biblia:' + new URL(self.registration.scope).pathname + ':';
const cacheKey = prefix + '4.0.0';
const coreFiles = ['index.html','style.css','seletores.js','atividades.js','oracoes.js','caderno.js',
    'cartoes.js','cartoes-missoes.js','historia.js','campanha.js','trilhas.js','biblia.js','leitor.js',
    'jogo.js','jornadas.js','dupla.js','ajustes.js','manifest.webmanifest'];
const optionalFiles = ['assets/jornada-nilo.webp','assets/jornada-mapa.webp','assets/jornada-caminho.webp','assets/moises-cesto.webp','assets/moises-descoberta.webp','assets/moises-reencontro.webp',
    'assets/cartao-floresta.webp','assets/cartao-marfim.webp','assets/devocional-jardim.webp','assets/prayer.webp',
    'LICENCA-BIBLIA-LIVRE.md','assets/icon-192.png','assets/icon-512.png','assets/capa-compartilhamento.jpg',
    ...['mapa','arca','diluvio','arco','travessia','ester','paulo','joao','mapa-paulo'].map(key=>'assets/'+key+'.webp')];
optionalFiles.push(...["genesis","exodo","levitico","numeros","deuteronomio","josue","juizes","rute","1samuel","2samuel","1reis","2reis","1cronicas","2cronicas","esdras","neemias","esther","jo","salmos","proverbios","eclesiastes","canticos","isaias","jeremias","lamentacoes","ezequiel","daniel","oseias","joel","amos","obadias","jonas","miqueias","naum","habacuque","sofonias","ageu","zacarias","malaquias","mateus","marcos","lucas","joao","atos","romanos","1corintios","2corintios","galatas","efesios","filipenses","colossenses","1tessalonicenses","2tessalonicenses","1timoteo","2timoteo","tito","filemom","hebreus","tiago","1pedro","2pedro","1joao","2joao","3joao","judas","apocalipse"].map(key=>'assets/capas/'+key+'.webp'));
optionalFiles.push(...Array.from({length:6},(_,i)=>'assets/regiao-'+(i+1)+'.webp'));
const scope = self.registration.scope;
const appPage = new URL('index.html', scope).href;
const optionalUrls = new Set(optionalFiles.map(file=>new URL(file, scope).href));
const coreUrls = new Set(coreFiles.map(file=>new URL(file, scope).href));

async function cacheCore(cache) {
    const controller = new AbortController();
    const timer = setTimeout(()=>controller.abort(), 30000);
    try {
        const requests = coreFiles.map(file=>new Request(new URL(file, scope), {
            cache:'reload', signal:controller.signal
        }));
        await cache.addAll(requests);
    } finally {
        clearTimeout(timer);
    }
}

async function cacheArtwork(cache) {
    const previous = (await caches.keys()).filter(key=>key.startsWith(prefix)&&key!==cacheKey).reverse();
    const oldCaches = await Promise.all(previous.map(key=>caches.open(key)));
    const controller = new AbortController();
    const timer = setTimeout(()=>controller.abort(), 6000);
    const queue = [...optionalUrls];
    async function nextFile() {
        while (queue.length) {
            const url = queue.shift();
            try {
                // Static art already cached by the previous release is available immediately.
                for (const oldCache of oldCaches) {
                    const saved = await oldCache.match(url);
                    if (saved) {
                        await cache.put(url, saved);
                        break;
                    }
                }
                if (!controller.signal.aborted && !await cache.match(url)) {
                    const response = await fetch(url, {signal:controller.signal});
                    if (response.ok) await cache.put(url, response);
                }
            } catch {
                // Optional files that fail here can be cached when requested online.
            }
        }
    }
    try {
        await Promise.all(Array.from({length:8}, nextFile));
    } finally {
        clearTimeout(timer);
    }
}

self.addEventListener('install',event=>{
    event.waitUntil((async ()=>{
        const cache = await caches.open(cacheKey);
        await cacheCore(cache);
        try { await cacheArtwork(cache); } catch {}
    })());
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
        [scope,appPage].includes(request.url.split(/[?#]/)[0]);
    const optional = optionalUrls.has(request.url);
    if (request.method!=='GET' || (!navigation&&!optional&&!coreUrls.has(request.url))) return;
    event.respondWith((async ()=>{
        const cache = await caches.open(cacheKey);
        const cached = await cache.match(navigation ? appPage : request);
        if (cached) return cached;
        const response = await fetch(request);
        if (optional && response.ok) {
            try { await cache.put(request, response.clone()); } catch {}
        }
        return response;
    })());
});
self.addEventListener('message',event=>{
    if (event.data==='APLICAR_ATUALIZACAO') event.waitUntil(self.skipWaiting());
});
