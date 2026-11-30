const gameVersion='3.9.1';

async function installJourneyApp(status) {
    if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) {
        status.textContent='O jogo já está aberto como aplicativo.';return;
    }
    if (installation) {
        const current=installation;installation=null;
        try { await current.prompt();return; } catch {}
    }
    status.textContent='Abra o menu do navegador e escolha “Instalar aplicativo” ou “Adicionar à tela inicial”. No Safari, use Compartilhar → Adicionar à Tela de Início.';
}
const preferencesKey='caminhos-preferencias';
let gamePreferences={narration:true,reducedMotion:false};
try { gamePreferences={...gamePreferences,...JSON.parse(localStorage.getItem(preferencesKey))}; } catch {}
function applyPreferences() {
    document.documentElement.toggleAttribute('data-reduced-motion',gamePreferences.reducedMotion);
}
applyPreferences();
let installation, registration, dismissed, applying=false;
let updateStatus='Abra o jogo online para verificar atualizações.';
let updateFeedback;
const updateBanner=document.getElementById('update-banner');
const observedWorkers=new WeakSet();
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installation=event;});
window.addEventListener('appinstalled',()=>{installation=null;});

function showUpdate() {
    const waiting=registration?.waiting;
    updateBanner.hidden=!waiting||waiting===dismissed;
    updateBanner.querySelector('button')?.toggleAttribute('disabled',applying);
    if (waiting && updateFeedback) updateFeedback.textContent='Nova versão pronta para aplicar.';
}

function applyUpdate() {
    if (!registration?.waiting || applying) return;
    applying=true;
    navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});
    registration.waiting.postMessage('APLICAR_ATUALIZACAO');
    showUpdate();
}

function watchUpdateWorker() {
    const worker=registration.installing;
    if (!worker || observedWorkers.has(worker)) return;
    observedWorkers.add(worker);
    worker.addEventListener('statechange',()=>{
        showUpdate();
        if (worker.state==='redundant' && !registration.waiting && updateFeedback) {
            updateFeedback.textContent='A atualização não foi preparada. Tente novamente. Se continuar, confira os arquivos publicados.';
        }
    });
}

async function checkGameUpdate(status) {
    updateFeedback=status;
    if (!registration) {
        status.textContent=updateStatus;
        return;
    }
    status.textContent='Verificando…';
    dismissed=null;
    try {
        await registration.update();
        watchUpdateWorker();
        if (registration.waiting) showUpdate();
        else if (registration.installing) status.textContent='Preparando a nova versão…';
        else if (status.textContent==='Verificando…') status.textContent='Você está com a versão mais recente.';
    } catch {
        status.textContent='Não foi possível verificar. Tente novamente com internet.';
    }
}

function startGameUpdates() {
    updateBanner.append(node('h2','Nova versão disponível'),node('p','A atualização está pronta para aplicar.'));
    const controls=node('div','','controls inline');
    controls.append(button('Atualizar agora',applyUpdate),button('Depois',()=>{dismissed=registration?.waiting;showUpdate();},'btn secondary'));
    updateBanner.append(controls);
    if (!('serviceWorker' in navigator)||location.protocol==='file:') return;
    navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(value=>{
        registration=value;
        registration.addEventListener('updatefound',watchUpdateWorker);
        watchUpdateWorker();
        showUpdate();
        updateStatus='Verifique quando estiver online.';
        document.addEventListener('visibilitychange',()=>{
            if (!document.hidden) registration.update().catch(()=>{});
        });
    }).catch(()=>{updateStatus='A atualização automática está indisponível neste navegador.';});
}
function settingsView() {
    const section=panel('Ajustes');
    section.classList.add('settings-page');
    const banner=node('div','','settings-hero');
    const completed=mainCampaign.filter(mission=>progress.completed.includes(mission.key)).length;
    const meter=node('progress');
    meter.value=completed;meter.max=mainCampaign.length;
    meter.setAttribute('aria-label','Progresso da campanha');
    banner.append(section.firstChild);
    const openProgress=button('',()=>{location.hash='conquistas';},'settings-link');
    const progressInfo=node('span','','settings-progress');
    progressInfo.append(node('strong','Meu progresso'),
        node('small',completed+' de '+mainCampaign.length+' missões'),meter);
    openProgress.append(progressInfo);
    openProgress.dataset.icon='✦';
    section.append(banner,openProgress);
    const preferences=node('section','','settings-group');
    preferences.append(node('h2','Preferências'));
    section.append(preferences);
    for (const [key,label] of [['narration','Narração'],['reducedMotion','Reduzir animações']]) {
        const row=node('label','','settings-row settings-toggle');
        row.dataset.icon=key==='narration'?'◖':'▣';
        const toggle=node('input');toggle.type='checkbox';toggle.checked=!!gamePreferences[key];
        toggle.addEventListener('change',()=>{
            gamePreferences[key]=toggle.checked;
            try { localStorage.setItem(preferencesKey,JSON.stringify(gamePreferences)); } catch {}
            applyPreferences();
        });
        row.append(node('span',label),toggle);preferences.append(row);
    }
    const status=node('p','','feedback');
    status.setAttribute('role','status');
    const controls=node('section','','settings-group');
    controls.append(node('h2','Aplicativo'),button('Instalar aplicativo',()=>installJourneyApp(status),'settings-row settings-action'),button('Verificar atualizações',()=>checkGameUpdate(status),'settings-row settings-action'));
    controls.children[1].dataset.icon='↓';
    controls.children[2].dataset.icon='↻';
    section.append(controls,status);
    const about=node('details','','settings-about');
    const license=node('a','Créditos e licença da Bíblia Livre');
    license.href='./LICENCA-BIBLIA-LIVRE.md';
    about.append(node('summary','Sobre o projeto'),node('p','Jornada Bíblica · Versão '+gameVersion),
        node('p','Criador: NetGames Mundial (Jose Willame).'),
        node('p',mainCampaign.length+' missões principais, '+(missions.length-mainCampaign.length)+' desafios extras. O progresso é salvo neste navegador.'),
        node('p','Bíblia Livre (BLIVRE), Textus Receptus 2018.2.0.'),license);
    about.firstChild.className='settings-row settings-action';
    about.firstChild.dataset.icon='ⓘ';
    controls.append(about);
    section.append(node('footer','Versão '+gameVersion,'settings-version'));
}
