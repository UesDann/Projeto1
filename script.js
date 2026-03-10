let listaPerguntas = []; // Array que guardará as perguntas restantes
let perguntaAtual = null;
let bloqueado = false; // Impede múltiplos cliques na mesma resposta

document.addEventListener("DOMContentLoaded", () => {
    inicializarQuiz();
});

function inicializarQuiz() {
    fetch('perguntas.json')
        .then(res => res.json())
        .then(data => {
            listaPerguntas = [...data]; // Copia os dados para o nosso array de controle
            proximaPergunta();
        })
        .catch(err => {
            document.getElementById('pergunta').textContent = "Erro ao carregar perguntas.";
        });
}

function proximaPergunta() {
    const contador = document.getElementById('contador');
    contador.textContent = listaPerguntas.length;

    if (listaPerguntas.length === 0) {
        finalizarJogo();
        return;
    }

    bloqueado = false;
    
    // Sorteia um índice aleatório dentro do que RESTA no array
    const indiceSorteado = Math.floor(Math.random() * listaPerguntas.length);
    
    // O .splice remove o item do array e retorna ele pra gente
    perguntaAtual = listaPerguntas.splice(indiceSorteado, 1)[0];

    document.getElementById('pergunta').textContent = perguntaAtual.pergunta;

    for (let i = 1; i <= 4; i++) {
        const div = document.getElementById(`alternativa${i}`);
        div.textContent = perguntaAtual.opcoes[i - 1];
        div.classList.remove('correta', 'errada');
        div.onclick = () => verificarResposta(div);
    }
}

function verificarResposta(elemento) {
    if (bloqueado) return; // Evita clicar em duas ao mesmo tempo
    
    const respostaSelecionada = elemento.textContent;
    bloqueado = true;

    if (respostaSelecionada === perguntaAtual.correta) {
        elemento.classList.add('correta');
        setTimeout(() => {
            proximaPergunta();
        }, 1000); // Espera 1 segundo para o usuário ver o acerto
    } else {
        elemento.classList.add('errada');
        // Se errou, mostra a certa após um tempo e pula
        setTimeout(() => {
            alert(`Incorreto. A resposta certa era: ${perguntaAtual.correta}`);
            proximaPergunta();
        }, 500);
    }
}

function finalizarJogo() {
    const quizBox = document.getElementById('quiz-box');
    quizBox.innerHTML = `
        <h2>🎉 Parabéns!</h2>
        <p>Você completou todas as questões sobre Comunicação Formal.</p>
        <button onclick="location.reload()" style="
            background: #4a90e2; 
            color: white; 
            border: none; 
            padding: 10px 20px; 
            border-radius: 5px; 
            cursor: pointer;
            margin-top: 15px;">Reiniciar Quiz</button>
    `;
}