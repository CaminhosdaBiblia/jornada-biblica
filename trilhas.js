const trailSelections = [
 [
  "genesis",
  "1:3 A primeira luz",
  "2:15 Jardim do Éden",
  "6:14 Noé e a arca",
  "12:1 Chamado de Abrão",
  "45:4 José se revela"
 ],
 [
  "exodo",
  "2:3 O cesto no rio",
  "3:5 A sarça ardente",
  "12:7 O sinal nas portas",
  "14:22 A travessia",
  "20:12 No Sinai"
 ],
 [
  "levitico",
  "1:4 A oferta",
  "11:45 Santidade",
  "16:30 Dia da Expiação",
  "19:18 Amar o próximo",
  "25:10 Jubileu"
 ],
 [
  "numeros",
  "6:24 Bênção sacerdotal",
  "9:17 A nuvem guia",
  "13:23 Frutos de Canaã",
  "21:9 A serpente de bronze",
  "22:28 A jumenta de Balaão"
 ],
 [
  "deuteronomio",
  "4:9 Ensinar aos filhos",
  "6:5 Amar a Deus",
  "8:3 A lição do maná",
  "30:19 Escolher a vida",
  "34:9 Josué recebe sabedoria"
 ],
 [
  "josue",
  "1:9 Coragem de Josué",
  "2:6 O esconderijo de Raabe",
  "4:6 Pedras do Jordão",
  "6:20 Muralhas de Jericó",
  "24:15 A escolha de Josué"
 ],
 [
  "juizes",
  "2:18 O papel dos juízes",
  "4:4 Débora",
  "6:37 O sinal de Gideão",
  "7:7 Os trezentos",
  "16:17 O segredo de Sansão"
 ],
 [
  "rute",
  "1:16 Rute escolhe ficar",
  "2:8 Os campos de Boaz",
  "2:12 Sob as asas",
  "3:9 Na eira",
  "4:17 Nasce Obede"
 ],
 [
  "1samuel",
  "1:27 A oração de Ana",
  "3:10 Samuel ouve seu nome",
  "10:1 A unção de Saul",
  "16:13 Davi é ungido",
  "17:40 As pedras de Davi"
 ],
 [
  "2samuel",
  "5:7 A fortaleza de Sião",
  "6:14 Davi celebra",
  "7:16 A promessa a Davi",
  "12:7 A palavra de Natã",
  "22:2 O cântico da rocha"
 ],
 [
  "1reis",
  "3:9 O pedido de Salomão",
  "6:1 O templo",
  "8:27 Deus e o templo",
  "17:6 Elias e os corvos",
  "18:38 Fogo no Carmelo"
 ],
 [
  "2reis",
  "2:11 Elias e o redemoinho",
  "4:6 O azeite da viúva",
  "5:14 Naamã no Jordão",
  "6:16 Eliseu encoraja",
  "22:8 O livro encontrado"
 ],
 [
  "1cronicas",
  "4:10 A oração de Jabez",
  "11:9 O crescimento de Davi",
  "16:24 Anunciar as maravilhas",
  "22:19 Preparar o santuário",
  "29:14 A oferta de Davi"
 ],
 [
  "2cronicas",
  "5:13 A glória no templo",
  "7:14 Um chamado à oração",
  "20:12 Josafá pede ajuda",
  "29:3 Ezequias abre as portas",
  "34:31 A aliança de Josias"
 ],
 [
  "esdras",
  "1:3 O chamado de Ciro",
  "3:11 O fundamento",
  "6:15 O templo concluído",
  "7:10 A dedicação de Esdras",
  "8:23 Jejum pela viagem"
 ],
 [
  "neemias",
  "1:4 Neemias ora",
  "2:17 Reconstruir Jerusalém",
  "4:14 Ânimo na oposição",
  "6:15 O muro concluído",
  "8:3 A leitura pública"
 ],
 [
  "esther",
  "2:17 A rainha da Pérsia",
  "4:14 Uma oportunidade decisiva",
  "4:16 O jejum de Ester",
  "7:3 O pedido diante do rei",
  "9:22 Dias de alegria"
 ],
 [
  "jo",
  "1:21 Jó diante da perda",
  "2:13 Amigos em silêncio",
  "19:25 O Redentor vive",
  "38:4 Os fundamentos da terra",
  "42:5 Jó vê a Deus"
 ],
 [
  "salmos",
  "1:3 A árvore junto às águas",
  "23:1 O Senhor é meu pastor",
  "46:10 Aquietar-se",
  "91:1 O esconderijo",
  "119:105 Luz para o caminho"
 ],
 [
  "proverbios",
  "1:7 O princípio do conhecimento",
  "3:5 Confiar de coração",
  "6:6 A lição da formiga",
  "15:1 A resposta branda",
  "31:10 A mulher virtuosa"
 ],
 [
  "eclesiastes",
  "1:2 Vaidade de vaidades",
  "3:1 Tempo para tudo",
  "4:9 A força da companhia",
  "11:1 O pão sobre as águas",
  "12:13 O fim do discurso"
 ],
 [
  "canticos",
  "1:2 Um desejo de amor",
  "2:1 Flores do vale",
  "2:10 O convite",
  "4:7 A beleza da amada",
  "8:7 Águas e amor"
 ],
 [
  "isaias",
  "6:8 Eis-me aqui",
  "9:6 Um menino nos nasceu",
  "40:31 Asas como águias",
  "53:5 O servo ferido",
  "55:11 A palavra que cumpre"
 ],
 [
  "jeremias",
  "1:5 Chamado antes do nascimento",
  "18:4 O vaso do oleiro",
  "29:11 Esperança para o futuro",
  "31:33 A lei no coração",
  "33:3 Clama a mim"
 ],
 [
  "lamentacoes",
  "1:1 A cidade solitária",
  "2:19 Derramar o coração",
  "3:22 Misericórdias",
  "3:26 Esperar em silêncio",
  "5:21 Voltar ao Senhor"
 ],
 [
  "ezequiel",
  "1:28 O resplendor",
  "3:17 O atalaia",
  "18:32 Um chamado à vida",
  "36:26 Um coração novo",
  "37:7 O vale de ossos secos"
 ],
 [
  "daniel",
  "1:8 A decisão de Daniel",
  "2:28 O Deus que revela",
  "3:25 A fornalha",
  "6:22 Daniel na cova",
  "12:3 Brilhar como estrelas"
 ],
 [
  "oseias",
  "2:19 Aliança de amor",
  "4:6 Falta de conhecimento",
  "6:6 Misericórdia e conhecimento",
  "11:1 Amor por Israel",
  "14:4 Cura e amor"
 ],
 [
  "joel",
  "1:14 Convocar jejum",
  "2:13 Rasgar o coração",
  "2:25 Restauração dos anos",
  "2:28 Derramar do Espírito",
  "3:16 Refúgio para o povo"
 ],
 [
  "amos",
  "3:3 Andar juntos",
  "4:12 Preparar o encontro",
  "5:4 Buscar e viver",
  "5:24 Justiça como águas",
  "9:11 Restaurar a tenda"
 ],
 [
  "obadias",
  "1:3 O engano do orgulho",
  "1:4 Entre as estrelas",
  "1:11 O dia da invasão",
  "1:15 O dia do Senhor",
  "1:21 O reino do Senhor"
 ],
 [
  "jonas",
  "1:3 A fuga de Jonas",
  "1:17 O grande peixe",
  "2:2 A oração no abismo",
  "3:5 A resposta de Nínive",
  "4:11 A compaixão pela cidade"
 ],
 [
  "miqueias",
  "2:13 Aquele que abre caminho",
  "4:3 Espadas em ferramentas",
  "5:2 Belém",
  "6:8 Justiça e misericórdia",
  "7:19 Pecados no fundo do mar"
 ],
 [
  "naum",
  "1:3 Poder e paciência",
  "1:7 Fortaleza na angústia",
  "1:15 Boas notícias",
  "2:1 O cerco anunciado",
  "3:19 O fim de Nínive"
 ],
 [
  "habacuque",
  "1:2 O clamor do profeta",
  "2:2 Escrever a visão",
  "2:4 Viver pela fé",
  "3:17 Quando a figueira falha",
  "3:19 Pés como os da corça"
 ],
 [
  "sofonias",
  "1:7 Silêncio perante Deus",
  "2:3 Buscar humildade",
  "3:9 Lábios purificados",
  "3:17 Deus se alegra",
  "3:20 O reencontro"
 ],
 [
  "ageu",
  "1:5 Considerar os caminhos",
  "1:8 Subir ao monte",
  "1:14 A obra recomeça",
  "2:9 A glória da casa",
  "2:23 O anel de selar"
 ],
 [
  "zacarias",
  "1:3 Tornai-vos para mim",
  "4:6 Pelo meu Espírito",
  "8:16 Verdade e paz",
  "9:9 O rei humilde",
  "14:9 Um só Senhor"
 ],
 [
  "malaquias",
  "1:6 Honra ao Pai",
  "2:7 Os lábios do sacerdote",
  "3:1 O mensageiro",
  "3:10 A casa do tesouro",
  "4:2 Sol de justiça"
 ],
 [
  "mateus",
  "2:11 Os presentes dos magos",
  "5:9 Os pacificadores",
  "14:29 Pedro sobre as águas",
  "21:9 A entrada em Jerusalém",
  "28:19 A grande comissão"
 ],
 [
  "marcos",
  "1:17 Pescadores de pessoas",
  "2:17 O médico e os enfermos",
  "4:39 A tempestade acalmada",
  "5:41 A filha de Jairo",
  "10:45 Servir e entregar a vida"
 ],
 [
  "lucas",
  "2:7 A manjedoura",
  "10:34 O bom samaritano",
  "15:20 O filho volta para casa",
  "19:4 Zaqueu na árvore",
  "24:31 No caminho de Emaús"
 ],
 [
  "joao",
  "2:7 O casamento em Caná",
  "3:16 Deus amou o mundo",
  "10:11 O bom pastor",
  "11:43 Lázaro sai do túmulo",
  "20:28 Tomé reconhece Jesus"
 ],
 [
  "atos",
  "2:3 Pentecostes",
  "9:4 No caminho de Damasco",
  "16:12 Rumo à Macedônia",
  "17:11 Os ouvintes de Bereia",
  "28:2 Acolhidos em Malta"
 ],
 [
  "romanos",
  "1:16 O poder do evangelho",
  "5:1 Paz com Deus",
  "8:28 Todas as coisas cooperam",
  "12:2 Renovação da mente",
  "15:13 Deus da esperança"
 ],
 [
  "1corintios",
  "1:18 A palavra da cruz",
  "3:6 Plantar e regar",
  "10:13 Um caminho na tentação",
  "13:13 Fé, esperança e amor",
  "15:58 Firmes na obra"
 ],
 [
  "2corintios",
  "1:4 Consolar os outros",
  "4:7 Tesouro em vasos de barro",
  "5:17 Nova criatura",
  "9:7 Dar com alegria",
  "12:9 Graça suficiente"
 ],
 [
  "galatas",
  "2:20 Cristo vive em mim",
  "3:28 Um em Cristo",
  "5:1 Liberdade",
  "5:22 Fruto do Espírito",
  "6:9 Perseverar no bem"
 ],
 [
  "efesios",
  "2:8 Salvação pela graça",
  "4:3 A unidade do Espírito",
  "4:32 Bondade e perdão",
  "5:2 Andar em amor",
  "6:11 A armadura de Deus"
 ],
 [
  "filipenses",
  "1:6 A boa obra",
  "2:5 O exemplo de Cristo",
  "3:14 Prosseguir para o alvo",
  "4:6 Oração em vez de ansiedade",
  "4:13 Força em Cristo"
 ],
 [
  "colossenses",
  "1:16 Todas as coisas",
  "2:7 Enraizados em Cristo",
  "3:2 Pensar no alto",
  "3:13 Perdoar uns aos outros",
  "4:2 Perseverar na oração"
 ],
 [
  "1tessalonicenses",
  "1:3 Obra da fé",
  "2:8 Partilhar a própria vida",
  "4:13 Esperança no luto",
  "5:11 Edificar uns aos outros",
  "5:17 Orar sem cessar"
 ],
 [
  "2tessalonicenses",
  "1:3 Fé que cresce",
  "2:15 Permanecer firmes",
  "3:3 O Senhor é fiel",
  "3:10 Trabalho e sustento",
  "3:13 Não cansar de fazer o bem"
 ],
 [
  "1timoteo",
  "1:15 Cristo veio salvar",
  "2:1 Orar por todos",
  "3:2 A vida de quem lidera",
  "4:12 Exemplo na juventude",
  "6:10 Amor ao dinheiro"
 ],
 [
  "2timoteo",
  "1:7 Poder, amor e equilíbrio",
  "2:15 Manejar bem a palavra",
  "3:16 Escritura inspirada",
  "4:2 Pregar a palavra",
  "4:7 Acabar a carreira"
 ],
 [
  "tito",
  "1:5 Organizar as igrejas",
  "2:7 Exemplo de boas obras",
  "2:11 A graça se manifestou",
  "3:5 A misericórdia que salva",
  "3:14 Suprir necessidades"
 ],
 [
  "filemom",
  "1:4 Gratidão por Filemom",
  "1:7 Refrigério para os irmãos",
  "1:10 O pedido por Onésimo",
  "1:16 Receber como irmão",
  "1:18 Acertar a dívida"
 ],
 [
  "hebreus",
  "1:3 O resplendor da glória",
  "4:16 Chegar com confiança",
  "10:24 Estimular ao amor",
  "11:1 O que é a fé",
  "12:1 Correr com perseverança"
 ],
 [
  "tiago",
  "1:5 Pedir sabedoria",
  "1:22 Praticar a palavra",
  "2:17 Fé e obras",
  "3:5 Uma pequena chama",
  "5:16 Oração eficaz"
 ],
 [
  "1pedro",
  "1:3 Esperança viva",
  "2:9 Povo escolhido",
  "3:15 Responder com respeito",
  "4:10 Servir com os dons",
  "5:7 Entregar a ansiedade"
 ],
 [
  "2pedro",
  "1:5 Crescer na fé",
  "1:21 Origem da profecia",
  "2:9 Deus sabe livrar",
  "3:9 Paciência do Senhor",
  "3:18 Crescer na graça"
 ],
 [
  "1joao",
  "1:9 Confessar os pecados",
  "2:6 Andar como Jesus",
  "3:18 Amar em ação",
  "4:8 Deus é amor",
  "5:14 Confiança na oração"
 ],
 [
  "2joao",
  "1:3 Graça, misericórdia e paz",
  "1:4 Andar na verdade",
  "1:5 Amar uns aos outros",
  "1:6 Andar nos mandamentos",
  "1:8 Guardar o fruto do trabalho"
 ],
 [
  "3joao",
  "1:2 Bem-estar de Gaio",
  "1:4 Filhos na verdade",
  "1:5 Fidelidade aos irmãos",
  "1:9 A postura de Diótrefes",
  "1:11 Imitar o bem"
 ],
 [
  "judas",
  "1:3 Defender a fé",
  "1:9 Miguel e a disputa",
  "1:20 Edificar-se na fé",
  "1:22 Misericórdia para quem duvida",
  "1:24 Deus pode guardar"
 ],
 [
  "apocalipse",
  "1:9 João em Patmos",
  "3:20 À porta",
  "5:5 O Leão de Judá",
  "21:2 A Nova Jerusalém",
  "22:2 A árvore da vida"
 ]
];
const existingMissions = [...missions];
const oldByReference = new Map(existingMissions.map(m=>[[m.ref[0],m.ref[2],m.ref[3]].join('/'),m]));
oldByReference.delete('salmos/23/1');
oldByReference.set('joao/10/11',existingMissions.find(m=>m.key==='pastor'));
const usedMissions = new Set();
const campaignBooks = new Map();
const verseContent = (book,chapter,verse) => bibleText[book]?.[chapter-1]?.find(([n])=>n===verse)?.[1];
function createTrial(book,ref,title,step) {
    const [key,label,chapter,verse] = ref;
    const excerpt = verseContent(key,chapter,verse);
    const words = excerpt.match(/\p{L}+/gu) || [];
    const focus = [...words].sort((a,b)=>b.length-a.length)[0];
    const masked = excerpt.replace(new RegExp('(?<!\\p{L})'+focus+'(?!\\p{L})','giu'),'_____');
    const answerWords=[...new Set(words.filter(word=>word.length>3 && word.toLowerCase()!==focus.toLowerCase()).map(w=>w.toLowerCase()))];
    const wrong = [...new Set([...answerWords,'testemunho','caminho','sabedoria','promessa','esperança'])].filter(w=>w!==focus.toLowerCase()).slice(0,2);
    const base = {key:key+'-'+chapter+'-'+verse,region:label,name:title,cover:key,ref,
        intro:'Explore '+title.toLocaleLowerCase('pt-BR')+' em '+label+' '+chapter+':'+verse+'.',
        hint:'Consulte o texto em '+label+' '+chapter+':'+verse+'.',
        explanation:excerpt};
    if (step===3) {
        const parts=excerpt.trim().split(/\s+/);
        const chunks=Array.from({length:3},(_,i)=>parts.slice(Math.floor(i*parts.length/3),Math.floor((i+1)*parts.length/3)).join(' '));
        if (new Set(chunks).size===3 && chunks.every(Boolean)) return {...base,mode:'Monte o versículo',
            prompt:'Coloque os trechos na ordem em que aparecem na leitura.',
            options:[2,0,1].map(i=>['item-'+i,chunks[i]]),solution:['item-0','item-1','item-2']};
    }
    if (step===5) {
        const alternatives=trailSelections.find(([code])=>code===key).slice(1,3).map(item=>item.split(' ')[0]);
        return {...base,mode:'Encontre a referência',prompt:excerpt,
            options:[['a',label+' '+alternatives[0]],['correta',label+' '+chapter+':'+verse],['b',label+' '+alternatives[1]]],
            solution:'correta'};
    }
    const options=[['correta',focus],['a',wrong[0]],['b',wrong[1]]];
    const shift=(chapter+verse)%options.length;
    return {...base,mode:'Complete a passagem',prompt:masked,options:options.slice(shift).concat(options.slice(0,shift)),solution:'correta'};
}
for (const [key,...entries] of trailSelections) {
    const book=bibleBooks.find(b=>b.key===key);
    const primary=entries.map((entry,i)=>{
        const [numbers,...title]=entry.split(' ');
        const [chapter,verse]=numbers.split(':').map(Number);
        const ref=[key,book.label,chapter,verse];
        const previous=oldByReference.get([key,chapter,verse].join('/'));
        const mission=previous || createTrial(book,ref,title.join(' '),i+1);
        usedMissions.add(mission.key);
        return {...mission,region:book.label,campaignBook:key,step:i+1};
    });
    campaignBooks.set(key,{...book,primary,bonus:[]});
}
for (const m of existingMissions) {
    if (usedMissions.has(m.key)) continue;
    const book=campaignBooks.get(m.ref[0]);
    book.bonus.push({...m,region:book.label,campaignBook:book.key,bonus:true});
}
const mainCampaign=[...campaignBooks.values()].flatMap(b=>b.primary);
missions.splice(0,missions.length,...mainCampaign,...[...campaignBooks.values()].flatMap(b=>b.bonus));
