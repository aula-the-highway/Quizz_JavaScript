const perguntas = [
{
    pergunta: "Qual operador verifica se um número é par?",
    opcoes: ["+", "-", "*", "%"],
    resposta: 3,
    explicacao: "O operador % retorna o resto da divisão, útil para verificar se um número é divisível por 2."
  },
  {
    pergunta: "Qual função transforma texto em maiúsculas?",
    opcoes: ["toLowerCase()", "makeUpper()", "capitalize()", "toUpperCase()"],
    resposta: 3,
    explicacao: "A função toUpperCase() converte todos os caracteres de uma string para maiúsculas."
  },
  {
    pergunta: "Como se calcula o quadrado de um número?",
    opcoes: ["n / n", "n + n", "n - n", "n * n"],
    resposta: 3,
    explicacao: "Multiplicar o número por ele mesmo é a forma correta de calcular o quadrado."
  },
  {
    pergunta: "Qual estrutura é usada para repetir um bloco de código várias vezes?",
    opcoes: ["try", "if", "switch", "for"],
    resposta: 3,
    explicacao: "O laço for é usado para repetir instruções enquanto uma condição for verdadeira."
  },
  {
    pergunta: "Qual símbolo é usado para comparar valores exatamente?",
    opcoes: ["==", "=", "===", "!="],
    resposta: 2,
    explicacao: "O operador === compara valor e tipo, garantindo igualdade exata."
  },
  {
    pergunta: "Como se acessa o primeiro elemento de um array?",
    opcoes: ["array[0]", "array.first()", "array{0}", "array(1)"],
    resposta: 0,
    explicacao: "Os arrays começam no índice 0, então array[0] acessa o primeiro item."
  },
  {
    pergunta: "Qual método adiciona um item ao final de um array?",
    opcoes: ["unshift()", "pop()", "push()", "shift()"],
    resposta: 2,
    explicacao: "push() adiciona um item ao final do array."
  },
  {
    pergunta: "Qual método remove o último item de um array?",
    opcoes: ["pop()", "splice()", "remove()", "shift()"],
    resposta: 0,
    explicacao: "pop() remove o último item de um array."
  },
  {
    pergunta: "Como se define uma função em JavaScript?",
    opcoes: ["def minhaFuncao() {}", "function minhaFuncao() {}", "create minhaFuncao() {}", "fun minhaFuncao() {}"],
    resposta: 1,
    explicacao: "A palavra-chave function é usada para definir funções."
  },
  {
    pergunta: "Como se acessa uma propriedade de um objeto?",
    opcoes: ["objeto:propriedade", "objeto.propriedade", "objeto[propriedade]", "objeto->propriedade"],
    resposta: 1,
    explicacao: "A notação ponto é usada para acessar propriedades de objetos."
  },
  {
    pergunta: "Qual tipo de dado representa texto?",
    opcoes: ["object", "number", "boolean", "string"],
    resposta: 3,
    explicacao: "Strings são usadas para representar texto."
  },
  {
    pergunta: "Qual tipo de dado representa verdadeiro ou falso?",
    opcoes: ["number", "string", "boolean", "null"],
    resposta: 2,
    explicacao: "Boolean representa valores lógicos: true ou false."
  },
  {
    pergunta: "Qual palavra-chave declara uma variável?",
    opcoes: ["var", "const", "Todas as anteriores", "let"],
    resposta: 2,
    explicacao: "Todas podem declarar variáveis, com diferenças de escopo e mutabilidade."
  },
  {
    pergunta: "Qual método converte uma string em número?",
    opcoes: ["split()", "join()", "parseInt()", "toString()"],
    resposta: 2,
    explicacao: "parseInt() converte uma string para número inteiro."
  },
  {
    pergunta: "Qual operador soma dois valores?",
    opcoes: ["*", "-", "+", "/"],
    resposta: 2,
    explicacao: "O operador + é usado para somar valores."
  },
  {
    pergunta: "Qual método verifica o tamanho de um array?",
    opcoes: ["size()", "length", "getLength()", "count()"],
    resposta: 1,
    explicacao: "length retorna o número de elementos em um array."
  },
  {
    pergunta: "Qual estrutura é usada para decisões?",
    opcoes: ["while", "for", "switch", "if"],
    resposta: 3,
    explicacao: "A estrutura if é usada para tomar decisões com base em condições."
  },
  {
    pergunta: "Qual método junta elementos de um array em uma string?",
    opcoes: ["merge()", "concat()", "split()", "join()"],
    resposta: 3,
    explicacao: "join() une os elementos de um array em uma única string."
  },
  {
    pergunta: "Qual valor representa ausência de valor?",
    opcoes: ["false", "undefined", "0", "null"],
    resposta: 3,
    explicacao: "null representa ausência intencional de valor."
  },
  {
    pergunta: "Qual método executa uma função para cada item de um array?",
    opcoes: ["filter()", "reduce()", "forEach()", "map()"],
    resposta: 2,
    explicacao: "forEach() executa uma função para cada elemento do array."
  }

];

function carregarQuiz() {
  const quizForm = document.getElementById("quizForm");
  perguntas.forEach((q, i) => {
    const div = document.createElement("div");
    div.className = "question";
    div.innerHTML = `<p><strong>${i + 1}. ${q.pergunta}</strong></p>`;
    q.opcoes.forEach((opcao, j) => {
      div.innerHTML += `
        <label>
          <input type="radio" name="q${i}" value="${j}">
          ${opcao}
        </label>
      `;
    });
    div.innerHTML += `<p class="feedback" id="feedback${i}"></p>`;
    quizForm.appendChild(div);
  });
}

function verificarRespostas() {
  let acertos = 0;
  perguntas.forEach((q, i) => {
    const selecionado = document.querySelector(`input[name="q${i}"]:checked`);
    const feedback = document.getElementById(`feedback${i}`);
    if (selecionado) {
      const resposta = parseInt(selecionado.value);
      if (resposta === q.resposta) {
        acertos++;
        feedback.textContent = "✅ Correto! " + q.explicacao;
        feedback.style.color = "green";
      } else {
        feedback.textContent = "❌ Errado. " + q.explicacao;
        feedback.style.color = "red";
      }
    } else {
      feedback.textContent = "⚠️ Você não respondeu esta pergunta.";
      feedback.style.color = "orange";
    }
  });
  document.getElementById("resultado").textContent =
    `🎯 Você acertou ${acertos} de ${perguntas.length} perguntas.`;
}

carregarQuiz();
