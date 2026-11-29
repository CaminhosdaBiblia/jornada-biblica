const gameVersion='3.0';
const preferencesKey='caminhos-preferencias';
let gamePreferences={narration:true,reducedMotion:false};
try { gamePreferences={...gamePreferences,...JSON.parse(localStorage.getItem(preferencesKey))}; } catch {}
function applyPreferences() {
    document.documentElement.toggleAttribute('data-reduced-motion',gamePreferences.reducedMotion);
}
applyPreferences();
let installation, registration, waitingSeen, dismissed, applying=false;
let updateStatus='Abra o jogo online para verificar atualizações.';
const updateBanner=document.getElementById('update-banner');
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installation=event;});
window.addEventListener('appinstalled',()=>{installation=null;});
function showUpdate() {
    const waiting=registration?.waiting;
    waitingSeen=waiting;
    updateBanner.hidden=!waiting||waiting===dismissed;
    updateBanner.querySelector('button')?.toggleAttribute('disabled',applying);
}
function applyUpdate() {
    if (!registration?.waiting || applying) return;
    applying=true;
    navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});
    registration.waiting.postMessage('APLICAR_ATUALIZACAO');
    showUpdate();
}
async function checkGameUpdate() {
    if (!registration) return updateStatus;
    try {
        await registration.update();
        if (registration.waiting) {
            dismissed=null;showUpdate();
            return 'Nova versão pronta para aplicar.';
        }
        return registration.installing?'Preparando a nova versão…':'Você está com a versão mais recente.';
    } catch { return 'Não foi possível verificar. Tente novamente com internet.'; }
}
function startGameUpdates() {
    updateBanner.append(node('h2','Nova versão disponível'),node('p','A atualização está pronta para aplicar.'));
    const controls=node('div','','controls inline');
    controls.append(button('Atualizar agora',applyUpdate),button('Depois',()=>{dismissed=waitingSeen;showUpdate();},'btn secondary'));
    updateBanner.append(controls);
    if (!('serviceWorker' in navigator)||location.protocol==='file:') return;
    navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(value=>{
        registration=value;
        function watch() {
            registration.installing?.addEventListener('statechange',()=>{
                if (registration.waiting && navigator.serviceWorker.controller) showUpdate();
            });
        }
        registration.addEventListener('updatefound',watch);
        watch();showUpdate();
        updateStatus='Verifique quando estiver online.';
        document.addEventListener('visibilitychange',()=>{
            if (!document.hidden) registration.update().catch(()=>{});
        });
    }).catch(()=>{updateStatus='A atualização automática está indisponível neste navegador.';});
}
function settingsView() {
    const section=panel('Ajustes');
    for (const [key,label] of [['narration','Narração'],['reducedMotion','Reduzir animações']]) {
        const row=node('label','','parchment preference-row');
        const toggle=node('input');toggle.type='checkbox';toggle.checked=!!gamePreferences[key];
        toggle.addEventListener('change',()=>{
            gamePreferences[key]=toggle.checked;
            try { localStorage.setItem(preferencesKey,JSON.stringify(gamePreferences)); } catch {}
            applyPreferences();
        });
        row.append(node('span',label),toggle);section.append(row);
    }
    const status=node('p','','feedback');
    status.setAttribute('role','status');
    const controls=node('div','','controls');
    controls.append(button('Instalar aplicativo',async()=>{
        if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) {
            status.textContent='O jogo já está aberto como aplicativo.';return;
        }
        if (installation) {
            const current=installation;installation=null;
            try { await current.prompt();return; } catch {}
        }
        status.textContent='Abra o menu do navegador e escolha “Instalar aplicativo” ou “Adicionar à tela inicial”. No Safari, use Compartilhar → Adicionar à Tela de Início.';
    },'btn secondary'),button('Verificar atualizações',async()=>{
        status.textContent='Verificando…';status.textContent=await checkGameUpdate();
    },'btn secondary'));
    section.append(controls,status);
    const about=node('details','','parchment about-game');
    const license=node('a','Créditos e licença da Bíblia Livre');
    license.href='./LICENCA-BIBLIA-LIVRE.md';
    about.append(node('summary','Sobre o projeto'),node('p','Caminhos da Bíblia · Versão '+gameVersion),
        node('p','Criador: NetGames Mundial (Jose Willame).'),
        node('p',mainCampaign.length+' missões principais, '+(missions.length-mainCampaign.length)+' desafios extras. O progresso é salvo neste navegador.'),
        node('p','Bíblia Livre (BLIVRE), Textus Receptus 2018.2.0.'),license);
    section.append(about);
}
