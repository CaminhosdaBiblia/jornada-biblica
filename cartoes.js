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
    document.getElementById('verse-card-heading').textContent=heading;
    const dialog=document.getElementById('verse-card-dialog');
    const content=document.getElementById('verse-card-content');
    content.replaceChildren();
    const canvas=node('canvas','','share-preview');
    canvas.setAttribute('role','img');
    canvas.setAttribute('aria-label',ref+' — '+text);
    const themes=node('div','','share-themes');
    themes.setAttribute('aria-label','Fundos do cartão');
    const format = pickerButton('Formato do cartão', [
        {value:'square', label:'Quadrado', detail:'1080 × 1080'},
        {value:'story', label:'Vertical', detail:'1080 × 1920'}
    ]);
    const status=node('p');
    status.setAttribute('role','status');
    let theme=0, revision=0, file=null;
    const download=button('Baixar PNG',()=>{
        if(!file)return;
        const href=URL.createObjectURL(file);
        const a=node('a');a.download=file.name;a.href=href;a.click();
        setTimeout(()=>URL.revokeObjectURL(href),10000);
    },'btn secondary');
    const share=button('Compartilhar imagem',async()=>{
        if(!file)return;
        const payload={files:[file]};
        try {
            if(navigator.canShare?.(payload)&&navigator.share)await navigator.share(payload);
            else {download.click();status.textContent='Imagem baixada. Anexe o PNG no aplicativo em que deseja compartilhar.';}
        } catch(error){if(error.name!=='AbortError')status.textContent='Use Baixar PNG para compartilhar a imagem.';}
    });
    const copy=button('Copiar texto',async()=>{
        try {await navigator.clipboard.writeText(text+' — '+ref);status.textContent='Texto copiado.';}
        catch {status.textContent='A cópia automática não está disponível neste navegador.';}
    },'btn secondary');
    const toolbar=node('div','','controls inline');toolbar.append(share,download,copy);
    for (const [i,[name,path]] of cardBackgrounds.entries()) {
        const item=button('',()=>{theme=i;paint();},'share-theme');
        const image=node('img');image.alt='';image.src='./assets/'+path;
        item.append(image,node('span',name));themes.append(item);
    }
    format.addEventListener('change',paint);
    content.append(format,themes,canvas,toolbar,status);
    dialog.showModal();
    async function paint() {
        const frame=++revision;
        file=null;download.disabled=share.disabled=true;
        status.textContent='Preparando cartão…';
        [...themes.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===theme)));
        const [width,height]=cardSizes[format.value];
        const [,path,ink,light]=cardBackgrounds[theme];
        canvas.width=width;canvas.height=height;
        const ctx=canvas.getContext('2d');
        const image=new Image();image.src='./assets/'+path;
        try {await image.decode();} catch {}
        if(frame!==revision||!content.contains(canvas))return;
        ctx.fillStyle=light?'#f4e6c5':'#132f23';ctx.fillRect(0,0,width,height);
        if(image.naturalWidth) {
            const scale=Math.max(width/image.width,height/image.height);
            const dw=image.width*scale,dh=image.height*scale;
            ctx.drawImage(image,(width-dw)/2,(height-dh)/2,dw,dh);
        }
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
        const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
        if(frame!==revision||!content.contains(canvas))return;
        if(!blob){status.textContent='Não foi possível gerar a imagem.';return;}
        file=new File([blob],'jornada-'+ref.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.png',{type:'image/png'});
        download.disabled=share.disabled=false;status.textContent='';
    }
    paint();
}
