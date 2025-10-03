# 🧠 WebDev Quiz Challenge

## 💡 Visão Geral do Projeto

Este projeto é um **Quiz Interativo** sobre Desenvolvimento Web, criado como uma prova de conceito do uso exclusivo de tecnologias front-end puras. O objetivo é testar os conhecimentos do usuário em HTML, CSS e JavaScript por meio de um sistema de perguntas randomizadas e feedback em tempo real, utilizando a **DOM API** para toda a manipulação de interface e estado.

---

## ✨ Funcionalidades Principais

| Categoria | Funcionalidade | Implementação |
| :--- | :--- | :--- |
| **Randomização** | Seleção e Ordem | Utiliza o algoritmo **Fisher-Yates** para garantir que 5 perguntas únicas e as opções sejam embaralhadas em cada partida. |
| **Interatividade** | Fluxo de Jogo | Controle total via **DOM API** e um botão de fluxo único ("Confirmar" / "Próxima Pergunta"). |
| **Feedback** | Visual e Sonoro | Destaque imediato (cores) para respostas corretas/incorretas. **Web Audio API** para som de vitória (score > 50%). |
| **Design** | Responsividade | Layout adaptável a desktops e dispositivos móveis (via CSS **Media Queries**). |
| **Estrutura** | State Management | Gerenciamento de estado (score, index, perguntas) utilizando variáveis JS no escopo global/módulos. |

---

## 🛠 Stack Tecnológica

Este projeto é construído 100% com tecnologias web nativas, sem o uso de bibliotecas ou frameworks externos.

| Tecnologia | Finalidade |
| :--- | :--- |
| **HTML5** | Estrutura semântica e definição de elementos chave com IDs específicos. |
| **CSS3** | Estilização, layout responsivo e transições para feedback visual. |
| **JavaScript (ES6+)** | Lógica central do quiz, manipulação dinâmica da interface (DOM) e controle de temporização. |

---

## ⚙️ Detalhes de Implementação (System Design)

O projeto adota uma arquitetura clássica de aplicação estática, com forte foco na **separação da lógica de dados (Array de Perguntas)** da **manipulação da interface (DOM)**.

### 1. Estrutura de Dados (`script.js`)

As perguntas são armazenadas em um *Array de Objetos* centralizado (`allQuestions`), permitindo fácil expansão. Cada objeto contém:
* `type`: ('multiple' ou 'split') para determinar o layout da opção.
* `question`: O texto da pergunta.
* `correctAnswer`: A string da resposta correta.
* `options`: Array de strings para as opções.

### 2. Controle de Fluxo e Estado

O *estado* do jogo (pontuação, índice atual e a referência do elemento clicado) é mantido por variáveis globais. A função `loadQuestion()` atua como o **método de renderização**, reconstruindo o `#options-container` e anexando `event listeners` a cada nova pergunta.

### 3. Manipulação da DOM

Em vez de usar templates, a interface é atualizada diretamente:

* **Renderização de Opções:** O JS itera sobre o array de opções e usa `document.createElement('div')` para injetar as opções no `#options-container`.
* **Feedback Visual:** A função `checkAnswer` desativa *todos* os listeners e aplica as classes **`.correct`** ou **`.incorrect`** diretamente nos elementos.

---

## 📦 Instalação e Execução

O projeto é totalmente autocontido e não requer dependências de ambiente Node.js ou servidor.

1.  **Clone o Repositório:**
    ```bash
    git clone <URL-DO-SEU-REPOSITORIO>
    cd quiz-devweb
    ```

2.  **Verifique os Assets:** Confirme se o arquivo de som de vitória (`audio/success.mp3`) está presente.

3.  **Execução Local:** Abra o arquivo `index.html` diretamente no seu navegador.
    ```bash
    open index.html 
    # ou simplesmente clique duas vezes no arquivo
    ```

---

Para elevar este projeto aos padrões da indústria, as seguintes expansões são recomendadas:

| Critério | Sugestão de Implementação |
| :--- | :--- |
| **Framework** | Migração do *State Management* e da *View* para **React** ou **Vue**, substituindo a manipulação direta do DOM. |
| **Contêineres** | Criação de um **`Dockerfile`** e **`docker-compose.yml`** para empacotar o aplicativo estático em um contêiner Nginx e facilitar a entrega. |
| **Testes** | Implementação de testes unitários para a lógica pura, como a função `shuffleArray` e o algoritmo de verificação de `checkAnswer`. |

---

> 🧑‍💻 **Autor:** [Santhiago Oliveira]
>
> **Disciplina:** Desenvolvimento Web | **Proposta:** Quiz Interativo.