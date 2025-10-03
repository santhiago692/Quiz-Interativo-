// --- 1. Dados e Estado do Quiz ---
const allQuestions = [
    {
        type: 'multiple',
        question: 'O que significa a sigla DOM em Desenvolvimento Web?',
        correctAnswer: 'Document Object Model',
        options: ['Data Object Marker', 'Document Organization Model', 'Design Order Module', 'Document Object Model', 'Digital Operation Manager']
    },
    {
        type: 'split',
        question: 'Qual propriedade CSS é ideal para centralizar um bloco horizontalmente?',
        correctAnswer: 'margin: 0 auto;',
        options: ['text-align: center;', 'margin: 0 auto;']
    },
    {
        type: 'multiple',
        question: 'Qual método JavaScript é usado para adicionar um novo elemento ao DOM?',
        correctAnswer: 'appendChild()',
        options: ['getElement()', 'addChild()', 'append()', 'insertNode()', 'appendChild()']
    },
    {
        type: 'split',
        question: 'Qual é o sistema de tipagem do JavaScript?',
        correctAnswer: 'Tipagem Fraca e Dinâmica',
        options: ['Tipagem Forte e Estática', 'Tipagem Fraca e Dinâmica']
    },
    {
        type: 'multiple',
        question: 'Qual é o principal papel do Babel no ecossistema JavaScript?',
        correctAnswer: 'Transformar código JS moderno em código compatível com navegadores mais antigos.',
        options: [
            'Gerenciar pacotes e dependências (como o npm).',
            'Otimizar imagens e assets web.',
            'Transformar código JS moderno em código compatível com navegadores mais antigos.',
            'Compilar CSS em JS para frameworks.',
            'Ferramenta de testes unitários.'
        ]
    },
    {
        type: 'split',
        question: 'Em CSS Grid, qual valor define que um item deve ocupar o espaço restante na linha ou coluna?',
        correctAnswer: '1fr',
        options: ['auto', '1fr']
    },
    {
        type: 'multiple',
        question: 'Qual o atributo HTML5 que melhora a acessibilidade, descrevendo o conteúdo de uma imagem?',
        correctAnswer: 'alt',
        options: ['src', 'link', 'aria-label', 'alt', 'data-img']
    }
];

// Variáveis de Estado
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswerElement = null;

// Referências da DOM
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextButton = document.getElementById('next-button');
const questionCounter = document.getElementById('question-counter');
const resultModal = document.getElementById('result-modal');
const finalScore = document.getElementById('final-score');
const performanceMessage = document.getElementById('performance-message');
const restartButton = document.getElementById('restart-button');

// --- 2. Funções de Randomização ---

/**
 * Algoritmo Fisher-Yates para embaralhar um array.
 * @param {Array} array 
 */
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

/**
 * Seleciona 5 perguntas randômicas e as embaralha.
 */
function selectRandomQuestions() {
    // Cria uma cópia para não alterar o array original
    const shuffled = [...allQuestions]; 
    shuffleArray(shuffled); 
    // Seleciona as primeiras 5 perguntas
    currentQuestions = shuffled.slice(0, 5); 
}

// --- 3. Lógica do Quiz ---

/**
 * Carrega a pergunta atual na interface.
 */
function loadQuestion() {
    // Desabilita o botão "Próxima"
    nextButton.disabled = true;
    nextButton.textContent = 'Confirmar Resposta';
    selectedAnswerElement = null;

    if (currentQuestionIndex >= currentQuestions.length) {
        // Se todas as 5 perguntas foram feitas, mostra os resultados
        showResults();
        return;
    }

    const questionData = currentQuestions[currentQuestionIndex];

    // Atualiza o contador
    questionCounter.textContent = `Pergunta ${currentQuestionIndex + 1} de ${currentQuestions.length}`;
    
    // Atualiza o texto da pergunta
    questionText.textContent = questionData.question;
    
    // Embaralha as opções antes de exibir
    shuffleArray(questionData.options);

    // Limpa as opções anteriores
    optionsContainer.innerHTML = ''; 

    // Cria e insere as novas opções na DOM
    questionData.options.forEach(option => {
        const optionElement = document.createElement('div');
        optionElement.textContent = option;
        
        // Aplica classe CSS de acordo com o tipo de pergunta
        optionElement.classList.add('option');
        if (questionData.type === 'split') {
            optionElement.classList.add('split-option');
        }

        // Adiciona o evento de clique
        optionElement.addEventListener('click', () => selectAnswer(optionElement));
        
        optionsContainer.appendChild(optionElement);
    });
}

/**
 * Manipula a seleção da resposta pelo usuário.
 * @param {HTMLElement} element O elemento da opção clicada.
 */
function selectAnswer(element) {
    // Se já havia uma resposta selecionada, remove a classe 'selected'
    if (selectedAnswerElement) {
        selectedAnswerElement.classList.remove('selected');
    }
    
    // Marca o novo elemento selecionado
    selectedAnswerElement = element;
    selectedAnswerElement.classList.add('selected');
    
    // Habilita o botão "Próxima"
    nextButton.disabled = false;
}

/**
 * Verifica a resposta selecionada, atualiza o score e dá feedback visual.
 */
function checkAnswer() {
    if (!selectedAnswerElement) return; // Não faz nada se nada foi selecionado

    const questionData = currentQuestions[currentQuestionIndex];
    const userAnswer = selectedAnswerElement.textContent;
    const isCorrect = (userAnswer === questionData.correctAnswer);

    // Feedback visual para o usuário
    Array.from(optionsContainer.children).forEach(opt => {
        // Desativa cliques em todas as opções
        opt.style.pointerEvents = 'none'; 
        
        // Marca a opção correta e incorreta
        if (opt.textContent === questionData.correctAnswer) {
            opt.classList.add('correct');
        } else if (opt === selectedAnswerElement) {
            opt.classList.add('incorrect');
        }
    });

    if (isCorrect) {
        score++;
    }

    // Prepara o botão para ir para a próxima pergunta/resultado
    nextButton.textContent = (currentQuestionIndex < 4) ? 'Próxima Pergunta' : 'Ver Resultado';
    // O botão já está habilitado da função 'selectAnswer'
}

/**
 * Avança para a próxima pergunta.
 */
function nextQuestion() {
    // 1. Se o botão for "Confirmar Resposta", chama checkAnswer e para.
    if (nextButton.textContent.startsWith('Confirmar')) {
        checkAnswer();
        return; 
    }

    // 2. Se o botão for "Próxima Pergunta" ou "Ver Resultado", avança.
    currentQuestionIndex++;
    loadQuestion();
}

/**
 * Exibe o modal de resultados e reproduz som se o desempenho for bom.
 */
function showResults() {
    const finalScoreValue = score;
    finalScore.textContent = finalScoreValue;
    
    const performance = finalScoreValue / currentQuestions.length; // Desempenho (0 a 1)
    
    // Define a mensagem e verifica o áudio
    if (performance > 0.5) { // Desempenho > 50%
        performanceMessage.textContent = 'Parabéns! Excelente desempenho em Desenvolvimento Web!';
        // Tenta reproduzir o som
        try {
            const successAudio = new Audio('./audio/success.mp3'); 
            successAudio.play();
        } catch (e) {
            console.warn("Áudio de sucesso não pode ser reproduzido. Certifique-se de que 'audio/success.mp3' existe.", e);
        }
    } else {
        performanceMessage.textContent = 'Bom esforço! Revise os conceitos de Web Dev e tente novamente.';
    }

    // Esconde a área principal e mostra o modal
    document.getElementById('question-area').classList.add('hidden');
    questionCounter.classList.add('hidden');
    resultModal.classList.remove('hidden');
}


/**
 * Inicializa ou reinicia o Quiz.
 */
function initQuiz() {
    // Reseta o estado
    score = 0;
    currentQuestionIndex = 0;
    
    // Reset da interface
    resultModal.classList.add('hidden');
    document.getElementById('question-area').classList.remove('hidden');
    questionCounter.classList.remove('hidden');
    optionsContainer.innerHTML = '';
    questionText.textContent = 'Clique em "Iniciar Quiz" para começar.';
    nextButton.textContent = 'Iniciar Quiz';
    nextButton.disabled = false;
    questionCounter.textContent = `Quiz: 0 de 5`;

    // Carrega as perguntas (será feito no primeiro clique do botão)
    selectRandomQuestions();
}

// --- 4. Event Listeners ---
nextButton.addEventListener('click', nextQuestion);
restartButton.addEventListener('click', initQuiz);

// Inicializa a aplicação ao carregar a página
document.addEventListener('DOMContentLoaded', initQuiz);

/*
 * NOTA: O primeiro clique em #next-button (que está com "Iniciar Quiz") 
 * chama nextQuestion(), que incrementa o index para 0 e carrega a 1ª pergunta.
 */