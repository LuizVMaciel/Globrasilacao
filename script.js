const limitesMundo = [[-62, -180], [84, 180]];

const mapa = L.map('mapa', {
    center: [20, 10],
    zoom: 1.48,
    minZoom: 1.48,
    maxZoom: 6,
    maxBounds: limitesMundo,
    maxBoundsViscosity: 1.0,
    zoomControl: false
});

L.control.zoom({ position: 'topright' }).addTo(mapa);
const camadaDados = L.layerGroup().addTo(mapa);

let secaoAtual = 'comercial';

function ativarBotao(idBotao) {
    document.querySelectorAll('#menu-topo button').forEach(btn => btn.classList.remove('ativo'));
    const botao = document.getElementById(idBotao);
    if (botao) {
        botao.classList.add('ativo');
    }
}

const paisesComercial = {
    "CHN": { nome: "China", descricao: "Embora os primeiros contatos diplomáticos e comerciais tenham acontecido no século XIX, uma transformação radical ocorreu após a entrada chinesa na OMC (Organização Mundial do Comércio) em 2001. Em 2009, a China ultrapassou os Estados Unidos como o maior parceiro comercial do Brasil. Hoje, essa relação sustenta os superávits da balança comercial brasileira por meio da compra maciça de soja, minério de ferro, petróleo e proteínas, enquanto o capital chinês financia e opera grandes projetos de infraestrutura elétrica, portos, telecomunicações e fábricas de veículos elétricos no território nacional." },
    "USA": { nome: "Estados Unidos", descricao: "Desde a independência brasileira e o ciclo do café no século XIX, os EUA consolidaram-se como o principal comprador de produtos manufaturados brasileiros e o maior investidor estrangeiro direto acumulado no país. Na realidade atual, essa relação vai muito além das commodities: os estadunidenses são os principais parceiros no comércio de bens de alto valor agregado (como aeronaves da Embraer, motores e combustíveis refinados), além de dominarem os fluxos de serviços digitais, computação em nuvem e capital financeiro." },
    "ARG": { nome: "Argentina", descricao: "A relação evoluiu de rivalidades geopolíticas históricas na Bacia do Prata para uma profunda integração a partir da redemocratização nos anos 1980 e da criação do Mercosul em 1991. Atualmente, a Argentina é o principal destino das exportações industriais brasileiras, funcionando como uma extensão da cadeia produtiva nacional — especialmente no setor automotivo, em que peças e veículos cruzam a fronteira continuamente sob acordos de comércio administrado." },
    "NLD": { nome: "Países Baixos", descricao: "Com raízes históricas que passam pela ocupação do Nordeste no século XVII (que impulsionou técnicas açucareiras e redes comerciais atlânticas), a relação contemporânea é essencialmente logística e financeira. Hoje, o Porto de Roterdã atua como o principal hub de entrada e redistribuição das exportações agrícolas e minerais brasileiras para toda a União Europeia, além de o país sediar holdings que canalizam bilhões de dólares em investimentos para o Brasil." },
    "ESP": { nome: "Espanha", descricao: "Após séculos de disputas territoriais na América do Sul, a Espanha se tornou um ator econômico central no Brasil durante a década de 1990, aproveitando o programa de privatizações e a abertura econômica. Na atualidade, conglomerados espanhóis detêm fatias estratégicas da infraestrutura cotidiana do brasileiro, liderando setores vitais como telecomunicações, geração e distribuição de energia elétrica e o sistema bancário privado." },
    "ARE": { nome: "Emirados Árabes Unidos", descricao: "Com relações comerciais formalizadas a partir dos anos 1970 e aceleradas pela ascensão de Dubai e Abu Dhabi como centros financeiros e logísticos globais nas últimas duas décadas, o país tornou-se a principal porta de entrada e redistribuição dos produtos brasileiros no Oriente Médio. Hoje, além de absorver grandes volumes de proteína animal, açúcar e minérios do Brasil, os fundos soberanos emiradenses (como a Mubadala) detêm investimentos bilionários em ativos estratégicos brasileiros, abrangendo portos, refinarias, ferrovias, rodovias e empresas de tecnologia." },
    "SAU": { nome: "Arábia Saudita", descricao: "A aproximação comercial ganhou tração na década de 1970, durante as crises do petróleo, quando o Brasil buscou garantir o fornecimento energético do Oriente Médio em troca de produtos agrícolas e serviços de engenharia. Atualmente, a Arábia Saudita é o principal parceiro comercial do Brasil na região, destacando-se como um dos maiores compradores globais de carne de frango e bovina brasileira certificada (halal), além de atuar como um investidor estratégico por meio de seu fundo soberano (PIF) em projetos brasileiros de infraestrutura, agronegócio e transição energética." },
    "RUS": { nome: "Rússia", descricao: "Com relações comerciais intermitentes desde o Império e a era soviética, o comércio bilateral ganhou caráter estrutural nas últimas duas décadas devido à expansão do agronegócio brasileiro. Atualmente, a Rússia é um fornecedor crítico e quase insubstituível de fertilizantes (potássio, nitrogênio e fósforo) para as lavouras do Brasil, tornando a segurança alimentar e a produtividade agrícola brasileira diretamente dependentes da estabilidade desse fluxo comercial." },
    "MEX": { nome: "México", descricao: "As duas maiores economias da América Latina estreitaram laços comerciais a partir da criação da ALADI e dos acordos automotivos bilaterais nos anos 2000. Hoje, o México funciona como um parceiro industrial complementar, absorvendo veículos, autopeças, produtos químicos e aço brasileiros, ao mesmo tempo em que grandes grupos mexicanos operam marcas líderes nos setores de alimentos, bebidas e telecomunicações no Brasil." },
    "PRY": { nome: "Paraguai", descricao: "Historicamente marcada pela Guerra do Paraguai no século XIX e posterior reaproximação diplomática no século XX, a relação comercial transformou-se radicalmente com a assinatura do Tratado de Itaipu (1973) e a criação do Mercosul (1991). Na realidade atual, o Paraguai é um elo vital na segurança energética brasileira, compartilhando a gestão da Usina Hidrelétrica de Itaipu, que abastece grande parte do Centro-Sul do Brasil e funciona como uma extensão industrial por meio da Lei de Maquila, integrando cadeias produtivas têxteis, plásticas e de autopeças entre os dois países." },
    "BOL": { nome: "Bolívia", descricao: "Embora os laços comerciais tenham sido historicamente limitados pela barreira geográfica dos Andes e do Pantanal, a integração se tornou estrutural no final da década de 1990 com a inauguração do Gasoduto Bolívia-Brasil (Gasbol). Hoje, essa infraestrutura energética garante o fornecimento contínuo de gás natural que movimenta grande parte do parque industrial e termoelétrico das regiões Sul e Sudeste do Brasil, enquanto o mercado boliviano absorve volumes significativos de produtos manufaturados, máquinas e alimentos industrializados brasileiros." },
    "TWN": { nome: "Taiwan", descricao: "Com a rápida industrialização e especialização tecnológica taiwanesa a partir da década de 1980, a ilha se consolidou como uma fornecedora indispensável nas cadeias globais de valor que abastecem a indústria nacional. Na atualidade, Taiwan é a principal origem dos semicondutores, circuitos integrados e componentes eletrônicos avançados utilizados nas fábricas brasileiras, tornando a produção local de automóveis, eletrodomésticos, telecomunicações e equipamentos médicos diretamente dependente da estabilidade comercial com o mercado taiwanês." },
    "SGP": { nome: "Singapura", descricao: "A partir de sua transformação em uma potência portuária e financeira no final do século XX, Singapura se tornou a principal ponte comercial e logística entre o Brasil e o Sudeste Asiático. Atualmente, o país atua tanto como um grande hub financeiro por onde transitam capitais e contratos de commodities brasileiras para toda a Ásia quanto como operador direto da infraestrutura logística no Brasil com grupos singapurenses administrando terminais portuários estratégicos, como no Porto de Santos, e plataformas de petróleo offshore." }
};

const paisesCultural = {
    "PRT": { nome: "Portugal", descricao: "Como metrópole colonizadora entre 1500 e 1822, Portugal lançou as fundações institucionais, linguísticas e religiosas do país, seguidas por grandes ondas de imigração voluntária nos séculos XIX e XX. Esse legado define hoje a unidade linguística de um território continental, a arquitetura histórica das cidades, o calendário de festas populares (como as festas juninas) e a base da culinária nacional, mantendo uma troca cultural contínua na música, e na literatura lusófona." },
    "ITA": { nome: "Itália", descricao: "Entre o final do século XIX e as primeiras décadas do século XX, mais de 1,5 milhão de italianos imigraram para o Brasil para substituir a mão de obra escravizada nas fazendas de café e colonizar o Sul. Hoje, essa influência molda o cotidiano de milhões de brasileiros por meio da gastronomia (massas, pizzas, vinhos), dos sotaques regionais (como o paulistano e o talian na Serra Gaúcha), do vocabulário urbano e da arquitetura residencial." },
    "USA": { nome: "Estados Unidos", descricao: "A influência cultural estadunidense se intensificou a partir da política da 'Boa Vizinhança' na Segunda Guerra Mundial e consolidou-se com a globalização midiática. No Brasil atual, os EUA exercem hegemonia no consumo de entretenimento (cinema, plataformas de streaming, música pop, hip-hop e esportes como a NBA e a NFL), além de incorporarem constantemente anglicismos ao vocabulário corporativo e juvenil." },
    "JPN": { nome: "Japão", descricao: "Iniciada em 1908 com a chegada do navio Kasato Maru, a imigração japonesa formou no Brasil a maior população nipo-descendente fora do Japão. Na sociedade contemporânea, a cultura japonesa está plenamente integrada ao dia a dia brasileiro, desde a popularização maciça da culinária (sushi, temaki, lámen) e das artes marciais (judô, jiu-jítsu) até o consumo fervoroso de animes, mangás e cultura pop asiática pelos jovens." },
    "LBN": { nome: "Líbano", descricao: "A imigração libanesa iniciou-se de forma expressiva no final do século XIX, impulsionada pela crise do Império Otomano e pela visita de Dom Pedro II à região, estabelecendo uma das maiores diásporas libanesas do mundo no Brasil. Atualmente, a cultura libanesa está profundamente enraizada no cotidiano brasileiro por meio da gastronomia (com pratos como esfiha, quibe, charuto de folha de uva e homus totalmente incorporados à dieta nacional), além de forte atuação na literatura, na medicina e na vida pública." },
    "SYR": { nome: "Síria", descricao: "Paralelamente aos libaneses, dezenas de milhares de imigrantes sírios desembarcaram no Brasil entre o final do século XIX e meados do século XX, atuando inicialmente no comércio itinerante e fundando importantes instituições comunitárias e hospitais de referência (como o Sírio-Libanês). Na sociedade contemporânea, sua contribuição vai desde a popularização de doces árabes e temperos na culinária urbana até a preservação de tradições familiares, clubes sociais e arquitetura histórica no centro de grandes metrópoles como São Paulo." },
    "FRA": { nome: "França", descricao: "Desde a chegada da Missão Artística Francesa em 1816, a França foi o grande modelo de civilidade, estética e erudição para as elites brasileiras até meados do século XX. Hoje, essa herança permanece visível na arquitetura eclética dos centros históricos do Rio de Janeiro e São Paulo, na tradição da alta gastronomia, na moda, na literatura e na forte presença do pensamento filosófico e sociológico francês nas universidades brasileiras." },
    "KOR": { nome: "Coreia do Sul", descricao: "Embora a imigração coreana tenha começado nos anos 1960 com foco no setor têxtil em São Paulo, o grande impacto cultural ocorreu na última década por meio da Hallyu (Onda Coreana). Atualmente, a Coreia do Sul exerce enorme influência sobre a juventude brasileira através da música (K-pop), das séries de televisão (doramas), do cinema premiado e da indústria de cosméticos (K-beauty)." },
    "POL": { nome: "Polônia", descricao: "A partir da década de 1870, ondas sucessivas de imigrantes poloneses chegaram ao Brasil fugindo da dominação estrangeira e da escassez de terras na Europa, estabelecendo colônias agrícolas sobretudo no Paraná, Santa Catarina e Rio Grande do Sul. Hoje, mantêm viva uma identidade cultural marcante na Região Sul por meio da arquitetura tradicional em madeira encaixada, da culinária típica (como o pierogi), de festivais folclóricos e do uso preservado da língua polonesa em comunidades rurais." },
    "UKR": { nome: "Ucrânia", descricao: "Iniciada no final do século XIX (especialmente a partir de 1891), a imigração ucraniana concentrou-se fortemente no interior do Paraná (como em Prudentópolis), formando a maior comunidade ucraniana da América Latina. Na atualidade, essa presença enriquece o mosaico cultural brasileiro por meio das igrejas católicas de rito bizantino com suas cúpulas características, da arte milenar da pintura de ovos (pêssankas), dos bordados tradicionais e de grupos de dança folclórica reconhecidos nacionalmente." },
    "VEN": { nome: "Venezuela", descricao: "Protagonista do maior fluxo migratório recente recebido pelo Brasil (intensificado a partir de 2015 devido à crise socioeconômica no país vizinho), com centenas de milhares de cidadãos integrados em todos os estados brasileiros. Na realidade atual, os venezuelanos contribuem diretamente para a diversificação cultural e linguística do país, difundindo o espanhol caribenho no cotidiano urbano, introduzindo pratos típicos (como as arepas e cachapas) e ampliando o intercâmbio musical e esportivo (como no beisebol)." },
    "HTI": { nome: "Haiti", descricao: "A partir do terremoto de 2010 e da missão de paz liderada pelo Brasil (MINUSTAH), dezenas de milhares de haitianos migraram para o território brasileiro em busca de reconstrução de vida e trabalho. Hoje, essa comunidade consolida uma contribuição cultural contemporânea relevante nas cidades do Sul, Sudeste e Norte, trazendo o idioma crioulo haitiano, manifestações artísticas vibrantes, ritmos musicais caribenhos e fortalecendo os laços históricos e de solidariedade afro-diaspórica no país." },
    "AGO": { nome: "Angola", descricao: "Entre os séculos XVI e XIX, Angola foi a principal região de origem de africanos escravizados trazidos ao Brasil, estabelecendo uma conexão profunda entre os dois lados do Atlântico Sul. Na realidade atual, essa herança banta é a espinha dorsal da cultura popular brasileira: está presente na estrutura rítmica do samba, na prática da capoeira, nas tradições do Candomblé Angola e em centenas de palavras incorporadas ao vocabulário cotidiano do português falado no Brasil." },
    "COD": { nome: "República Democrática do Congo", descricao: "Entre os séculos XVI e XIX, o território do antigo Reino do Congo (que abrangia grande parte do oeste da atual RDC) foi uma das principais origens de povos bantos trazidos ao Sudeste e Nordeste do Brasil. Atualmente, essa herança cultural e organizacional permanece viva nas festas de Congada, nos cortejos do Maracatu em Pernambuco, nas irmandades religiosas negras (como as de Nossa Senhora do Rosário) e na memória histórica da formação social dos quilombos brasileiros." },
    "MOZ": { nome: "Moçambique", descricao: "Especialmente no século XIX, com o deslocamento do tráfico atlântico para a costa oriental africana, milhares de moçambicanos desembarcaram no Sudeste brasileiro (sobretudo no Rio de Janeiro e em Minas Gerais). Atualmente, essa herança sobrevive nas tradições musicais de percussão, nos cantos de trabalho rural e na forte irmandade cultural contemporânea entre artistas e escritores dos dois países." },
    "NGA": { nome: "Nigéria", descricao: "No final do século XVIII e início do século XIX, o ciclo da Costa da Mina trouxe grande contingente de povos iorubás (nagôs) para a Bahia. Esse grupo preservou e sistematizou tradições religiosas e culturais que hoje definem a identidade baiana e nacional, estruturando o Candomblé Queto, a culinária à base de azeite de dendê (acarajé, vatapá), a estética das baianas e o culto aos orixás difundido por todo o país." },
    "BEN": { nome: "Benin", descricao: "Centro do antigo Reino do Daomé, o Benin foi o berço dos povos jejes (fon e ewe) trazidos ao Brasil entre os séculos XVIII e XIX. Atualmente, sua marca cultural é fundamental na religiosidade afro-brasileira por meio do Candomblé Jeje na Bahia e do Tambor de Mina no Maranhão, além de ter legado técnicas tradicionais de fundição de metais e artesanato." },
    "GHA": { nome: "Gana", descricao: "A partir da chamada Costa do Ouro, povos como os achântis e fântis foram trazidos ao Brasil durante o ciclo da mineração e da lavoura açucareira nos séculos XVII e XVIII. Hoje, sua herança reflete-se nas técnicas tradicionais de ourivesaria afro-brasileira, nas tradições musicais de percussão e nas práticas religiosas preservadas nos terreiros mais antigos do Nordeste." },
    "GNB": { nome: "Guiné-Bissau", descricao: "Como um dos primeiros entrepostos comerciais portugueses na costa ocidental africana a partir do século XVI (região dos Rios da Guiné), enviou importantes contingentes iniciais de africanos para o Nordeste brasileiro, especialmente para Pernambuco e Maranhão. Na cultura atual, esse legado histórico manifesta-se nas raízes mais antigas das danças dramáticas populares nordestinas, na tradição oral, na culinária regional baseada no arroz e no fortalecimento contemporâneo do intercâmbio acadêmico e artístico lusófono." },
    "CPV": { nome: "Cabo Verde", descricao: "Ponto estratégico fundamental na rota marítima do Atlântico desde o século XVI, o arquipélago serviu como elo de transição linguística e cultural entre a África, a Europa e o Brasil, além de registrar fluxos migratórios contínuos ao longo dos séculos XIX e XX. Hoje, sua influência reflete nas afinidades musicais entre a morna cabo-verdiana e o samba-canção brasileiro, na literatura lusófona compartilhada e na presença de comunidades cabo-verdianas integradas em cidades portuárias e universitárias brasileiras." },
    "SEN": { nome: "Senegal", descricao: "Origem de povos islamizados da região da Senegâmbia (como os mandingas e uolofes) trazidos ao Brasil entre os séculos XVIII e XIX, muitos dos quais possuíam elevado grau de instrução e domínio da escrita árabe. Na realidade atual, essa herança destaca-se na história da resistência intelectual negra no Brasil (como os movimentos liderados pelos malês na Bahia), nas técnicas tradicionais de criação de gado no sertão nordestino e nos laços culturais contemporâneos promovidos pela diáspora senegalesa nas grandes cidades brasileiras." },
    "MLI": { nome: "Mali", descricao: "Coração dos antigos impérios sudaneses e berço de povos mandingas e fulas trazidos ao Nordeste brasileiro durante o período colonial e imperial, que carregavam consigo sofisticadas tradições urbanas, comerciais e religiosas islâmicas. Hoje, a marca cultural malinesa permanece presente na memória das irmandades e levantes urbanos baianos do século XIX, no uso tradicional de amuletos (como os patuás ou bolsas de mandinga incorporados ao sincretismo religioso) e na música percussiva de raiz oeste-africana." }
};

const paisesMetodologico = {
    "DEU": { nome: "Alemanha", descricao: "Com a chegada de grandes indústrias químicas, mecânicas e automotivas alemãs a partir da década de 1950, difundiu-se no Brasil uma cultura organizacional focada na precisão técnica e na engenharia de processos. Na prática atual, a influência alemã reflete-se na rigidez das normas técnicas industriais, na gestão ambiental corporativa e na inspiração para o sistema brasileiro de ensino técnico profissionalizante (como o SENAI), que integra a formação de mão de obra às necessidades das fábricas." },
    "JPN": { nome: "Japão", descricao: "Na década de 1980, diante da necessidade de modernizar o parque industrial brasileiro para competir no mercado global, as empresas nacionais adotaram massivamente o Sistema Toyota de Produção (Toyotismo). Atualmente, ferramentas organizacionais japonesas como Kaizen (melhoria contínua), 5S, Kanban, Just-in-Time e Gestão da Qualidade Total (TQC) são padrões operacionais obrigatórios em fábricas, hospitais e escritórios em todo o Brasil." },
    "USA": { nome: "Estados Unidos", descricao: "A partir da industrialização da década de 1930 e da instalação de multinacionais automobilísticas e de bens de consumo, os EUA introduziram no Brasil a Administração Científica (Taylorismo) e a produção em massa (Fordismo). Hoje, o modelo estadunidense define a gestão empresarial brasileira por meio da estrutura de MBAs, da governança corporativa voltada para acionistas, do marketing moderno e das metodologias ágeis (Scrum, Lean Startup) utilizadas pelas empresas de tecnologia." },
    "FRA": { nome: "França", descricao: "No início do século XX, a criação dos primeiros cursos de administração e a organização das grandes empresas estatais e privadas brasileiras beberam diretamente da Teoria Clássica da Administração do engenheiro francês Henri Fayol. Esse modelo estruturou a cultura organizacional tradicional no Brasil, definindo o desenho dos organogramas, a departamentalização funcional, a cadeia de comando hierárquica e as cinco funções clássicas do gestor (prever, organizar, comandar, coordenar e controlar)." },
    "PRT": { nome: "Portugal", descricao: "Durante três séculos de administração colonial e na estruturação do Estado imperial, Portugal implantou no Brasil a tradição jurídica romano-germânica (Civil Law) e a organização burocrática cartorial. No ambiente de negócios atual, essa herança molda diretamente a forma como as empresas brasileiras se constituem, registram contratos, lidam com a conformidade tributária e regulatória e estruturam seus departamentos jurídicos." },
    "GBR": { nome: "Reino Unido", descricao: "Desde a instalação das primeiras companhias ferroviárias, bancos e seguradoras britânicas no século XIX, o Reino Unido trouxe ao Brasil as bases da organização corporativa moderna. Hoje, esse legado sustenta a arquitetura institucional do mercado de capitais brasileiro, manifestando-se nos padrões de contabilidade gerencial, na auditoria independente, na estruturação de sociedades anônimas e nas práticas de controle financeiro e prestação de contas." },
    "CHE": { nome: "Suíça", descricao: "A partir da instalação de grandes multinacionais suíças no Brasil ao longo do século XX, especialmente nos setores farmacêutico, químico, alimentício e de engenharia de precisão, difundiu no ambiente corporativo nacional uma cultura rigorosa de controle de qualidade, rastreabilidade e pesquisa e desenvolvimento (P&D). Na realidade atual, a Suíça serve como referência organizacional para empresas brasileiras na implementação de sistemas avançados de gestão de riscos corporativos, boas práticas de fabricação (BPF) na indústria farmacêutica e alimentícia, governança financeira conservadora e protocolos globais de sustentabilidade empresarial (ESG)." },
    "SWE": { nome: "Suécia", descricao: "Desde o final do século XIX e, sobretudo, ao longo do século XX, com a chegada de grandes conglomerados industriais suecos ao Brasil nas áreas de telecomunicações (Ericsson), eletrodomésticos (Electrolux), rolamentos e mecânica de precisão (SKF), caminhões pesados (Scania e Volvo) e papel e celulose, a Suécia introduziu uma cultura organizacional marcada pela engenharia de alta confiabilidade, descentralização decisória e cooperação industrial. Na realidade atual, o modelo sueco influencia as empresas brasileiras por meio de metodologias de gestão menos hierarquizadas e mais colaborativas, programas pioneiros de segurança no trabalho e ergonomia fabril, processos sustentáveis de economia circular na indústria florestal e a integração estreita entre inovação corporativa e pesquisa tecnológica (a chamada 'hélice tríplice' entre empresas, universidades e governo)." },
    "AUS": { nome: "Austrália", descricao: "Nas últimas décadas, com a consolidação de ambas as nações como potências globais na extração de recursos naturais e no agronegócio de larga escala, se intensificou o intercâmbio técnico entre empresas australianas e brasileiras. Atualmente, a Austrália é a principal referência metodológica para as mineradoras e empresas de engenharia no Brasil na gestão rigorosa de segurança operacional, automação remota de operações pesadas, monitoramento ambiental de barragens e certificação internacional de reservas minerais e projetos de energia limpa." },
    "CHL": { nome: "Chile", descricao: "A partir das profundas reformas econômicas e institucionais chilenas nas décadas de 1970 e 1980 e com a posterior expansão de grandes grupos varejistas, aéreos e de celulose chilenos no mercado brasileiro, o país tornou-se um laboratório de gestão eficiente na América Latina. Na prática empresarial atual, o Chile influencia o Brasil na modelagem financeira de concessões de infraestrutura e parcerias público-privadas (PPPs), na profissionalização da gestão de fundos de pensão e na eficiência logística e operacional de grandes redes varejistas e florestais." }
};

function abrirModalPorSecao(feature) {
    const id = feature.id;
    let dados = null;
    let tituloSecao = "";

    if (secaoAtual === 'comercial' && paisesComercial[id]) {
        dados = paisesComercial[id];
        tituloSecao = "Contribuição Comercial";
    } else if (secaoAtual === 'cultural' && paisesCultural[id]) {
        dados = paisesCultural[id];
        tituloSecao = "Contribuição Cultural";
    } else if (secaoAtual === 'metodologico' && paisesMetodologico[id]) {
        dados = paisesMetodologico[id];
        tituloSecao = "Contribuição Metodológica";
    }

    if (!dados) return;

    document.getElementById('modal-titulo').innerText = dados.nome;
    document.getElementById('modal-conteudo').innerHTML = `
        <div class="modal-grupo modal-descricao">
            <h4>${tituloSecao}</h4>
            <p style="font-weight: normal; margin-top: 4px;">${dados.descricao}</p>
        </div>
    `;
    document.getElementById('modal-overlay').style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modal-overlay').style.display = 'none';
}

function fecharModalFora(event) {
    if (event.target.id === 'modal-overlay') {
        fecharModal();
    }
}

let geoJsonPaises = null;

async function inicializarMapa() {
    try {
        const resposta = await fetch('https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json');
        geoJsonPaises = await resposta.json();
        mostrarComercial();
    } catch (erro) {
        console.error('Erro ao carregar o GeoJSON:', erro);
    }
}

function desenharMapaComFiltro(listaDestaque, corDestaque) {
    if (!geoJsonPaises) return;
    camadaDados.clearLayers();

    L.geoJSON(geoJsonPaises, {
        style: function(feature) {
            const id = feature.id;
            const estaDestacado = Boolean(listaDestaque && listaDestaque[id]);

            return {
                fillColor: estaDestacado ? corDestaque : '#cbd5e1',
                weight: 1,
                opacity: 1,
                color: '#94a3b8',
                fillOpacity: estaDestacado ? 0.85 : 0.3
            };
        },
        onEachFeature: function(feature, layer) {
            const id = feature.id;
            const estaDestacado = Boolean(listaDestaque && listaDestaque[id]);

            if (!estaDestacado) return;

            layer.on('click', function() {
                abrirModalPorSecao(feature);
            });

            layer.on({
                mouseover: function(e) {
                    e.target.setStyle({ weight: 2.5, color: '#0f172a', fillOpacity: 0.95 });
                    e.target.bringToFront();
                },
                mouseout: function(e) {
                    e.target.setStyle({
                        weight: 1,
                        color: '#94a3b8',
                        fillOpacity: 0.85
                    });
                }
            });
        }
    }).addTo(camadaDados);
}

function mostrarComercial() {
    secaoAtual = 'comercial';
    ativarBotao('btn-importacao');
    desenharMapaComFiltro(paisesComercial, '#f59e0b');
}

function mostrarCultural() {
    secaoAtual = 'cultural';
    ativarBotao('btn-imigracao');
    desenharMapaComFiltro(paisesCultural, '#10b981');
}

function mostrarMetodologico() {
    secaoAtual = 'metodologico';
    ativarBotao('btn-porcentagem');
    desenharMapaComFiltro(paisesMetodologico, '#8b5cf6');
}

inicializarMapa();
