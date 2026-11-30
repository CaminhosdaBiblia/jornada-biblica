const cardBackgrounds = [
    ['Floresta dourada','cartao-floresta.webp','#fef1c4',false],
    ['Pergaminho marfim','cartao-marfim.webp','#292018',true],
    ['Jardim ao amanhecer','devocional-jardim.webp','#fff6df',false],
    ['Luz da lamparina','prayer.webp','#fff1c8',false],
    ['A travessia','travessia.webp','#fff2d5',false]
];
const cardSizes = {square:[1080,1080],story:[1080,1920]};
function wrapVerse(ctx,text,width) {
    const lines=[];
    let line='';
    for (const word of text.trim().split(/\s+/u)) {
        const attempt=line ? line+' '+word : word;
        if (line&&ctx.measureText(attempt).width>width) {lines.push(line);line=word;}
        else line=attempt;
    }
    if (line) lines.push(line);
    return lines;
}
function showVerseCard(text,ref,heading='Compartilhar versículo') {
    openCardEditor({heading, cards:[{text,ref}]});
}

function downloadCard(file) {
    const href=URL.createObjectURL(file);
    const link=node('a');
    link.download=file.name;
    link.href=href;
    link.click();
    setTimeout(()=>URL.revokeObjectURL(href),10000);
}

function cardFile(canvas,name) {
    return new Promise(resolve=>canvas.toBlob(blob=>{
        resolve(blob && new File([blob],name+'.png',{type:'image/png'}));
    },'image/png'));
}

function cardSlug(value) {
    return readerNormalize(value).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
}

async function renderShareCard(card,background,width,height,showProgress) {
    const canvas=node('canvas','','share-preview');
    canvas.width=width;
    canvas.height=height;
    canvas.setAttribute('role','img');
    canvas.setAttribute('aria-label',[card.title,card.text,card.ref].filter(Boolean).join(' — '));
    const ctx=canvas.getContext('2d');
    const [,path,ink,light,position]=background;
    const image=new Image();
    image.src='./assets/'+path;
    try { await image.decode(); } catch {}
    if (card.kind && card.kind!=='verse') {
        paintJourneyCard(ctx,card,image,position,width,height,showProgress);
    } else {
        paintVerseCard(ctx,card,image,width,height,ink,light,position);
    }
    return canvas;
}

function drawCardArt(ctx,image,x,y,width,height,position=.5) {
    if(!image.naturalWidth)return;
    const scale=Math.max(width/image.width,height/image.height);
    const dw=image.width*scale,dh=image.height*scale;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x,y,width,height);
    ctx.clip();
    ctx.drawImage(image,x+(width-dw)*position,y+(height-dh)/2,dw,dh);
    ctx.restore();
}

function paintVerseCard(ctx,{text,ref},image,width,height,ink,light,position) {
    ctx.fillStyle=light?'#f4e6c5':'#132f23';
    ctx.fillRect(0,0,width,height);
    drawCardArt(ctx,image,0,0,width,height,position);
    ctx.fillStyle=light?'#ffefd0bb':'#081b14b8';ctx.fillRect(0,0,width,height);
    ctx.strokeStyle=light?'#a37844':'#e7ba69';ctx.lineWidth=4;ctx.strokeRect(46,46,width-92,height-92);
    ctx.fillStyle=ink;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font='bold 31px Georgia';ctx.fillText('JORNADA BÍBLICA',width/2,120);
    const maxWidth=width-192;
    let size=height>width?62:56, lines;
    for (;;) {
        ctx.font=size+'px Georgia';
        lines=wrapVerse(ctx,text,maxWidth);
        if(lines.length*size*1.36<height-340||size<=18)break;
        size-=2;
    }
    const dy=size*1.36;
    lines.forEach((line,i)=>ctx.fillText(line,width/2,height/2+(i-(lines.length-1)/2)*dy,maxWidth));
    ctx.font='bold 37px Georgia';ctx.fillText(ref,width/2,height-143,maxWidth);
}

function openCardEditor({heading,cards,background,choices,link,progress}) {
    const dialog=document.getElementById('verse-card-dialog');
    const content=document.getElementById('verse-card-content');
    document.getElementById('verse-card-heading').textContent=heading;
    content.replaceChildren();

    const themes=node('div','','share-themes');
    themes.setAttribute('aria-label','Fundos do cartão');
    const isSequence=cards[0].kind==='scene';
    const formats=pickerButton('Formato do cartão',[
        {value:'square',label:'Quadrado',detail:'1080 × 1080'},
        {value:'story',label:'Vertical',detail:'1080 × 1920'}
    ],{value:cards[0].kind && cards[0].kind!=='verse' ? 'story' : 'square'});
    const preview=node('div');
    const status=node('p');
    status.setAttribute('role','status');
    const progressToggle=node('input');
    progressToggle.type='checkbox';
    let current=choices?.index ?? 0, theme=0, revision=0, files=[], sequence=null, canvases=[];

    const download=button('Baixar PNG',()=>{if(files[current])downloadCard(files[current]);},'btn secondary');
    const share=button(link ? 'Compartilhar convite' : 'Compartilhar imagem',()=>send(false));
    const all=button('Compartilhar sequência',()=>send(true));
    const saveAll=button('Baixar sequência',()=>{if(sequence)downloadCard(sequence);},'btn secondary');
    const copy=button(link ? 'Copiar convite e link' : 'Copiar texto',async()=>{
        const card=cards[current];
        const message=link ? inviteMessage(card,link) : [card.text,card.ref].filter(Boolean).join(' — ');
        try {
            await navigator.clipboard.writeText(message);
            status.textContent=link ? 'Convite e link copiados.' : 'Texto copiado.';
        } catch {
            if (link) {
                linkField.focus();
                linkField.select();
                status.textContent='Copie o link selecionado.';
            } else status.textContent='A cópia automática não está disponível neste navegador.';
        }
    },'btn secondary');

    const toolbar=node('div','','controls inline');
    toolbar.append(share,download);
    if(isSequence) toolbar.append(all,saveAll);
    else toolbar.append(copy);
    const linkField=node('input','','card-link');
    if(link) {
        linkField.value=link;
        linkField.readOnly=true;
        linkField.setAttribute('aria-label','Link da missão');
        linkField.addEventListener('focus',()=>linkField.select());
    }
    if(choices) {
        const chooser=pickerButton(choices.title,choices.items,{value:String(current)});
        chooser.addEventListener('change',()=>{
            current=Number(chooser.value);
            if(isSequence) {
                themes.firstElementChild.querySelector('img').src='./assets/'+cards[current].background[1];
                if(files.length) {
                    preview.replaceChildren(canvases[current]);
                    download.disabled=share.disabled=!files[current];
                }
            } else paint();
        });
        content.append(chooser);
    }
    content.append(formats);
    if(progress) {
        const label=node('label','','card-progress-option');
        label.append(progressToggle,node('span','Mostrar progresso na campanha'));
        content.append(label);
    }
    content.append(themes,preview,toolbar);
    if(link) content.append(linkField);
    content.append(status);

    const backgrounds=background ? [background,...cardBackgrounds] : cardBackgrounds;
    backgrounds.forEach(([name,path],index)=>{
        const item=button('',()=>{theme=index;paint();},'share-theme');
        const image=node('img');
        image.alt='';
        image.src='./assets/'+path;
        item.append(image,node('span',name));
        themes.append(item);
    });
    formats.addEventListener('change',paint);
    progressToggle.addEventListener('change',paint);
    if(!dialog.open)dialog.showModal();
    paint();

    async function send(full) {
        if(!files[current] || (full && !sequence))return;
        const payload={files:full ? files : [files[current]]};
        if(link)payload.text=inviteMessage(cards[current],link);
        try {
            if(navigator.share && navigator.canShare?.(payload)) {
                await navigator.share(payload);
                return;
            }
        } catch(error) {
            if(error.name==='AbortError')return;
        }
        downloadCard(full ? sequence : files[current]);
        if(link) {
            await copyFallbackLink();
        } else status.textContent='PNG baixado. Anexe a imagem na conversa em que deseja compartilhar.';
    }

    async function copyFallbackLink() {
        try {
            await navigator.clipboard.writeText(inviteMessage(cards[current],link));
            status.textContent='PNG baixado e convite copiado. Cole a mensagem e anexe a imagem na conversa.';
        } catch {
            linkField.focus();
            linkField.select();
            status.textContent='PNG baixado. Copie o link selecionado e anexe a imagem na conversa.';
        }
    }

    async function paint() {
        const frame=++revision;
        const index=current;
        files=[];
        sequence=null;
        download.disabled=share.disabled=all.disabled=saveAll.disabled=true;
        status.textContent='Preparando cartão…';
        [...themes.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===theme)));
        const [width,height]=cardSizes[formats.value];
        const selected=isSequence ? cards : [cards[index]];
        try {
            const rendered=await Promise.all(selected.map(card=>{
                const art=theme===0 && card.background ? card.background : backgrounds[theme];
                return renderShareCard(card,art,width,height,progressToggle.checked && progress);
            }));
            if(frame!==revision||!content.contains(preview))return;
            preview.replaceChildren(rendered[isSequence?current:0]);
            const images=await Promise.all(rendered.map((canvas,i)=>{
                const card=selected[i];
                return cardFile(canvas,'jornada-'+cardSlug([card.kind,card.title,card.ref].filter(Boolean).join('-')));
            }));
            let strip=null;
            if(isSequence) {
                const sheet=node('canvas');
                sheet.width=width*rendered.length;
                sheet.height=height;
                const ctx=sheet.getContext('2d');
                rendered.forEach((canvas,i)=>ctx.drawImage(canvas,width*i,0));
                strip=await cardFile(sheet,'jornada-'+cardSlug(cards[0].story)+'-sequencia');
            }
            if(frame!==revision||!content.contains(preview))return;
            canvases=rendered;
            files=isSequence ? images : [];
            if(!isSequence)files[index]=images[0];
            sequence=strip;
            download.disabled=share.disabled=!files[current];
            all.disabled=saveAll.disabled=!sequence || images.some(file=>!file);
            status.textContent=download.disabled ? 'Não foi possível gerar a imagem.' : '';
        } catch {
            if(frame===revision && content.contains(preview))status.textContent='Não foi possível gerar a imagem.';
        }
    }
}
