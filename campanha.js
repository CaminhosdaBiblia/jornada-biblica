// Episódios editoriais. Respostas e pistas foram escritas para o jogo.
const campaignEpisodes = [
 [
  "Origens e patriarcas",
  "A primeira luz",
  [
   "genesis",
   "Gênesis",
   1,
   3
  ],
  "O que Deus chamou à existência nesse momento?",
  "A luz",
  "O sol",
  "As estrelas",
  "O texto registra uma ordem antes dos luminares."
 ],
 [
  "Origens e patriarcas",
  "O jardim do Éden",
  [
   "genesis",
   "Gênesis",
   2,
   15
  ],
  "Qual tarefa o homem recebeu no jardim?",
  "Cultivar e guardar o jardim",
  "Construir uma cidade",
  "Cuidar de um rebanho no deserto",
  "A tarefa envolvia trabalhar e proteger o lugar."
 ],
 [
  "Origens e patriarcas",
  "Entre as árvores",
  [
   "genesis",
   "Gênesis",
   3,
   8
  ],
  "O que o casal fez ao ouvir Deus no jardim?",
  "Escondeu-se entre as árvores",
  "Correu para o rio",
  "Ergueu um altar",
  "O casal tentou evitar o encontro."
 ],
 [
  "Origens e patriarcas",
  "Caim e Abel",
  [
   "genesis",
   "Gênesis",
   4,
   8
  ],
  "Onde ocorreu a agressão contra Abel?",
  "No campo",
  "Na porta da cidade",
  "À beira de um rio",
  "Os irmãos estavam longe de casa."
 ],
 [
  "Origens e patriarcas",
  "A torre de Babel",
  [
   "genesis",
   "Gênesis",
   11,
   9
  ],
  "O que aconteceu com a língua das pessoas?",
  "Foi confundida",
  "Tornou-se uma só novamente",
  "Foi registrada em pedras",
  "A comunicação entre os construtores mudou."
 ],
 [
  "Origens e patriarcas",
  "O chamado de Abrão",
  [
   "genesis",
   "Gênesis",
   12,
   1
  ],
  "O que Deus pediu a Abrão?",
  "Deixar sua terra e ir à terra que Deus mostraria",
  "Ficar na casa do pai",
  "Construir uma arca",
  "A ordem deu início a uma viagem."
 ],
 [
  "Origens e patriarcas",
  "Estrelas da promessa",
  [
   "genesis",
   "Gênesis",
   15,
   5
  ],
  "O que as estrelas ajudavam Abrão a imaginar?",
  "A quantidade de seus descendentes",
  "A duração da seca",
  "Os nomes das cidades",
  "A comparação aponta para as gerações futuras."
 ],
 [
  "Origens e patriarcas",
  "O riso de Sara",
  [
   "genesis",
   "Gênesis",
   18,
   12
  ],
  "Como Sara reagiu ao anúncio de um filho?",
  "Riu consigo mesma",
  "Chamou Agar",
  "Saiu à procura de Isaque",
  "Sua reação expressou surpresa."
 ],
 [
  "Origens e patriarcas",
  "O poço de Agar",
  [
   "genesis",
   "Gênesis",
   21,
   19
  ],
  "O que Agar viu quando Deus abriu seus olhos?",
  "Um poço de água",
  "Uma caravana",
  "Uma árvore carregada de frutos",
  "O encontro resolveu a falta de água."
 ],
 [
  "Origens e patriarcas",
  "O carneiro no arbusto",
  [
   "genesis",
   "Gênesis",
   22,
   13
  ],
  "O que Abraão encontrou preso pelos chifres?",
  "Um carneiro",
  "Um bezerro",
  "Uma cabra",
  "O animal foi oferecido no lugar de Isaque."
 ],
 [
  "Origens e patriarcas",
  "Rebeca e os camelos",
  [
   "genesis",
   "Gênesis",
   24,
   19
  ],
  "O que Rebeca ofereceu fazer após dar água ao servo?",
  "Dar água também aos camelos",
  "Preparar comida para toda a caravana",
  "Levar os camelos a outra cidade",
  "Ela ofereceu mais água do que lhe foi pedida."
 ],
 [
  "Origens e patriarcas",
  "O prato de Esaú",
  [
   "genesis",
   "Gênesis",
   25,
   34
  ],
  "O que Esaú recebeu ao vender sua primogenitura?",
  "Pão e guisado de lentilhas",
  "Peixe e mel",
  "Uvas e trigo",
  "Era uma refeição simples."
 ],
 [
  "Origens e patriarcas",
  "O sonho de Jacó",
  [
   "genesis",
   "Gênesis",
   28,
   12
  ],
  "O que Jacó viu no sonho?",
  "Uma escada entre a terra e o céu",
  "Um carro sobre o mar",
  "Uma muralha caindo",
  "Os anjos subiam e desciam."
 ],
 [
  "Origens e patriarcas",
  "O novo nome de Jacó",
  [
   "genesis",
   "Gênesis",
   32,
   28
  ],
  "Que nome Jacó recebeu?",
  "Israel",
  "Judá",
  "Efraim",
  "O novo nome se tornou o nome do povo."
 ],
 [
  "Origens e patriarcas",
  "José é levado ao Egito",
  [
   "genesis",
   "Gênesis",
   37,
   28
  ],
  "Por quanto José foi vendido?",
  "Vinte peças de prata",
  "Dez peças de ouro",
  "Trinta peças de prata",
  "A passagem cita uma quantia em prata."
 ],
 [
  "Origens e patriarcas",
  "O sonho do faraó",
  [
   "genesis",
   "Gênesis",
   41,
   26
  ],
  "O que representavam as sete vacas boas?",
  "Sete anos",
  "Sete cidades",
  "Sete governadores",
  "José interpretou os números em unidades de tempo."
 ],
 [
  "Origens e patriarcas",
  "José se revela",
  [
   "genesis",
   "Gênesis",
   45,
   4
  ],
  "Como José se apresentou aos irmãos?",
  "Como o irmão que venderam para o Egito",
  "Como um mensageiro de Canaã",
  "Como o filho do faraó",
  "Ele ligou a própria identidade a um fato que os irmãos conheciam."
 ],
 [
  "Libertação e deserto",
  "O cesto no rio",
  [
   "exodo",
   "Êxodo",
   2,
   3
  ],
  "Onde a mãe colocou o cesto com o menino?",
  "Entre os juncos à margem do rio",
  "Junto ao palácio",
  "Dentro de uma cisterna",
  "O cesto foi deixado junto à água."
 ],
 [
  "Libertação e deserto",
  "A sarça ardente",
  [
   "exodo",
   "Êxodo",
   3,
   5
  ],
  "O que Moisés devia tirar dos pés?",
  "As sandálias",
  "A túnica",
  "As faixas do manto",
  "O chão em que estava era santo."
 ],
 [
  "Libertação e deserto",
  "A vara de Moisés",
  [
   "exodo",
   "Êxodo",
   4,
   3
  ],
  "Em que a vara se transformou ao cair no chão?",
  "Em serpente",
  "Em pássaro",
  "Em cordeiro",
  "Moisés recuou quando viu o sinal."
 ],
 [
  "Libertação e deserto",
  "As águas do Nilo",
  [
   "exodo",
   "Êxodo",
   7,
   20
  ],
  "Em que se transformou a água do rio?",
  "Em sangue",
  "Em óleo",
  "Em barro",
  "Foi um sinal diante do faraó."
 ],
 [
  "Libertação e deserto",
  "O sinal nas portas",
  [
   "exodo",
   "Êxodo",
   12,
   7
  ],
  "Em que parte das casas o sangue devia ser colocado?",
  "Nos lados e na parte superior da porta",
  "No telhado",
  "No chão do pátio",
  "O sinal ficava na entrada."
 ],
 [
  "Libertação e deserto",
  "Pão no deserto",
  [
   "exodo",
   "Êxodo",
   16,
   15
  ],
  "O que Moisés explicou sobre a substância que o povo encontrou?",
  "Era pão dado pelo Senhor",
  "Era semente para plantar",
  "Era sal vindo do mar",
  "O povo perguntou o que era."
 ],
 [
  "Libertação e deserto",
  "A rocha em Horebe",
  [
   "exodo",
   "Êxodo",
   17,
   6
  ],
  "O que Moisés deveria fazer para obter água?",
  "Ferir a rocha",
  "Cavar um poço junto ao acampamento",
  "Encher uma jarra com orvalho",
  "A instrução envolvia uma pedra."
 ],
 [
  "Libertação e deserto",
  "O conselho de Jetro",
  [
   "exodo",
   "Êxodo",
   18,
   21
  ],
  "Que tipo de pessoas Moisés deveria escolher para ajudá-lo?",
  "Pessoas capazes que temessem a Deus",
  "Apenas parentes mais velhos",
  "Somente guerreiros",
  "Jetro aconselhou repartir a responsabilidade."
 ],
 [
  "Libertação e deserto",
  "No Sinai",
  [
   "exodo",
   "Êxodo",
   20,
   12
  ],
  "A quem o mandamento manda honrar?",
  "Pai e mãe",
  "Rei e capitão",
  "Peregrinos e comerciantes",
  "O mandamento começa em casa."
 ],
 [
  "Libertação e deserto",
  "O bezerro de ouro",
  [
   "exodo",
   "Êxodo",
   32,
   4
  ],
  "Que figura Arão fez com o ouro?",
  "Um bezerro",
  "Um leão",
  "Uma águia",
  "Era a figura de um animal jovem."
 ],
 [
  "Libertação e deserto",
  "Frutos de Canaã",
  [
   "numeros",
   "Números",
   13,
   23
  ],
  "Que fruto foi levado em um cacho carregado por dois homens?",
  "Uvas",
  "Figos",
  "Romãs",
  "Dois homens carregaram o cacho numa vara."
 ],
 [
  "Libertação e deserto",
  "A serpente de bronze",
  [
   "numeros",
   "Números",
   21,
   9
  ],
  "O que fazia quem era mordido olhar para a serpente de bronze?",
  "Vivia",
  "Esquecia a viagem",
  "Voltava ao Egito",
  "O olhar era a resposta ao perigo."
 ],
 [
  "Libertação e deserto",
  "A jumenta de Balaão",
  [
   "numeros",
   "Números",
   22,
   28
  ],
  "O que Deus abriu para que o animal falasse?",
  "A boca da jumenta",
  "A porta de uma cidade",
  "Uma fenda no chão",
  "O animal interrompeu a viagem com palavras."
 ],
 [
  "Terra, juízes e reis",
  "Raabe protege os mensageiros",
  [
   "josue",
   "Josué",
   2,
   6
  ],
  "Onde Raabe escondeu os homens?",
  "No telhado, entre hastes de linho",
  "Num forno",
  "Numa caverna",
  "O esconderijo ficava acima da casa."
 ],
 [
  "Terra, juízes e reis",
  "As pedras do Jordão",
  [
   "josue",
   "Josué",
   4,
   6
  ],
  "Que pergunta as pedras levariam os filhos a fazer?",
  "O que significam estas pedras?",
  "Onde estão os rebanhos?",
  "Quem construiu o templo?",
  "As pedras ajudavam a contar a história aos filhos."
 ],
 [
  "Terra, juízes e reis",
  "As muralhas de Jericó",
  [
   "josue",
   "Josué",
   6,
   20
  ],
  "O que aconteceu à muralha quando o povo gritou?",
  "Caiu",
  "Foi coberta pela água",
  "Transformou-se em areia antes do grito",
  "O caminho para a cidade se abriu."
 ],
 [
  "Terra, juízes e reis",
  "Débora, profetisa e juíza",
  [
   "juizes",
   "Juízes",
   4,
   4
  ],
  "Quem julgava Israel nessa época?",
  "Débora",
  "Rute",
  "Miriã",
  "A passagem nomeia uma profetisa."
 ],
 [
  "Terra, juízes e reis",
  "O sinal de Gideão",
  [
   "juizes",
   "Juízes",
   6,
   37
  ],
  "Onde Gideão pediu que houvesse orvalho no primeiro sinal?",
  "Somente no velo de lã",
  "Somente na terra ao redor",
  "Na tenda de seu pai",
  "Ele pediu que a lã e a terra ficassem diferentes."
 ],
 [
  "Terra, juízes e reis",
  "Os trezentos de Gideão",
  [
   "juizes",
   "Juízes",
   7,
   7
  ],
  "Com quantos homens Deus disse que livraria Israel?",
  "Trezentos",
  "Três mil",
  "Setenta",
  "Era um grupo pequeno em relação ao inicial."
 ],
 [
  "Terra, juízes e reis",
  "O segredo de Sansão",
  [
   "juizes",
   "Juízes",
   16,
   17
  ],
  "O que Sansão disse que nunca havia passado por sua cabeça?",
  "Uma navalha",
  "Uma coroa",
  "Um véu",
  "A resposta se relacionava ao cabelo."
 ],
 [
  "Terra, juízes e reis",
  "Rute escolhe ficar",
  [
   "rute",
   "Rute",
   1,
   16
  ],
  "Com quem Rute decidiu continuar a viagem?",
  "Noemi",
  "Orfa",
  "Débora",
  "Ela decidiu acompanhar a sogra."
 ],
 [
  "Terra, juízes e reis",
  "Nos campos de Boaz",
  [
   "rute",
   "Rute",
   2,
   8
  ],
  "O que Boaz pediu a Rute?",
  "Que não fosse colher em outro campo",
  "Que retornasse para Moabe",
  "Que deixasse de colher",
  "Ele lhe ofereceu um lugar seguro para colher."
 ],
 [
  "Terra, juízes e reis",
  "Samuel ouve seu nome",
  [
   "1samuel",
   "1 Samuel",
   3,
   10
  ],
  "Como Samuel respondeu ao chamado?",
  "Pediu que o Senhor falasse, pois ouvia",
  "Disse que voltaria de manhã",
  "Foi falar com os soldados",
  "Ele se colocou na posição de escutar."
 ],
 [
  "Terra, juízes e reis",
  "A unção de Saul",
  [
   "1samuel",
   "1 Samuel",
   10,
   1
  ],
  "O que Samuel derramou sobre a cabeça de Saul?",
  "Azeite",
  "Água do Jordão",
  "Vinho",
  "O líquido vinha de um frasco."
 ],
 [
  "Terra, juízes e reis",
  "Davi é ungido",
  [
   "1samuel",
   "1 Samuel",
   16,
   13
  ],
  "Quem Samuel ungiu no meio de seus irmãos?",
  "Davi",
  "Jônatas",
  "Absalão",
  "O escolhido era filho de Jessé."
 ],
 [
  "Terra, juízes e reis",
  "Davi junto ao ribeiro",
  [
   "1samuel",
   "1 Samuel",
   17,
   40
  ],
  "Quantas pedras Davi escolheu?",
  "Cinco",
  "Três",
  "Doze",
  "O número está no relato da preparação."
 ],
 [
  "Terra, juízes e reis",
  "Na caverna com Saul",
  [
   "1samuel",
   "1 Samuel",
   24,
   4
  ],
  "O que Davi cortou sem Saul notar?",
  "A borda do manto de Saul",
  "A corda do arco",
  "A alça de um escudo",
  "Foi um pedaço da roupa."
 ],
 [
  "Terra, juízes e reis",
  "A arca chega a Jerusalém",
  [
   "2samuel",
   "2 Samuel",
   6,
   14
  ],
  "O que Davi fez diante do Senhor?",
  "Dançou com todas as forças",
  "Escreveu um decreto",
  "Chamou o exército",
  "A chegada da arca foi celebrada."
 ],
 [
  "Terra, juízes e reis",
  "O pedido de Salomão",
  [
   "1reis",
   "1 Reis",
   3,
   9
  ],
  "O que Salomão pediu para governar o povo?",
  "Um coração entendido para julgar",
  "Longa vida",
  "Riqueza sem medida",
  "O pedido tinha a ver com distinguir o bem do mal."
 ],
 [
  "Terra, juízes e reis",
  "A construção do templo",
  [
   "1reis",
   "1 Reis",
   6,
   1
  ],
  "Quem começou a construir a casa do Senhor?",
  "Salomão",
  "Saul",
  "Roboão",
  "O relato data a obra pelo ano do reinado."
 ],
 [
  "Profetas e retorno",
  "Elias junto ao ribeiro",
  [
   "1reis",
   "1 Reis",
   17,
   6
  ],
  "Que aves levavam alimento a Elias?",
  "Corvos",
  "Pombas",
  "Águias",
  "Elas traziam pão e carne."
 ],
 [
  "Profetas e retorno",
  "A farinha da viúva",
  [
   "1reis",
   "1 Reis",
   17,
   16
  ],
  "O que não faltou durante aqueles dias?",
  "Farinha e azeite",
  "Peixe e sal",
  "Leite e mel",
  "Os dois ingredientes estavam em recipientes na casa."
 ],
 [
  "Profetas e retorno",
  "O fogo no Carmelo",
  [
   "1reis",
   "1 Reis",
   18,
   38
  ],
  "O que consumiu o sacrifício, a lenha e as pedras?",
  "Fogo do Senhor",
  "Uma enchente",
  "Um vento forte",
  "Foi a resposta depois da oração."
 ],
 [
  "Profetas e retorno",
  "Elias e Eliseu se separam",
  [
   "2reis",
   "2 Reis",
   2,
   11
  ],
  "Por meio de que Elias subiu ao céu?",
  "Um redemoinho",
  "Uma escada de madeira",
  "Uma nuvem de chuva",
  "O carro de fogo apareceu, mas o texto especifica como Elias subiu."
 ],
 [
  "Profetas e retorno",
  "Naamã no Jordão",
  [
   "2reis",
   "2 Reis",
   5,
   14
  ],
  "Quantas vezes Naamã mergulhou?",
  "Sete",
  "Três",
  "Doze",
  "Ele seguiu a instrução dada pelo homem de Deus."
 ],
 [
  "Profetas e retorno",
  "O livro da Lei encontrado",
  [
   "2reis",
   "2 Reis",
   22,
   8
  ],
  "Quem disse a Safã que encontrou o livro?",
  "Hilquias",
  "Josias",
  "Jeremias",
  "Era o sacerdote que estava na casa do Senhor."
 ],
 [
  "Profetas e retorno",
  "O fundamento do novo templo",
  [
   "esdras",
   "Esdras",
   3,
   11
  ],
  "Por que o povo gritou de alegria?",
  "Porque o fundamento da casa do Senhor foi posto",
  "Porque encontrou as tábuas da Lei",
  "Porque acabou a construção dos muros",
  "A obra ainda estava no começo."
 ],
 [
  "Profetas e retorno",
  "Reconstruir Jerusalém",
  [
   "neemias",
   "Neemias",
   2,
   17
  ],
  "O que Neemias propôs reconstruir?",
  "O muro de Jerusalém",
  "O palácio de Susã",
  "A estrada para o Egito",
  "A cidade precisava recuperar sua proteção."
 ],
 [
  "Profetas e retorno",
  "Esdras lê para o povo",
  [
   "neemias",
   "Neemias",
   8,
   3
  ],
  "Por quanto tempo a leitura ocorreu?",
  "Da manhã até o meio-dia",
  "Da tarde até meia-noite",
  "Por toda uma semana sem pausa",
  "A passagem informa o começo e o fim do período."
 ],
 [
  "Profetas e retorno",
  "O jejum de Ester",
  [
   "esther",
   "Ester",
   4,
   16
  ],
  "Por quantos dias Ester pediu que jejuassem por ela?",
  "Três",
  "Sete",
  "Quarenta",
  "O pedido incluía noite e dia."
 ],
 [
  "Profetas e retorno",
  "Jó diante da perda",
  [
   "jo",
   "Jó",
   1,
   21
  ],
  "Como Jó reagiu às perdas nessa declaração?",
  "Bendisse o nome do Senhor",
  "Pediu para ser feito rei",
  "Culparia um vizinho",
  "A declaração termina com palavras de adoração."
 ],
 [
  "Profetas e retorno",
  "O chamado de Isaías",
  [
   "isaias",
   "Isaías",
   6,
   8
  ],
  "Como Isaías respondeu ao chamado?",
  "Eis-me aqui, envia-me",
  "Manda outro no meu lugar",
  "Voltarei amanhã",
  "Ele se ofereceu para ir."
 ],
 [
  "Profetas e retorno",
  "O oleiro",
  [
   "jeremias",
   "Jeremias",
   18,
   4
  ],
  "O que o oleiro fez quando o vaso se estragou?",
  "Fez outro vaso do mesmo barro",
  "Queimou a oficina",
  "Enterrou o barro",
  "Ele voltou a trabalhar com o material."
 ],
 [
  "Profetas e retorno",
  "O vale de ossos secos",
  [
   "ezequiel",
   "Ezequiel",
   37,
   7
  ],
  "O que aconteceu enquanto Ezequiel profetizava?",
  "Os ossos se juntaram",
  "Caiu água sobre o vale",
  "As montanhas se dividiram",
  "O profeta ouviu um ruído."
 ],
 [
  "Profetas e retorno",
  "A fornalha",
  [
   "daniel",
   "Daniel",
   3,
   25
  ],
  "Quantas pessoas o rei disse ver andando no fogo?",
  "Quatro",
  "Três",
  "Sete",
  "Ele viu uma a mais do que as lançadas inicialmente."
 ],
 [
  "Profetas e retorno",
  "Daniel na cova",
  [
   "daniel",
   "Daniel",
   6,
   22
  ],
  "O que o anjo fez pelos leões?",
  "Fechou a boca deles",
  "Levou-os para fora da cidade",
  "Fez todos dormirem",
  "Isso impediu que ferissem Daniel."
 ],
 [
  "Profetas e retorno",
  "Jonas e o grande peixe",
  [
   "jonas",
   "Jonas",
   1,
   17
  ],
  "Quanto tempo Jonas ficou no ventre do peixe?",
  "Três dias e três noites",
  "Uma noite",
  "Sete dias e sete noites",
  "O texto conta dias e noites."
 ],
 [
  "Profetas e retorno",
  "A resposta de Nínive",
  [
   "jonas",
   "Jonas",
   3,
   5
  ],
  "Como o povo reagiu à mensagem?",
  "Creu em Deus e proclamou jejum",
  "Expulsou Jonas de imediato",
  "Mudou o nome da cidade",
  "O povo respondeu com um gesto público."
 ],
 [
  "Vida e ensino de Jesus",
  "O anúncio a Maria",
  [
   "lucas",
   "Lucas",
   1,
   26
  ],
  "Qual anjo foi enviado a Nazaré?",
  "Gabriel",
  "Miguel",
  "Rafael",
  "A passagem cita o nome do mensageiro."
 ],
 [
  "Vida e ensino de Jesus",
  "O nascimento de Jesus",
  [
   "lucas",
   "Lucas",
   2,
   7
  ],
  "Onde Maria colocou o bebê?",
  "Numa manjedoura",
  "Num cesto no rio",
  "Num berço no palácio",
  "O lugar era usado para alimentar animais."
 ],
 [
  "Vida e ensino de Jesus",
  "A visita dos magos",
  [
   "mateus",
   "Mateus",
   2,
   11
  ],
  "Quais presentes foram oferecidos?",
  "Ouro, incenso e mirra",
  "Prata, trigo e vinho",
  "Linho, óleo e sal",
  "O trio mistura um metal e duas substâncias aromáticas."
 ],
 [
  "Vida e ensino de Jesus",
  "Jesus entre os mestres",
  [
   "lucas",
   "Lucas",
   2,
   46
  ],
  "Onde os pais encontraram Jesus?",
  "No templo",
  "No mercado",
  "Na casa de Isabel",
  "Ele estava ouvindo e fazendo perguntas."
 ],
 [
  "Vida e ensino de Jesus",
  "O batismo de Jesus",
  [
   "mateus",
   "Mateus",
   3,
   16
  ],
  "De que forma o Espírito desceu?",
  "Como pomba",
  "Como chama",
  "Como uma estrela",
  "A imagem é de uma ave."
 ],
 [
  "Vida e ensino de Jesus",
  "O jejum no deserto",
  [
   "mateus",
   "Mateus",
   4,
   2
  ],
  "Quanto tempo Jesus jejuou?",
  "Quarenta dias e quarenta noites",
  "Três dias",
  "Sete dias",
  "O relato conta dias e noites."
 ],
 [
  "Vida e ensino de Jesus",
  "O casamento em Caná",
  [
   "joao",
   "João",
   2,
   7
  ],
  "Com o que Jesus mandou encher as talhas?",
  "Água",
  "Azeite",
  "Vinho",
  "Os serventes as encheram até a borda."
 ],
 [
  "Vida e ensino de Jesus",
  "A visita de Nicodemos",
  [
   "joao",
   "João",
   3,
   2
  ],
  "Em que momento Nicodemos foi procurar Jesus?",
  "À noite",
  "Ao meio-dia",
  "Durante o amanhecer",
  "O encontro ocorreu fora das horas de luz."
 ],
 [
  "Vida e ensino de Jesus",
  "A mulher samaritana",
  [
   "joao",
   "João",
   4,
   7
  ],
  "O que Jesus pediu à mulher?",
  "Algo para beber",
  "Um pedaço de pão",
  "Um caminho para Jerusalém",
  "A conversa começou junto a um poço."
 ],
 [
  "Vida e ensino de Jesus",
  "A pesca abundante",
  [
   "lucas",
   "Lucas",
   5,
   4
  ],
  "O que Jesus pediu a Simão?",
  "Ir para águas mais fundas e lançar as redes",
  "Voltar à praia e vender os peixes",
  "Emprestar o barco aos mercadores",
  "O pedido envolvia voltar a pescar."
 ],
 [
  "Vida e ensino de Jesus",
  "Os pacificadores",
  [
   "mateus",
   "Mateus",
   5,
   9
  ],
  "Como seriam chamados os pacificadores?",
  "Filhos de Deus",
  "Mestres da Lei",
  "Reis de Israel",
  "A bem-aventurança usa uma imagem de família."
 ],
 [
  "Vida e ensino de Jesus",
  "Jesus acalma a tempestade",
  [
   "marcos",
   "Marcos",
   4,
   39
  ],
  "O que houve depois da ordem de Jesus?",
  "O vento cessou e houve bonança",
  "O barco chegou a Roma",
  "Os discípulos abriram as velas",
  "Depois da ordem, o ambiente mudou."
 ],
 [
  "Vida e ensino de Jesus",
  "A filha de Jairo",
  [
   "marcos",
   "Marcos",
   5,
   41
  ],
  "Que ordem Jesus deu à menina?",
  "Levanta-te",
  "Enche a talha",
  "Abre a janela",
  "A ordem é uma chamada para se erguer."
 ],
 [
  "Vida e ensino de Jesus",
  "Pães e peixes",
  [
   "joao",
   "João",
   6,
   9
  ],
  "Que alimento o menino tinha?",
  "Cinco pães de cevada e dois peixes",
  "Sete pães e um peixe",
  "Quatro pães e três peixes",
  "André descreveu as quantidades."
 ],
 [
  "Vida e ensino de Jesus",
  "Pedro sobre as águas",
  [
   "mateus",
   "Mateus",
   14,
   29
  ],
  "O que Pedro fez ao ouvir Vem?",
  "Saiu do barco e andou sobre as águas",
  "Voltou a remar sozinho",
  "Lançou uma rede",
  "Ele saiu do barco para ir ao encontro de Jesus."
 ],
 [
  "Vida e ensino de Jesus",
  "O bom samaritano",
  [
   "lucas",
   "Lucas",
   10,
   34
  ],
  "O que o samaritano fez com os ferimentos?",
  "Enfaixou-os, aplicando azeite e vinho",
  "Lavou-os apenas com água do rio",
  "Deixou-os sem cuidado",
  "Ele prestou ajuda concreta antes de levar o ferido."
 ],
 [
  "Vida e ensino de Jesus",
  "Maria escuta Jesus",
  [
   "lucas",
   "Lucas",
   10,
   39
  ],
  "O que Maria fez aos pés de Jesus?",
  "Escutou sua palavra",
  "Preparou alimento",
  "Saiu para buscar água",
  "A cena destaca a atenção ao ensino."
 ],
 [
  "Vida e ensino de Jesus",
  "O filho volta para casa",
  [
   "lucas",
   "Lucas",
   15,
   20
  ],
  "Como o pai recebeu o filho?",
  "Correu para abraçá-lo",
  "Mandou-o esperar do lado de fora",
  "Pediu que voltasse outro dia",
  "O pai o viu ainda de longe."
 ],
 [
  "Vida e ensino de Jesus",
  "Lázaro sai do túmulo",
  [
   "joao",
   "João",
   11,
   43
  ],
  "Quem Jesus chamou para fora?",
  "Lázaro",
  "Jairo",
  "Bartimeu",
  "Ele chamou o irmão de Marta e Maria."
 ],
 [
  "Vida e ensino de Jesus",
  "Zaqueu na árvore",
  [
   "lucas",
   "Lucas",
   19,
   4
  ],
  "Por que Zaqueu subiu na árvore?",
  "Para ver Jesus passar",
  "Para colher frutos para os discípulos",
  "Para fugir da chuva",
  "Ele queria enxergar acima da multidão."
 ],
 [
  "Vida e ensino de Jesus",
  "A entrada em Jerusalém",
  [
   "mateus",
   "Mateus",
   21,
   9
  ],
  "O que as multidões gritavam?",
  "Hosana ao Filho de Davi",
  "Viva o rei Herodes",
  "Quem nos dará água?",
  "A expressão era uma aclamação."
 ],
 [
  "Vida e ensino de Jesus",
  "Jesus lava os pés",
  [
   "joao",
   "João",
   13,
   5
  ],
  "De quem Jesus lavou os pés?",
  "Dos discípulos",
  "Dos guardas",
  "Dos mercadores",
  "O gesto aconteceu durante a refeição."
 ],
 [
  "Vida e ensino de Jesus",
  "O pão na ceia",
  [
   "lucas",
   "Lucas",
   22,
   19
  ],
  "O que Jesus pediu aos discípulos que fizessem em memória dele?",
  "Repetissem o gesto com o pão",
  "Construíssem um altar",
  "Voltassem a Belém",
  "O pedido acompanha a partilha."
 ],
 [
  "Vida e ensino de Jesus",
  "A oração no jardim",
  [
   "lucas",
   "Lucas",
   22,
   42
  ],
  "Que vontade Jesus pediu que fosse feita?",
  "A do Pai",
  "A dos discípulos",
  "A de Pilatos",
  "A oração termina com entrega."
 ],
 [
  "Vida e ensino de Jesus",
  "Pedro e o canto do galo",
  [
   "mateus",
   "Mateus",
   26,
   75
  ],
  "Como Pedro reagiu ao lembrar as palavras de Jesus?",
  "Chorou amargamente",
  "Saiu rindo",
  "Chamou João para conversar",
  "A lembrança o entristeceu."
 ],
 [
  "Vida e ensino de Jesus",
  "As últimas palavras na cruz",
  [
   "joao",
   "João",
   19,
   30
  ],
  "O que Jesus disse antes de entregar o espírito?",
  "Está consumado",
  "Vinde após mim",
  "Talita cumi",
  "A frase indica conclusão."
 ],
 [
  "Vida e ensino de Jesus",
  "A notícia no túmulo",
  [
   "lucas",
   "Lucas",
   24,
   6
  ],
  "Que notícia foi dada às mulheres?",
  "Jesus ressuscitou",
  "O túmulo seria aberto depois",
  "O corpo voltaria para Nazaré",
  "A mensagem explica por que o túmulo estava vazio."
 ],
 [
  "Vida e ensino de Jesus",
  "No caminho de Emaús",
  [
   "lucas",
   "Lucas",
   24,
   31
  ],
  "O que aconteceu quando os olhos dos discípulos se abriram?",
  "Reconheceram Jesus",
  "Deixaram de lembrar a viagem",
  "Foram imediatamente ao templo",
  "O reconhecimento ocorre à mesa."
 ],
 [
  "Vida e ensino de Jesus",
  "Tomé reconhece Jesus",
  [
   "joao",
   "João",
   20,
   28
  ],
  "Como Tomé se dirigiu a Jesus?",
  "Senhor meu e Deus meu",
  "Mestre de Nazaré apenas",
  "Filho de José",
  "Sua resposta é uma confissão de fé."
 ],
 [
  "Igreja e esperança",
  "A ascensão",
  [
   "atos",
   "Atos",
   1,
   9
  ],
  "O que encobriu Jesus da vista dos discípulos?",
  "Uma nuvem",
  "Uma cortina",
  "Uma montanha",
  "Os discípulos olhavam enquanto ele subia."
 ],
 [
  "Igreja e esperança",
  "O dia de Pentecostes",
  [
   "atos",
   "Atos",
   2,
   3
  ],
  "O que apareceu sobre os presentes?",
  "Línguas como de fogo",
  "Pombas em círculos",
  "Ramos de oliveira",
  "O sinal foi comparado ao fogo."
 ],
 [
  "Igreja e esperança",
  "À porta do templo",
  [
   "atos",
   "Atos",
   3,
   6
  ],
  "O que Pedro pediu que o homem fizesse em nome de Jesus?",
  "Levantasse e andasse",
  "Entrasse no barco",
  "Chamasse os sacerdotes",
  "Pedro disse que não tinha prata nem ouro."
 ],
 [
  "Igreja e esperança",
  "Serviço à comunidade",
  [
   "atos",
   "Atos",
   6,
   5
  ],
  "Quem é descrito como cheio de fé e do Espírito Santo?",
  "Estêvão",
  "Herodes",
  "Festo",
  "Ele foi um dos escolhidos para servir."
 ],
 [
  "Igreja e esperança",
  "Filipe e o viajante",
  [
   "atos",
   "Atos",
   8,
   30
  ],
  "Qual profeta o viajante estava lendo?",
  "Isaías",
  "Amós",
  "Ageu",
  "Filipe ouviu a leitura junto ao carro."
 ],
 [
  "Igreja e esperança",
  "No caminho de Damasco",
  [
   "atos",
   "Atos",
   9,
   4
  ],
  "Que pergunta Saulo ouviu?",
  "Saulo, por que me persegues?",
  "Saulo, onde está teu irmão?",
  "Saulo, para onde viajas?",
  "A pergunta confrontou a perseguição."
 ],
 [
  "Igreja e esperança",
  "Pedro e os mensageiros",
  [
   "atos",
   "Atos",
   10,
   19
  ],
  "Quantos homens procuravam Pedro?",
  "Três",
  "Dois",
  "Doze",
  "O Espírito avisou Pedro antes do encontro."
 ],
 [
  "Igreja e esperança",
  "Pedro sai da prisão",
  [
   "atos",
   "Atos",
   12,
   7
  ],
  "O que caiu das mãos de Pedro?",
  "As correntes",
  "As chaves da cela",
  "As moedas",
  "O anjo o acordou e mandou levantar."
 ],
 [
  "Igreja e esperança",
  "Enviados de Antioquia",
  [
   "atos",
   "Atos",
   13,
   2
  ],
  "Quem foi separado para a obra?",
  "Barnabé e Saulo",
  "Pedro e João",
  "Filipe e Estêvão",
  "A dupla é nomeada em meio à oração e ao jejum."
 ],
 [
  "Igreja e esperança",
  "Cânticos na prisão",
  [
   "atos",
   "Atos",
   16,
   25
  ],
  "O que Paulo e Silas faziam perto da meia-noite?",
  "Oravam e cantavam",
  "Escreviam uma carta",
  "Dormiam junto à porta",
  "Os presos podiam ouvi-los."
 ],
 [
  "Igreja e esperança",
  "Os ouvintes de Bereia",
  [
   "atos",
   "Atos",
   17,
   11
  ],
  "O que os bereanos faziam diariamente?",
  "Examinavam as Escrituras",
  "Voltavam a Atenas",
  "Distribuíam moedas",
  "Eles verificavam se o ensino correspondia ao texto."
 ],
 [
  "Igreja e esperança",
  "O naufrágio",
  [
   "atos",
   "Atos",
   27,
   44
  ],
  "Como chegaram à terra os que não nadavam?",
  "Em tábuas ou pedaços do navio",
  "Em dois barcos intactos",
  "Pela ponte de um porto",
  "Eles usaram partes da embarcação."
 ],
 [
  "Igreja e esperança",
  "Acolhidos em Malta",
  [
   "atos",
   "Atos",
   28,
   2
  ],
  "O que os habitantes fizeram por causa do frio e da chuva?",
  "Acenderam uma fogueira e os acolheram",
  "Mandaram o grupo navegar de volta",
  "Levaram todos a um palácio",
  "O gesto ofereceu calor e acolhimento."
 ],
 [
  "Igreja e esperança",
  "João em Patmos",
  [
   "apocalipse",
   "Apocalipse",
   1,
   9
  ],
  "Em que ilha João estava?",
  "Patmos",
  "Malta",
  "Chipre",
  "O nome da ilha aparece na apresentação de João."
 ],
 [
  "Igreja e esperança",
  "A Nova Jerusalém",
  [
   "apocalipse",
   "Apocalipse",
   21,
   2
  ],
  "O que João viu descer do céu?",
  "A cidade santa, a Nova Jerusalém",
  "Um templo de bronze",
  "Uma torre de tijolos",
  "A cidade é comparada a uma noiva preparada."
 ]
];
const orderEpisodes = {"A primeira luz":[["Escuridão sobre o abismo","Deus diz: Haja luz","Deus separa luz e trevas"],[2,0,1],[[1,2],[1,3],[1,4]]],"O novo nome de Jacó":[["Jacó fica sozinho à noite","Jacó recebe o nome Israel","Jacó chama o lugar Peniel"],[1,2,0],[[32,24],[32,28],[32,30]]],"José se revela":[["José pede que os outros saiam","José revela sua identidade","José pede que tragam o pai"],[2,0,1],[[45,1],[45,4],[45,9]]],"A sarça ardente":[["Moisés vê a sarça em chamas","Deus chama Moisés pelo nome","Deus pede que tire as sandálias"],[1,2,0],[[3,2],[3,4],[3,5]]],"O sinal nas portas":[["Escolher o cordeiro","Marcar as entradas com sangue","Comer com pressa"],[2,0,1],[[12,3],[12,7],[12,11]]],"O pedido de Salomão":[["Deus pergunta o que Salomão deseja","Salomão pede entendimento","Deus se agrada do pedido"],[1,2,0],[[3,5],[3,9],[3,10]]],"O jejum de Ester":[["Mardoqueu pede que Ester interceda","Ester pede um jejum","Ester se apresenta diante do rei"],[2,1,0],[[4,8],[4,16],[5,1]]],"O casamento em Caná":[["O vinho acaba","Jesus manda encher as talhas","O mestre-sala prova a bebida"],[2,0,1],[[2,3],[2,7],[2,9]]],"O bom samaritano":[["O homem é ferido no caminho","O samaritano trata os ferimentos","O samaritano paga ao hospedeiro"],[1,2,0],[[10,30],[10,34],[10,35]]],"Lázaro sai do túmulo":[["Jesus pede que tirem a pedra","Jesus chama Lázaro para fora","Lázaro sai envolto em faixas"],[2,0,1],[[11,39],[11,43],[11,44]]],"Os ouvintes de Bereia":[["Paulo e Silas são enviados a Bereia","Os bereanos examinam as Escrituras","Muitos dos ouvintes creem"],[2,0,1],[[17,10],[17,11],[17,12]]]};
const matchingEpisodes = {"O cesto no rio":[["Preparou o cesto para proteger o menino","Observou o que aconteceria","Viu o cesto e mandou buscá-lo"],["Mãe do menino","Irmã do menino","Filha do faraó"],[1,2,0],[[2,3],[2,4],[2,5]]],"Débora, profetisa e juíza":[["Julgava Israel","Recebeu o chamado para reunir tropas"],["Débora","Baraque"],[1,0],[[4,4],[4,6]]],"A filha de Jairo":[["Pediu socorro por sua filha","Disse à menina que se levantasse"],["Jairo","Jesus"],[1,0],[[5,23],[5,41]]],"Enviados de Antioquia":[["Foram separados para a obra","Mandou separar os enviados"],["Barnabé e Saulo","Espírito Santo"],[1,0],[[13,2]]]};
for (const [region, name, ref, question, answer, distractorA, distractorB, hint] of campaignEpisodes) {
    const [book,label,chapter,verse] = ref;
    const [mode, prompt, options, solution, spots, related, explanation] = (() => {
        const order = orderEpisodes[name];
        const matching = matchingEpisodes[name];
        if (order || matching) {
            const [labels] = order || matching;
            const [indices, links] = (order || matching).slice(-2);
            return [order ? 'Ordem dos acontecimentos' : 'Ligue as histórias',
                order ? 'Organize os acontecimentos na ordem do relato.' : 'Associe cada ação à pessoa ou ao grupo correspondente.',
                indices.map(i=>['item-'+i,labels[i]]), labels.map((_,i)=>'item-'+i),
                matching?.[1].map((item,i)=>['spot-'+i,item]), links,
                order ? labels.join(' → ') + '.' : matching[1].map((item,i)=>item + ' — ' + labels[i]).join('. ') + '.'];
        }
        const choices = [['certa',answer],['a',distractorA],['b',distractorB]];
        const shift = (chapter + verse) % choices.length;
        return ['Descubra na passagem',question,choices.slice(shift).concat(choices.slice(0,shift)),
            'certa',null,[], 'Resposta: ' + answer + '. ' + hint];
    })();
    missions.push({
        key:book+'-'+chapter+'-'+verse, region, name, mode, cover:book,
        art:name==='O cesto no rio' ? 'moises-cesto' : undefined,
        intro:question, prompt, hint, options, solution, spots, ref,
        extra:related.filter(([c,v])=>c!==chapter||v!==verse).map(([c,v])=>[book,label,c,v]), explanation
    });
}
