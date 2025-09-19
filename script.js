document.addEventListener('DOMContentLoaded', function() {
    var flashcard = document.getElementById('flashcard');
    var questionNumberEl = document.querySelector('.question-number');
    var questionTextEl = document.querySelector('.question-text');
    var questionImageEl = document.querySelector('.question-image');
    var answerTextEl = document.querySelector('.answer-text');
    var nextBtn = document.getElementById('next-btn');
    var prevBtn = document.getElementById('prev-btn');

    var currentCardIndex = 0;

    var cards = [{
            question: '1) A célula é considerada uma unidade viva. De que maneira a vida pode ser explicada em nível celular?',
            answer: 'A vida pode ser explicada em nível celular através da capacidade da célula de realizar todas as funções essenciais de um ser vivo, como nutrição, crescimento, reprodução, diferenciação, resposta a estímulos e metabolismo.'
        },
        {
            question: '2) Qual é o critério usado para classificar as células em procariontes e eucariontes?',
            answer: 'O critério de classificação é a presença ou ausência de um núcleo definido e de organelas membranosas. Células eucariontes possuem núcleo e organelas, enquanto as procariontes não.'
        },
        {
            question: '3) Quais são os componentes do microscópio de luz e para que servem?',
            answer: 'O microscópio de luz é composto por uma fonte de luz, lentes (objetivas e oculares) para ampliação da imagem, um condensador para concentrar a luz, uma platina para suporte da lâmina e parafusos de ajuste (macro e micrométrico) para focar a amostra.'
        },
        {
            question: '4) Quais são os fatores que contribuem para determinar a morfologia celular?',
            answer: 'A morfologia celular é determinada por fatores como a função da célula, as interações com outras células e o citoesqueleto, que fornece suporte e forma.'
        },
        {
            question: '5) Dê exemplos de formas de células e relacione-as com a atividade funcional.',
            answer: 'Exemplos incluem: neurônios, com prolongamentos longos para condução de impulsos nervosos; células musculares, alongadas para contração; e glóbulos vermelhos, bicôncavos para otimizar o transporte de oxigênio.'
        },
        {
            question: '6) Qual é a constituição da membrana celular?',
            answer: 'A membrana celular é constituída principalmente por uma bicamada de fosfolipídios, proteínas integrais e periféricas, e carboidratos, que formam o glicocálix na face externa.'
        },
        {
            question: '7) Quais são os tipos de transporte pela membrana?',
            answer: 'Os tipos de transporte pela membrana incluem: transporte passivo (difusão simples, difusão facilitada e osmose) e transporte ativo (bomba iônica) e transporte em massa (endocitose e exocitose).'
        },
        {
            question: '8) Como é denominado o transporte envolvido com a entrada de material na célula? E aquele envolvido com a saída?',
            answer: 'A entrada de material na célula é chamada de endocitose (fagocitose e pinocitose). A saída de material é chamada de exocitose.'
        },
        {
            question: '9) Compare pinocitose e fagocitose.',
            answer: 'Ambos são tipos de endocitose. A pinocitose é a ingestão de líquidos e pequenas partículas, formando pequenas vesículas. A fagocitose é a ingestão de partículas grandes e sólidas, como bactérias e detritos, formando grandes vesículas chamadas fagossomos.'
        },
        {
            question: '10) O que é o glicocálix? Quais são suas funções?',
            answer: 'O glicocálix é uma camada de carboidratos presente na superfície externa da membrana plasmática. Suas funções incluem proteção, reconhecimento celular, adesão celular e reconhecimento de moléculas sinalizadoras.'
        },
        {
            question: '11) Relacionando com os seus constituintes, qual é a importância da membrana celular?',
            answer: 'A membrana celular é importante por sua permeabilidade seletiva, que permite controlar o que entra e sai da célula, mantendo o ambiente interno estável. Os seus constituintes (fosfolipídios e proteínas) possibilitam essa seletividade e as interações com o meio externo.'
        },
        {
            question: '12) Quais são as moléculas que atravessam mais fácil e rapidamente a membrana?',
            answer: 'Moléculas pequenas e apolares (lipossolúveis), como gases (O2 e CO2), e moléculas pequenas e polares sem carga, como a água, atravessam a membrana mais fácil e rapidamente.'
        },
        {
            question: '13) Explique o processo de vesiculação possível para substâncias específicas, que tenham atuação rápida dentro da célula.',
            answer: 'A vesiculação para substâncias específicas é a endocitose mediada por receptores. A célula utiliza proteínas receptoras na membrana para se ligar a substâncias específicas, formando uma vesícula que transporta a substância rapidamente para o interior da célula. Este processo é utilizado para a captação de hormônios e colesterol, por exemplo.'
        },
        {
            question: '14) (Adaptado de PUC-SP-2003) No interior da célula, o ATP produzido em um processo (I) é utilizado na síntese de enzimas digestivas (II) e no mecanismo de digestão de partículas fagocitadas (III). Indique as organelas I, II e III, e explique a correlação entre elas.',
            answer: 'A organela I é a mitocôndria, responsável pela produção de ATP. A organela II é o Retículo Endoplasmático Rugoso (RER) e os ribossomos, onde as enzimas digestivas são sintetizadas. A organela III é o lisossomo, responsável pela digestão de partículas fagocitadas. A correlação é que a mitocôndria (I) produz a energia (ATP) necessária para o RER (II) sintetizar as enzimas que serão usadas pelo lisossomo (III) no processo de digestão celular.'
        },
        {
            question: '15) O que são proteínas integrais e periféricas?',
            answer: 'Proteínas integrais são aquelas que se inserem na bicamada de fosfolipídios da membrana, podendo atravessá-la totalmente (transmembrana). Proteínas periféricas estão localizadas na superfície da membrana, ligadas a ela de forma não covalente.'
        },
        {
            question: '16) A fotomicrografia abaixo mostra uma organela importante para o metabolismo celular. A respeito desta organela, explique: Qual a correlação possível entre a função da organela e o funcionamento celular? Qual teoria explica o surgimento desta organela?',
            image: 'mitocondria.jpg',
            answer: 'A imagem mostra uma mitocôndria. Sua função é a respiração celular, que produz a maior parte do ATP (energia) para a célula. Essa energia é essencial para todas as atividades celulares, como transporte ativo, síntese de proteínas e movimento. A teoria que explica o surgimento desta organela é a Teoria da Endossimbiose, que sugere que as mitocôndrias evoluíram de bactérias aeróbicas que foram englobadas por células hospedeiras, estabelecendo uma relação simbiótica.'
        },
        {
            question: '17) (Fatec-1996) "A silicose é uma doença muito comum em trabalhadores que lidam com amianto. Um dos componentes do amianto é a sílica... As células dos alvéolos pulmonares afetadas por estes cristais acabam sofrendo autólise". Explique o papel dos lisossomos nesse processo.',
            answer: 'Os lisossomos contêm enzimas digestivas que, quando liberadas no citoplasma, causam a autodestruição da célula (autólise). No caso da silicose, a ingestão dos cristais de sílica pelos macrófagos alveolares danifica as membranas dos lisossomos, liberando as enzimas para o citoplasma, o que leva à morte da célula por autólise.'
        },
        {
            question: '18) (Mack-2003) O colágeno é uma proteína existente sob a pele. A sequência de organelas envolvidas respectivamente na produção, transporte e secreção dessa proteína é: a)ribossomos, retículo endoplasmático e complexo de golgi; b)complexo de golgi, lisossomos e retículo endoplasmático; c)centríolos, retículo endoplasmático e fagossomo; d)lisossomos, retículo endoplasmático e complexo de golgi; e)ribossomo, complexo de golgi e lisossomos',
            answer: 'A resposta correta é a alternativa A. Justificativa: A síntese de proteínas, como o colágeno, começa nos ribossomos do retículo endoplasmático rugoso. Em seguida, a proteína é transportada dentro do retículo endoplasmático e, por fim, processada, empacotada e secretada pelo complexo de Golgi.'
        },
        {
            question: '19) Quais as vantagens da existência de organelas para a função celular?',
            answer: 'As organelas permitem a compartimentalização da célula, o que possibilita a realização de reações metabólicas distintas em diferentes locais, sem que elas interfiram umas nas outras. Isso aumenta a eficiência do metabolismo celular.'
        },
        {
            question: '20) Que relação há entre as funções das organelas e a estrutura (composição e organização) e as propriedades da membrana celular? Dê exemplos.',
            answer: 'As organelas são delimitadas por membranas que compartilham a mesma estrutura da membrana plasmática (bicamada fosfolipídica). A membrana celular e as membranas das organelas permitem a permeabilidade seletiva, isolando os ambientes internos das organelas. Exemplo: a membrana do lisossomo mantém o pH ácido e as enzimas digestivas em seu interior, prevenindo a autodigestão da célula.'
        },
        {
            question: '21) Qual o destino das proteínas que são sintetizadas no RER?',
            answer: 'As proteínas sintetizadas no Retículo Endoplasmático Rugoso (RER) são destinadas a serem secretadas para fora da célula, inseridas na membrana plasmática, ou a serem transportadas para outras organelas, como o Complexo de Golgi, lisossomos ou peroxissomos.'
        },
        {
            question: '22) Que tipos de lipídios são sintetizados no REL?',
            answer: 'No Retículo Endoplasmático Liso (REL), são sintetizados lipídios como fosfolipídios, colesterol e hormônios esteroides.'
        },
        {
            question: '23) Qual o destino dos lipídios sintetizados no REL?',
            answer: 'Os lipídios sintetizados no REL podem ter vários destinos: ser incorporados à própria membrana do REL, serem transportados para outras organelas ou para a membrana plasmática, ou serem secretados para fora da célula.'
        },
        {
            question: '24) Que correlação pode ser feita entre o REL e os peroxissomos?',
            answer: 'O REL e os peroxissomos estão correlacionados na desintoxicação celular. O REL é responsável pela inativação de toxinas e drogas, e os peroxissomos contêm enzimas (como a catalase) que neutralizam o peróxido de hidrogênio (H2O2), uma substância tóxica produzida em reações metabólicas.'
        },
        {
            question: '25) (Adaptado de SEDUC/SP, 2025) Com relação aos diferentes mecanismos de transporte através da membrana, afirma-se que: A) a difusão simples depende do uso de ATP para ocorrer B) a osmose é um tipo de transporte ativo de íons C) o transporte ativo exige proteínas de canal e gasto de energia D) a bomba iônica age a favor do gradiente de concentração E) a difusão facilitada transporta substâncias contra o gradiente de concentração. Justifique',
            answer: 'A alternativa correta é a C. Justificativa: O transporte ativo move substâncias contra o gradiente de concentração, o que exige o uso de energia (ATP). A bomba de sódio-potássio, um exemplo de transporte ativo, utiliza proteínas transportadoras para mover os íons.'
        },
        {
            question: '26) (FUVEST SP/1999/2ª Fase) O esquema a seguir representa um corte de célula acinosa do pâncreas, observado ao microscópio eletrônico de transmissão. a) Identifique as estruturas apontadas pelas setas A, B, e C, e indique suas respectivas funções no metabolismo celular. b) Por meio da ordenação das letras indicadoras das estruturas celulares, mostre o caminho percorrido pelas enzimas componentes do suco pancreático desde seu local de síntese até sua secreção pela célula acinosa.',
            image: 'celula_acinosa.png',
            answer: 'a) A - Retículo Endoplasmático Rugoso (RER): síntese e modificação de proteínas de exportação ou de membrana. B - Mitocôndria: respiração celular e produção de ATP (energia). C - Complexo de Golgi: processamento, empacotamento e secreção de substâncias. b) O caminho percorrido pelas enzimas é: do local de síntese (A - Retículo Endoplasmático Rugoso), para o processamento e empacotamento (C - Complexo de Golgi), e finalmente para a secreção (D).'
        },
        {
            question: '27) (UDESC SC/2006/Julho) Na maioria dos organismos multicelulares, __ organizadas(os) em __ são _. Muitos deles interagem para realizar funções específicas e formam os ___. A alternativa que preenche corretamente, e em sequência, as lacunas da afirmativa acima é: a) as células - tecidos - órgãos b) os tecidos - sistemas - órgãos c) as células - órgãos - sistemas d) as organelas citoplasmáticas - tecidos - indivíduos e) os tecidos órgãos - complexos orgânicos',
            answer: 'A alternativa correta é a letra A. O preenchimento correto é: "Na maioria dos organismos multicelulares, *as células* organizadas(os) em *tecidos* formam *órgãos*. Muitos deles interagem para realizar funções específicas e formam os *sistemas*."'
        },
        {
            question: '28) (UFRRJ/2000/Janeiro) A membrana basal das células tireoideanas tem a capacidade específica de bombear iodeto para o interior da célula. Isto é chamado de sequestro de iodeto. Na glândula normal, a bomba de iodeto é capaz de concentrar o iodeto até cerca de 30 vezes sua concentração no sangue. Quando a glândula tireoide está em sua atividade máxima, a proporção entre as concentrações pode chegar a um valor de até 250 vezes. (...) O retículo endoplasmático e o complexo de golgi sintetizam e secretam para dentro dos folículos uma grande molécula glicoprotéica chamada de tireoglobulina. A partir da análise do texto e da figura, responda às questões propostas. a) Que tipo de transporte é utilizado para manter as concentrações altas de iodeto no interior da célula? b) De que forma o retículo endoplasmático rugoso e o complexo de Golgi participam na produção de tireoglobulina?',
            image: 'celulas_tireoideanas.png',
            answer: 'a) O transporte utilizado é o transporte ativo, pois as células mantêm uma concentração de iodeto muito mais alta do que a concentração no sangue, o que exige gasto de energia (ATP) para mover os íons contra o seu gradiente de concentração. b) O retículo endoplasmático rugoso (RER) sintetiza a tireoglobulina, que é uma glicoproteína. O complexo de Golgi processa, modifica e empacota essa molécula em vesículas para secreção.'
        },
        {
            question: '29) (UFF RJ/2007/1ª Fase) "Podem-se obter informações a respeito do estado fisiológico da célula através da análise do seu aspecto morfológico". Na observação da foto, feita através do microscópio eletrônico de transmissão, observa-se a presença do retículo endoplasmático liso e do complexo de Golgi bem desenvolvidos. Com base nessas características, pode-se afirmar que essa célula está sintetizando, em maior quantidade, as seguintes moléculas: a) fosfolipídios, colesterol e hormônios esteroides b) proteínas, enzimas e hormônios proteicos c) proteínas, enzimas e hormônios esteroides d) lipídios, hormônios esteroides e hormônios proteicos e) fosfolipídios, colágeno e hormônios sexuais',
            image: 'citoplasma.jpg',
            answer: 'A alternativa correta é a A. Justificativa: O Retículo Endoplasmático Liso (REL) é a principal organela para a síntese de lipídios, incluindo fosfolipídios, colesterol e hormônios esteroides. O Complexo de Golgi, bem desenvolvido, também participa do processamento e transporte dessas substâncias.'
        },
        {
            question: '30) Explique a importância da bomba de H+ para a função do lisossomo.',
            answer: 'A bomba de H+ (prótons) é essencial para a função do lisossomo, pois ela bombeia íons H+ para o seu interior, o que mantém o pH interno do lisossomo ácido (em torno de 4.5-5.0). Este pH baixo é o ideal para a ativação das enzimas digestivas (hidrolases ácidas) presentes no lisossomo, permitindo a digestão de macromoléculas.'
        },
        {
            question: '31) Por que um macrófago ativado (pronto para a fagocitose) apresenta Golgi desenvolvido?',
            answer: 'Um macrófago ativado apresenta o Complexo de Golgi desenvolvido porque, após a fagocitose, ele precisa sintetizar e empacotar enzimas hidrolíticas para formar novos lisossomos. Essas enzimas, que são cruciais para a digestão das partículas fagocitadas, são processadas e empacotadas no Complexo de Golgi antes de serem liberadas como lisossomos.'
        },
        {
            question: '32) O conceito de "mosaico fluido" de uma membrana plasmática refere-se à mistura de elementos polares e apolares presentes nela. Indique e explique a função destes componentes.',
            answer: 'A afirmação está incorreta. O conceito de "mosaico fluido" refere-se à composição da membrana plasmática por fosfolipídios e proteínas que se movem lateralmente. Os componentes da membrana são: fosfolipídios (que formam a bicamada fluida), proteínas (que atuam no transporte, sinalização e adesão), colesterol (que regula a fluidez) e carboidratos (que formam o glicocálix para reconhecimento e proteção).'
        },
        {
            question: '33) Ainda sobre a membrana plasmática, explique a correlação possível entre os componentes citados acima e o sistema de endomembranas.',
            answer: 'A correlação entre a membrana plasmática e o sistema de endomembranas (como o retículo endoplasmático e o complexo de Golgi) é que eles trabalham juntos na síntese, modificação e transporte de proteínas e lipídios. As vesículas formadas a partir do sistema de endomembranas transportam esses componentes para a membrana plasmática, permitindo seu crescimento e renovação.'
        },
        {
            question: '34) Explique a formação do lisossomo como organela digestora.',
            answer: 'Os lisossomos são formados no Complexo de Golgi. Eles se originam de vesículas que brotam da face trans do Golgi e contêm as enzimas digestivas (hidrolases ácidas) que foram sintetizadas no Retículo Endoplasmático Rugoso (RER) e processadas no próprio Golgi.'
        },
        {
            question: '35) Analise a seguinte afirmação: "A entrada de O2 do meio extracelular para o meio intracelular é um processo dependente de ATP." Indique a veracidade da frase, justificando sua resposta.',
            answer: 'A frase é falsa. A entrada de O2 na célula ocorre por difusão simples, um tipo de transporte passivo que não consome energia (ATP). O oxigênio se move a favor do seu gradiente de concentração, da área de maior concentração (meio extracelular) para a de menor concentração (meio intracelular).'
        },
    ];

    var images = {
        '16': 'mitocondria.jpg',
        '26': 'celula_acinosa.png',
        '28': 'celulas_tireoideanas.png',
        '29': 'citoplasma.jpg',
    };

    function updateCardContent() {
        var card = cards[currentCardIndex];
        var questionNumber = currentCardIndex + 1;
        var imageFile = images[questionNumber.toString()];

        questionNumberEl.textContent = questionNumber + ')';
        questionTextEl.textContent = card.question.substring(card.question.indexOf(')') + 1).trim();
        answerTextEl.textContent = card.answer;

        if (imageFile) {
            questionImageEl.src = imageFile;
            questionImageEl.style.display = 'block';
        } else {
            questionImageEl.src = '';
            questionImageEl.style.display = 'none';
        }

        flashcard.classList.remove('is-flipped');
    }

    flashcard.addEventListener('click', function() {
        flashcard.classList.toggle('is-flipped');
    });

    nextBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        if (currentCardIndex < cards.length - 1) {
            currentCardIndex++;
        } else {
            currentCardIndex = 0;
        }
        updateCardContent();
    });

    prevBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        if (currentCardIndex > 0) {
            currentCardIndex--;
        } else {
            currentCardIndex = cards.length - 1;
        }
        updateCardContent();
    });

    updateCardContent();
});