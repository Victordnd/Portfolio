const articles = [
  {
    id: 'dio-001',
    groupId: 'ollama',
    lang: 'pt',
    title: 'Ollama: rodando IA localmente de forma simples',
    date: 'Jan 2026',
    excerpt:
      'Uma introdução prática à Ollama e à ideia de rodar modelos de IA localmente, sem depender de APIs ou serviços em nuvem.',
    content: `
Comecei a explorar esse mundo de IA e, em uma dessas conversas, um professor me apresentou a Ollama. Fiquei bem interessado na ideia de rodar uma IA localmente na minha própria máquina e poder usar modelos específicos, sem depender de API ou serviços na nuvem.

Até então, tudo o que eu tinha visto sobre IA sempre passava por alguma plataforma online, chave de API ou limite de uso. A Ollama chamou atenção justamente por ir na contramão disso.

## O que é a Ollama?

A Ollama é uma ferramenta que facilita o uso de modelos de linguagem (LLMs) rodando localmente, direto no seu computador. Com poucos comandos, você consegue baixar um modelo, executar e já começar a interagir com ele pelo terminal.

Ela suporta vários modelos conhecidos, como Llama, Mistral, Gemma, entre outros. O foco não é esconder como tudo funciona, mas sim tornar o processo simples o suficiente pra quem está aprendendo.

## Por que rodar IA localmente?

Pra quem está começando, rodar IA localmente pode ser bem interessante por alguns motivos:

- Você não precisa criar conta nem configurar API
- Os prompts e respostas ficam na sua máquina (mais privacidade)
- Dá pra entender melhor como funciona o uso de modelos fora da “caixa-preta” da nuvem
- É ótimo para testes, estudos e experimentos

Claro, existe um ponto de atenção: os modelos podem ser pesados e o desempenho depende do seu hardware. Mesmo assim, para aprendizado, a experiência já vale bastante.

## Mini passo a passo básico

### 1) Instalação
Depois de instalar a Ollama no seu sistema operacional, ela já fica disponível no terminal.

### 2) Rodando seu primeiro modelo
Com tudo instalado, você pode rodar um modelo com um único comando:

\`\`\`
ollama run gemma3
\`\`\`

Na primeira vez, o modelo será baixado automaticamente. Depois disso, a Ollama já abre um prompt interativo para você conversar com a IA.

Você pode testar com perguntas simples, por exemplo:

- “Me explica o que é uma função em Python”
- “Crie um exemplo simples de if/else”
- “Explique esse erro de código”

### 3) Alguns comandos úteis

\`\`\`
ollama list      # lista os modelos baixados
ollama ps        # mostra o que está rodando
ollama stop NOME # para um modelo em execução
ollama rm NOME   # remove um modelo do sistema
\`\`\`

Eles ajudam a manter controle dos modelos e também a liberar espaço quando necessário.

Para quem está começando a explorar IA, a Ollama acaba sendo uma ferramenta bem interessante. Ela permite aprender, testar e errar sem depender de serviços externos, além de dar mais controle sobre os modelos que você está usando.

Para mim, foi uma forma bem mais concreta de entender como essas IAs funcionam fora do ambiente de nuvem.
`,
    image: 'https://hermes.dio.me/articles/cover/680c4cbe-e148-43dd-918f-4fa2a4d9e7b3.jpg',
    href: '#',
    published: true,
  },
  {
    id: 'dio-002',
    groupId: 'ollama',
    lang: 'en',
    title: 'Ollama: running AI locally the simple way',
    date: 'Jan 2026',
    excerpt:
      'A practical introduction to Ollama and the idea of running AI models locally, without relying on APIs or cloud services.',
    content: `
I’ve recently started exploring the world of AI, and during one of these learning moments, a professor introduced me to Ollama. I was immediately curious about the idea of running an AI locally on my own machine and using specific models without depending on APIs or cloud services.

Up until then, almost everything I had seen about AI involved some online platform, an API key, or usage limits. Ollama stood out precisely because it goes in the opposite direction.

## What is Ollama?

Ollama is a tool that makes it easy to run large language models (LLMs) locally, directly on your computer. With just a few commands, you can download a model, run it, and start interacting with it through the terminal.

It supports several well-known models such as Llama, Mistral, Gemma, and others. The goal isn’t to hide how things work, but to make the process simple enough for people who are just getting started.

## Why run AI locally?

For beginners, running AI locally can be very interesting for a few reasons:

- No need to create accounts or configure APIs
- Prompts and responses stay on your machine (more privacy)
- Better understanding of how models work outside the “cloud black box”
- Great for tests, studies, and experiments

Of course, there’s a trade-off: models can be heavy, and performance depends on your hardware. Even so, for learning purposes, the experience is totally worth it.

## Basic quick start

### 1) Installation
After installing Ollama on your operating system, it becomes available directly in the terminal.

### 2) Running your first model
Once everything is set up, you can run a model with a single command:

\`\`\`
ollama run gemma3
\`\`\`

The first time you run it, the model will be downloaded automatically. After that, Ollama opens an interactive prompt so you can chat with the AI.

You can try simple questions like:

- “Explain what a function is in Python”
- “Create a simple if/else example”
- “Explain this code error”

### 3) Useful commands

\`\`\`
ollama list      # list downloaded models
ollama ps        # show running models
ollama stop NAME # stop a running model
ollama rm NAME   # remove a model from the system
\`\`\`

These commands help you keep track of your models and free up disk space when needed.

For anyone starting to explore AI, Ollama turns out to be a very interesting tool. It allows you to learn, test, and make mistakes without relying on external services, while giving you more control over the models you use.

For me, it was a much more concrete way to understand how AI works outside the cloud environment.
`,
    image: 'https://hermes.dio.me/articles/cover/680c4cbe-e148-43dd-918f-4fa2a4d9e7b3.jpg',
    href: '#',
    published: true,
  },
  {
    id: 'dio-003',
    groupId: 'python-indent',
    lang: 'pt',
    title: 'Por que o Python usa indentação em vez de chaves?',
    date: 'Fev 2026',
    excerpt:
      'Entenda a decisão de design por trás da indentação obrigatória no Python e por que isso melhora a legibilidade.',
    content: `
Quando comecei a aprender Python, uma das primeiras coisas que me chamou atenção foi o fato de a linguagem não usar chaves \`{}\` para definir blocos de código, como acontece em linguagens como C#, Java ou JavaScript.

Em vez disso, o Python utiliza **indentação obrigatória**.

Pesquisando sobre isso, li que não é um detalhe técnico por acaso. É uma decisão de design bem consciente.

Em linguagens como C# ou Java, os blocos são definidos por chaves, e a indentação serve apenas para organização visual:

\`\`\`
if (x > 10) {
  Console.WriteLine("Maior que 10");
}
\`\`\`

No Python, a indentação faz parte da sintaxe:

\`\`\`
if x > 10:
  print("Maior que 10")
\`\`\`

Os dois pontos (\`:\`) no Python servem como um aviso de que um bloco de código vem logo em seguida. Eles não substituem a indentação, mas trabalham junto com ela para deixar a estrutura do código clara e explícita.

Se a indentação estiver errada, o código simplesmente não executa.

Essa escolha vem da filosofia do criador do Python, Guido van Rossum. Ele acreditava que código deveria ser fácil de ler antes de qualquer outra coisa. Essa ideia ficou famosa na frase **“Readability counts”**, presente no **Zen of Python**.

Ao tornar a indentação obrigatória, o Python força todo mundo a escrever código visualmente organizado. Não existe código “funcionando mas ilegível”. Se está confuso de ler, provavelmente está errado.

No começo isso pode incomodar, principalmente para quem vem de outras linguagens. Mas com o tempo, a indentação deixa de ser um obstáculo e vira uma ajuda. A estrutura do código fica clara, a lógica aparece melhor e ler código de outras pessoas se torna muito mais simples.

No fim, a indentação no Python não é uma limitação. É uma escolha que reforça exatamente aquilo que a linguagem mais valoriza: **clareza e legibilidade**.

E você, já conhecia o motivo por trás da indentação obrigatória do Python? Quando começou a aprender, isso te ajudou ou mais atrapalhou?
`,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXTc0_t29HEGwdr4Z47jTOecKN5y4ZNaMd8g&s',
    href: '#',
    published: true,
  },
  {
    id: 'dio-004',
    groupId: 'python-indent',
    lang: 'en',
    title: 'Why does Python use indentation instead of braces?',
    date: 'Feb 2026',
    excerpt:
      'Understand the design choice behind mandatory indentation in Python and why it improves readability.',
    content: `
When I started learning Python, one of the first things that caught my attention was that the language doesn’t use braces \`{}\` to define code blocks, like C#, Java, or JavaScript do.

Instead, Python uses **mandatory indentation**.

After digging into it, I learned this isn’t a random technical detail. It’s a very deliberate design decision.

In languages like C# or Java, blocks are defined by braces, and indentation is just visual organization:

\`\`\`
if (x > 10) {
  Console.WriteLine("Greater than 10");
}
\`\`\`

In Python, indentation is part of the syntax:

\`\`\`
if x > 10:
  print("Greater than 10")
\`\`\`

The colon (\`:\`) is a signal that a block comes next. It doesn’t replace indentation, but works with it to make the structure clear and explicit.

If the indentation is wrong, the code simply won’t run.

This choice comes from the philosophy of Python’s creator, Guido van Rossum. He believed code should be easy to read before anything else. That idea became famous in the line **“Readability counts”**, found in the **Zen of Python**.

By enforcing indentation, Python pushes everyone to write visually organized code. There’s no such thing as code that “works but is unreadable.” If it’s confusing to read, it’s probably wrong.

At first this can be annoying, especially for people coming from other languages. But over time, indentation stops being a hurdle and becomes a help. The structure becomes clearer, the logic shows up better, and reading other people’s code gets much simpler.

In the end, indentation in Python isn’t a limitation. It’s a choice that reinforces exactly what the language values most: **clarity and readability**.

So, did you already know the reason behind Python’s mandatory indentation? When you started learning, did it help you or get in your way?
`,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXTc0_t29HEGwdr4Z47jTOecKN5y4ZNaMd8g&s',
    href: '#',
    published: true,
  },
  {
    id: 'dio-007',
    groupId: 'ai-software-development',
    lang: 'pt',
    title: 'IA no desenvolvimento de software: copiloto não é piloto automático',
    date: 'Mar 2026',
    excerpt:
      'Assistentes de código aceleram o trabalho, mas arquitetura, revisão e responsabilidade continuam sendo do desenvolvedor.',
    content: `
Quando um assistente de IA completa uma função inteira em poucos segundos, é fácil ter a sensação de que programar virou só aceitar sugestões. Eu gosto da metáfora do copiloto justamente porque ela deixa o limite claro: o copiloto ajuda a navegar, aponta riscos e reduz tarefas repetitivas, mas quem decide a rota — e responde pelo pouso — continua sendo o piloto.

No desenvolvimento de software, essa diferença importa. A IA pode gerar código plausível muito rápido, mas código plausível não é sinônimo de código correto, seguro ou fácil de manter.

## Onde a IA ajuda de verdade

Para mim, os ganhos mais concretos aparecem em tarefas com contexto bem definido:

- Esboçar uma primeira versão de uma função, tela ou consulta
- Explicar um trecho legado antes de uma alteração
- Sugerir casos de teste que talvez passassem despercebidos
- Transformar uma ideia vaga em opções de implementação para comparar
- Ajudar a revisar nomes, mensagens de erro e documentação

Nesses momentos, a IA funciona como um parceiro de raciocínio. Ela acelera o começo e amplia o leque de possibilidades, principalmente quando eu já sei o que quero construir.

## O risco de aceitar sem entender

O problema começa quando a velocidade vira desculpa para pular a revisão. Um assistente pode inventar uma API que não existe, ignorar uma regra de negócio, criar uma consulta ineficiente ou repetir um padrão inseguro com total confiança.

Por isso, eu trato código gerado como código de outra pessoa entrando em revisão: leio, questiono, rodo os testes e só aceito se consigo explicar por que aquilo funciona. Se eu não entendo a solução, ela ainda não é minha — é só um texto bem formatado dentro do repositório.

Testes ajudam muito aqui. Pedir testes junto com a implementação obriga a deixar claro o comportamento esperado e revela rápido quando a sugestão só parecia boa. Revisão humana, lint, análise estática e CI continuam valendo; a IA entra no processo, não substitui o processo.

## Responsabilidade não se delega

No fim, quem assina o commit é o desenvolvedor. Se um bug chega em produção, não faz sentido dizer que “a IA escreveu assim”. Arquitetura, segurança, privacidade e manutenção de longo prazo exigem julgamento humano e conhecimento do contexto que nenhum autocomplete conhece por completo.

Eu vejo a IA como uma alavanca: ela multiplica a capacidade de quem já sabe o que está fazendo e também multiplica a bagunça de quem aceita tudo sem critério. A habilidade nova não é só pedir melhor; é revisar melhor.

E você, usa IA mais como copiloto para pensar junto ou já se pegou aceitando sugestões no piloto automático?
`,
    image: 'https://renalias.net/images/articles/ai-coding-assistants-beyond-the-hype.png',
    href: '#',
    published: true,
  },
  {
    id: 'dio-008',
    groupId: 'ai-software-development',
    lang: 'en',
    title: 'AI in software development: a copilot is not autopilot',
    date: 'Mar 2026',
    excerpt:
      'Coding assistants speed up the work, but architecture, review, and accountability still belong to the developer.',
    content: `
When an AI assistant completes an entire function in a few seconds, it is easy to feel that programming has become just accepting suggestions. I like the copilot metaphor because it makes the boundary clear: a copilot helps navigate, points out risks, and reduces repetitive work, but the pilot still chooses the route — and is responsible for the landing.

In software development, that difference matters. AI can generate plausible code very quickly, but plausible code is not the same as correct, secure, or maintainable code.

## Where AI genuinely helps

For me, the most concrete gains show up in tasks with well-defined context:

- Drafting a first version of a function, screen, or query
- Explaining a legacy section before changing it
- Suggesting test cases that might otherwise be missed
- Turning a vague idea into implementation options to compare
- Helping review names, error messages, and documentation

In those moments, AI works as a reasoning partner. It speeds up the beginning and expands the range of possibilities, especially when I already know what I want to build.

## The risk of accepting without understanding

The problem starts when speed becomes an excuse to skip review. An assistant can invent an API that does not exist, ignore a business rule, create an inefficient query, or repeat an insecure pattern with complete confidence.

That is why I treat generated code like code from someone else entering review: I read it, question it, run the tests, and only accept it if I can explain why it works. If I do not understand the solution, it is not mine yet — it is just well-formatted text inside the repository.

Tests help a lot here. Asking for tests alongside the implementation forces the expected behavior to be explicit and quickly reveals when a suggestion only looked good. Human review, linting, static analysis, and CI still matter; AI joins the process, it does not replace it.

## Accountability cannot be delegated

In the end, the developer signs the commit. If a bug reaches production, saying “the AI wrote it that way” makes no sense. Architecture, security, privacy, and long-term maintenance require human judgment and contextual knowledge that no autocomplete fully has.

I see AI as leverage: it multiplies the ability of people who know what they are doing, and it also multiplies the mess made by people who accept everything without criteria. The new skill is not only prompting better; it is reviewing better.

Do you use AI more as a copilot to think with, or have you caught yourself accepting suggestions on autopilot?
`,
    image: 'https://renalias.net/images/articles/ai-coding-assistants-beyond-the-hype.png',
    href: '#',
    published: true,
  },
  {
    id: 'dio-009',
    groupId: 'csharp-async-await',
    lang: 'pt',
    title: 'Por que async/await no C# não cria uma thread nova?',
    date: 'Abr 2026',
    excerpt:
      'A curiosidade por trás do async/await: ele libera a thread durante a espera de I/O em vez de simplesmente criar outra.',
    content: `
Uma das confusões mais comuns com C# é imaginar que toda vez que escrevemos **async/await**, o .NET cria uma thread nova para executar aquele método. Parece intuitivo, mas não é isso que acontece — e entender a diferença muda a forma de escrever código assíncrono.

A ideia central do async/await não é paralelismo. É **não bloquear uma thread enquanto esperamos** algo que depende do mundo externo, como uma chamada HTTP, uma consulta ao banco ou a leitura de um arquivo.

## Esperar sem ocupar a thread

Imagine este código:

\`\`\`
public async Task<string> BuscarDadosAsync()
{
    using var client = new HttpClient();
    string resposta = await client.GetStringAsync("https://exemplo.com/dados");
    return resposta;
}
\`\`\`

Quando a requisição é enviada, não há trabalho de CPU para fazer até a resposta voltar. Com o await, o método é pausado e a thread é liberada para atender outras tarefas. Quando a operação de I/O termina, a continuação do método é agendada e a execução segue dali.

Repare: nenhuma thread nova precisou ficar “segurando” a espera. O ganho está em usar melhor as threads que já existem, algo especialmente importante em aplicações web com muitas requisições simultâneas.

## Async não é sinônimo de paralelo

Se o trabalho é pesado em CPU — processar uma imagem, por exemplo — async/await sozinho não resolve. Nesse caso, pode fazer sentido usar **Task.Run** para mover o trabalho para uma thread do pool, sabendo que isso tem custo e nem sempre compensa.

Resumindo a diferença:

- **I/O assíncrono**: esperar rede, disco ou banco sem bloquear a thread
- **Paralelismo**: executar trabalho de CPU ao mesmo tempo em várias threads
- **Task.Run**: uma ferramenta para o segundo caso, não um requisito do primeiro

## Erros que vejo com frequência

Alguns tropeços aparecem bastante:

- Usar **async void** fora de handlers de evento, perdendo controle sobre exceções
- Bloquear com **.Result** ou **.Wait()**, anulando o benefício do async e arriscando deadlock
- Esquecer o await e deixar a tarefa rodando sem observar erros
- Colocar async em tudo, mesmo onde não há nenhuma operação assíncrona de verdade

No fim, async/await é uma forma elegante de escrever código que espera sem desperdiçar threads. A thread não some nem se multiplica por mágica: ela é liberada durante a espera e volta quando há trabalho de verdade para fazer.

E você, já caiu na armadilha de achar que async significava “rodar em outra thread”?
`,
    image: 'https://se-education.org/learningresources/contents/csharp/async-await-control-flow.png',
    href: '#',
    published: true,
  },
  {
    id: 'dio-010',
    groupId: 'csharp-async-await',
    lang: 'en',
    title: "Why doesn't async/await in C# create a new thread?",
    date: 'Apr 2026',
    excerpt:
      'The curiosity behind async/await: it frees the thread while waiting for I/O instead of simply creating another one.',
    content: `
One of the most common misconceptions in C# is imagining that every time we write **async/await**, .NET creates a new thread to run that method. It sounds intuitive, but that is not what happens — and understanding the difference changes how we write asynchronous code.

The central idea of async/await is not parallelism. It is **not blocking a thread while waiting** for something that depends on the outside world, such as an HTTP call, a database query, or reading a file.

## Waiting without occupying the thread

Consider this code:

\`\`\`
public async Task<string> FetchDataAsync()
{
    using var client = new HttpClient();
    string response = await client.GetStringAsync("https://example.com/data");
    return response;
}
\`\`\`

Once the request is sent, there is no CPU work to do until the response returns. With await, the method is paused and the thread is released to handle other tasks. When the I/O operation finishes, the continuation of the method is scheduled and execution resumes from there.

Notice that no new thread had to sit there “holding” the wait. The gain is in making better use of the threads that already exist, which matters especially in web applications handling many simultaneous requests.

## Async is not a synonym for parallel

If the work is CPU-heavy — processing an image, for example — async/await alone does not solve it. In that case, **Task.Run** may make sense to move the work to a thread-pool thread, knowing that this has a cost and is not always worthwhile.

The difference in short:

- **Asynchronous I/O**: waiting for network, disk, or database without blocking the thread
- **Parallelism**: running CPU work at the same time on multiple threads
- **Task.Run**: a tool for the second case, not a requirement for the first

## Mistakes I see often

A few pitfalls show up frequently:

- Using **async void** outside event handlers, losing control over exceptions
- Blocking with **.Result** or **.Wait()**, cancelling the benefit of async and risking deadlock
- Forgetting the await and letting the task run without observing errors
- Putting async everywhere, even where there is no truly asynchronous operation

In the end, async/await is an elegant way to write code that waits without wasting threads. The thread does not disappear or multiply by magic: it is released during the wait and comes back when there is real work to do.

Have you ever fallen into the trap of thinking async meant “run on another thread”?
`,
    image: 'https://se-education.org/learningresources/contents/csharp/async-await-control-flow.png',
    href: '#',
    published: true,
  },
  {
    id: 'dio-011',
    groupId: 'ai-games-npcs',
    lang: 'pt',
    title: 'IA nos jogos: NPCs que improvisam sem perder o roteiro',
    date: 'Mai 2026',
    excerpt:
      'Diálogos dinâmicos podem tornar mundos de jogo mais vivos, desde que a improvisação respeite narrativa, performance e custo.',
    content: `
Quem já jogou um RPG conhece a cena: você volta à vila depois de salvar o reino e o ferreiro continua repetindo a mesma frase de quando você era um desconhecido. NPCs sempre foram limitados por diálogos escritos à mão, e é aí que a IA generativa chama atenção: e se cada personagem pudesse conversar de verdade?

A promessa é tentadora, mas o desafio interessante não é fazer o NPC falar qualquer coisa. É fazer ele improvisar **sem quebrar o mundo do jogo**.

## Diálogo dinâmico com memória

Com um modelo de linguagem, um NPC pode lembrar do que o jogador fez, reagir ao contexto e responder perguntas que nenhum roteirista previu. Isso muda a sensação de estar em um mundo vivo: o guarda comenta sua armadura nova, a comerciante negocia de verdade, o aldeão espalha um boato sobre a sua última missão.

Para funcionar, o personagem precisa de uma base sólida: personalidade, objetivos, o que ele sabe e, principalmente, o que ele **não** sabe. Sem esses limites, o ferreiro medieval começa a falar de internet e a imersão desmorona em segundos.

## Comportamento além da conversa

A IA nos jogos não vive só no diálogo. Ela também pode influenciar comportamento: inimigos que aprendem com o estilo do jogador, aliados que escolhem rotas melhores, multidões que reagem a eventos do mundo. Parte disso já existia com sistemas clássicos de IA de jogos, mas modelos generativos adicionam uma camada de interpretação e improviso que antes era inviável.

O equilíbrio, para mim, está em misturar os dois mundos: regras determinísticas para o que precisa ser confiável — combate, economia, progressão — e IA generativa para o que ganha com variação, como conversa, rumores e pequenas reações.

## Os limites práticos

Nem tudo é festa. Existem custos reais:

- **Narrativa**: o NPC pode inventar fatos que contradizem a história principal
- **Performance**: respostas demoradas quebram o ritmo da conversa
- **Custo**: cada diálogo gerado consome computação, local ou na nuvem
- **Segurança**: jogadores vão testar os limites do personagem, sempre

Por isso, eu imagino o futuro menos como “NPC totalmente livre” e mais como “NPC com roteiro e margem de improviso”: o autor define quem o personagem é e onde a história precisa chegar; a IA preenche o caminho com vida própria.

No fim, o objetivo não é substituir roteiristas, e sim dar a eles personagens que respiram entre uma cena escrita e outra.

E você, prefere NPCs com diálogos totalmente escritos ou toparia conversar livremente com os personagens do jogo?
`,
    image: 'https://www.unite.ai/wp-content/uploads/2026/07/unite-ai-artificial-intelligence-b21-978-generative-ai-game-npcs.webp',
    href: '#',
    published: true,
  },
  {
    id: 'dio-012',
    groupId: 'ai-games-npcs',
    lang: 'en',
    title: 'AI in games: NPCs that improvise without losing the script',
    date: 'May 2026',
    excerpt:
      'Dynamic dialogue can make game worlds feel more alive, as long as improvisation respects narrative, performance, and cost.',
    content: `
Anyone who has played an RPG knows the scene: you return to the village after saving the kingdom, and the blacksmith keeps repeating the same line from when you were a stranger. NPCs have always been limited by hand-written dialogue, and that is where generative AI gets interesting: what if every character could actually hold a conversation?

The promise is tempting, but the interesting challenge is not making the NPC say anything at all. It is making it improvise **without breaking the game world**.

## Dynamic dialogue with memory

With a language model, an NPC can remember what the player did, react to context, and answer questions no writer predicted. That changes the feeling of being in a living world: the guard comments on your new armor, the merchant truly negotiates, the villager spreads a rumor about your latest quest.

For this to work, the character needs a solid foundation: personality, goals, what they know, and especially what they **do not** know. Without those limits, the medieval blacksmith starts talking about the internet and immersion collapses in seconds.

## Behavior beyond conversation

AI in games does not live only in dialogue. It can also influence behavior: enemies that learn from the player's style, allies that choose better routes, crowds that react to world events. Some of this already existed with classic game AI systems, but generative models add a layer of interpretation and improvisation that was previously impractical.

The balance, for me, is mixing both worlds: deterministic rules for what must be reliable — combat, economy, progression — and generative AI for what benefits from variation, such as conversation, rumors, and small reactions.

## The practical limits

It is not all celebration. There are real costs:

- **Narrative**: the NPC can invent facts that contradict the main story
- **Performance**: slow responses break the rhythm of conversation
- **Cost**: every generated dialogue consumes compute, locally or in the cloud
- **Safety**: players will test the character's limits, always

That is why I imagine the future less as a “completely free NPC” and more as an “NPC with a script and room to improvise”: the author defines who the character is and where the story needs to go; AI fills the path with a life of its own.

In the end, the goal is not to replace writers, but to give them characters that breathe between one written scene and the next.

Do you prefer NPCs with fully written dialogue, or would you enjoy talking freely with game characters?
`,
    image: 'https://www.unite.ai/wp-content/uploads/2026/07/unite-ai-artificial-intelligence-b21-978-generative-ai-game-npcs.webp',
    href: '#',
    published: true,
  },
  {
    id: 'dio-013',
    groupId: 'it-career-portfolio',
    lang: 'pt',
    title: 'Carreira em TI: portfólio não é só uma vitrine',
    date: 'Jun 2026',
    excerpt:
      'Um bom portfólio mostra mais do que projetos prontos: ele revela processo, decisões, aprendizado e evolução ao longo do tempo.',
    content: `
Quando penso em portfólio, a primeira imagem que vem à cabeça é uma vitrine: alguns projetos bonitos, links funcionando e uma lista de tecnologias. Isso ajuda, mas talvez seja a parte menos interessante.

Um portfólio pode ser também um registro de como eu penso. Ele mostra o que eu estava tentando resolver, quais decisões tomei, onde errei e o que aprendi no caminho. Para quem está construindo carreira em TI, esse processo costuma dizer mais do que uma tela final bem polida.

## Aprender em público

Aprender em público não significa postar tudo o tempo todo, nem fingir que já sei o que ainda estou estudando. Para mim, significa deixar rastros honestos do aprendizado: um artigo curto, um README bem explicado, um projeto pequeno terminado ou até uma anotação sobre um problema que demorou para fazer sentido.

Esses registros têm um efeito prático. Eles obrigam a organizar o pensamento. Quando escrevo sobre um conceito, percebo rapidamente se entendi mesmo ou se só reconheci as palavras. E, com o tempo, esses textos viram uma linha do tempo da minha evolução.

## Projeto bom tem contexto

Um projeto no portfólio fica muito mais forte quando responde a algumas perguntas simples:

- Qual problema ele tentava resolver?
- Quais tecnologias foram escolhidas e por quê?
- O que foi difícil durante o desenvolvimento?
- O que eu faria diferente hoje?
- Como alguém pode rodar ou testar o projeto?

Sem contexto, um repositório é só código parado. Com contexto, ele vira evidência de raciocínio. Isso vale tanto para um sistema completo quanto para um exercício pequeno: o tamanho importa menos do que a clareza sobre intenção e aprendizado.

## Mostrar evolução, não perfeição

Existe uma tentação de esconder os projetos antigos porque eles parecem simples demais. Eu acho o contrário: eles ajudam a mostrar trajetória. Um CRUD básico de alguns meses atrás, colocado ao lado de algo mais bem estruturado, conta uma história que nenhum currículo sozinho consegue contar.

Claro que nem tudo precisa ficar exposto para sempre. Portfólio também é curadoria. Mas apagar todo sinal de começo pode deixar a impressão de que a evolução aconteceu de repente, quando na prática ela foi construída em camadas.

No fim, eu vejo o portfólio menos como uma vitrine e mais como um caderno público de trabalho. Ele não precisa provar que eu já sei tudo. Precisa mostrar que eu sei aprender, construir, explicar e melhorar.

E você, seu portfólio hoje mostra só o resultado final ou também conta como você chegou até ele?
`,
    image: 'https://strapi.freelancedev.it/uploads/freelance_blog_come_diventare_sviluppatore_freelance_2_6af8d6aee7.jpg',
    href: '#',
    published: true,
  },
  {
    id: 'dio-014',
    groupId: 'it-career-portfolio',
    lang: 'en',
    title: 'IT career: a portfolio is more than a showcase',
    date: 'Jun 2026',
    excerpt:
      'A good portfolio shows more than finished projects: it reveals process, decisions, learning, and growth over time.',
    content: `
When I think about a portfolio, the first image that comes to mind is a showcase: a few polished projects, working links, and a list of technologies. That helps, but it may be the least interesting part.

A portfolio can also be a record of how I think. It shows what I was trying to solve, which decisions I made, where I went wrong, and what I learned along the way. For someone building a career in IT, that process often says more than a well-polished final screen.

## Learning in public

Learning in public does not mean posting everything all the time, or pretending I already know what I am still studying. To me, it means leaving honest traces of learning: a short article, a well-explained README, a small finished project, or even a note about a problem that took a while to make sense.

These records have a practical effect. They force me to organize my thinking. When I write about a concept, I quickly notice whether I truly understood it or only recognized the words. Over time, those texts become a timeline of my growth.

## A good project has context

A portfolio project becomes much stronger when it answers a few simple questions:

- What problem was it trying to solve?
- Which technologies were chosen, and why?
- What was difficult during development?
- What would I do differently today?
- How can someone run or test the project?

Without context, a repository is just code sitting still. With context, it becomes evidence of reasoning. That applies both to a complete system and to a small exercise: size matters less than clarity about intention and learning.

## Show growth, not perfection

There is a temptation to hide older projects because they look too simple. I think the opposite: they help show a trajectory. A basic CRUD from a few months ago, placed next to something better structured, tells a story that no résumé alone can tell.

Of course, not everything needs to stay exposed forever. A portfolio is also curation. But erasing every sign of the beginning can make it look as if growth happened suddenly, when in practice it was built layer by layer.

In the end, I see a portfolio less as a showcase and more as a public work notebook. It does not need to prove that I already know everything. It needs to show that I can learn, build, explain, and improve.

What about you: does your portfolio today show only the final result, or does it also tell how you got there?
`,
    image: 'https://strapi.freelancedev.it/uploads/freelance_blog_come_diventare_sviluppatore_freelance_2_6af8d6aee7.jpg',
    href: '#',
    published: true,
  },
  {
    id: 'dio-015',
    groupId: 'dotnet-minimal-apis',
    lang: 'pt',
    title: 'Minimal APIs no .NET: a arte de começar simples',
    date: 'Jul 2026',
    excerpt:
      'Minimal APIs reduzem a cerimônia para criar endpoints no ASP.NET Core, mas simplicidade de verdade exige organização e limites claros.',
    content: `
Uma das coisas que mais gosto no ecossistema .NET é que ele costuma oferecer caminho para projetos grandes sem obrigar todo projeto a nascer grande. As Minimal APIs do ASP.NET Core são um bom exemplo disso.

Em vez de começar com controllers, atributos e várias camadas antes mesmo de validar uma ideia, dá para criar um endpoint pequeno, legível e direto. Para protótipos, serviços enxutos e APIs bem focadas, isso muda bastante a velocidade de começar.

## O básico já resolve muita coisa

Um exemplo simples em C# pode ser assim:

\`\`\`
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/produtos", () => new[]
{
    new { Id = 1, Nome = "Teclado" },
    new { Id = 2, Nome = "Mouse" }
});

app.Run();
\`\`\`

Poucas linhas, nenhuma cerimônia desnecessária. O endpoint está ali, fácil de ler e fácil de testar. Para quem vem de APIs mais verbosas, a sensação é quase de voltar ao essencial: rota, entrada, saída.

## Simples não é sinônimo de bagunçado

O risco aparece quando “minimal” vira desculpa para jogar tudo no **Program.cs**. Aí o arquivo cresce, as regras se misturam e aquilo que nasceu simples vira um ponto único de confusão.

Eu prefiro pensar em Minimal APIs como uma porta de entrada enxuta, não como ausência de arquitetura. Conforme o projeto cresce, faz sentido separar endpoints por contexto, extrair serviços, validar entradas, tratar erros de forma consistente e documentar a API.

Alguns cuidados que ajudam:

- Agrupar rotas relacionadas em arquivos ou módulos próprios
- Não colocar regra de negócio complexa direto no handler
- Usar DTOs quando o contrato da API precisa ser claro
- Tratar autenticação, logs e erros desde cedo
- Escrever testes para os fluxos que realmente importam

## Quando eu usaria — e quando pensaria duas vezes

Eu usaria Minimal APIs para microsserviços pequenos, APIs internas, protótipos que podem evoluir e projetos em que a equipe quer menos cerimônia sem abrir mão do ASP.NET Core.

Eu pensaria duas vezes se a API fosse enorme, com muitos controllers já bem organizados, convenções fortes da equipe ou uma necessidade muito específica que o modelo tradicional já resolve bem. Não é uma disputa de certo e errado; é uma escolha de formato.

No fim, a lição das Minimal APIs vai além do .NET: começar simples é uma habilidade. A parte difícil é continuar simples quando o projeto cresce, sem transformar simplicidade em improviso.

E você, prefere começar uma API com o mínimo possível ou já nasce com a estrutura completa?
`,
    image: 'https://www.borntodev.com/wp-content/uploads/2025/06/image-12.png',
    href: '#',
    published: true,
  },
  {
    id: 'dio-016',
    groupId: 'dotnet-minimal-apis',
    lang: 'en',
    title: '.NET Minimal APIs: the art of starting simple',
    date: 'Jul 2026',
    excerpt:
      'Minimal APIs reduce the ceremony of creating endpoints in ASP.NET Core, but real simplicity requires organization and clear limits.',
    content: `
One of the things I like most about the .NET ecosystem is that it usually offers a path for large projects without forcing every project to be born large. ASP.NET Core Minimal APIs are a good example of that.

Instead of starting with controllers, attributes, and several layers before even validating an idea, you can create a small, readable, direct endpoint. For prototypes, lean services, and well-focused APIs, that changes the speed of getting started quite a lot.

## The basics already solve a lot

A simple C# example can look like this:

\`\`\`
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/products", () => new[]
{
    new { Id = 1, Name = "Keyboard" },
    new { Id = 2, Name = "Mouse" }
});

app.Run();
\`\`\`

A few lines, no unnecessary ceremony. The endpoint is right there, easy to read and easy to test. For someone coming from more verbose APIs, it almost feels like returning to the essentials: route, input, output.

## Simple is not the same as messy

The risk appears when “minimal” becomes an excuse to throw everything into **Program.cs**. Then the file grows, rules get mixed together, and what was born simple becomes a single point of confusion.

I prefer to think of Minimal APIs as a lean entry point, not as an absence of architecture. As the project grows, it makes sense to separate endpoints by context, extract services, validate inputs, handle errors consistently, and document the API.

A few habits help:

- Group related routes in their own files or modules
- Avoid putting complex business rules directly in the handler
- Use DTOs when the API contract needs to be clear
- Handle authentication, logs, and errors early
- Write tests for the flows that really matter

## When I would use them — and when I would think twice

I would use Minimal APIs for small microservices, internal APIs, prototypes that may evolve, and projects where the team wants less ceremony without giving up ASP.NET Core.

I would think twice if the API were huge, with many well-organized controllers, strong team conventions, or a very specific need that the traditional model already handles well. It is not a fight between right and wrong; it is a choice of format.

In the end, the lesson of Minimal APIs goes beyond .NET: starting simple is a skill. The hard part is staying simple as the project grows, without turning simplicity into improvisation.

What about you: do you prefer to start an API with as little as possible, or with the full structure from day one?
`,
    image: 'https://www.borntodev.com/wp-content/uploads/2025/06/image-12.png',
    href: '#',
    published: true,
  },
  {
    id: 'dio-017',
    groupId: 'ai-media-authorship',
    lang: 'pt',
    title: 'IA na mídia: criar mais rápido sem apagar o autor',
    date: 'Ago 2026',
    excerpt:
      'Ferramentas de IA aceleram imagem, áudio e vídeo, mas autoria continua nas escolhas, na curadoria e na responsabilidade pelo resultado.',
    content: `
Criar mídia ficou absurdamente mais rápido. Uma imagem que antes exigia câmera, luz e edição pode nascer de um prompt. Uma narração pode ser gerada em minutos. Um vídeo curto pode sair de algumas referências e ajustes sucessivos.

Essa velocidade é empolgante, mas também levanta uma pergunta incômoda: quando a IA participa de quase tudo, onde fica o autor?

## A ferramenta acelera, a escolha continua humana

Eu não acho que usar IA apague automaticamente a autoria. Quem cria ainda escolhe tema, referências, tom, ritmo, o que descartar e o que merece ser publicado. Em muitos casos, o trabalho muda de lugar: menos execução manual repetitiva, mais direção, seleção e acabamento.

Curadoria vira uma habilidade central. Gerar vinte versões é fácil; reconhecer qual delas comunica alguma coisa, combina com o contexto e não parece genérica é outra história. O autor aparece justamente nesse filtro.

Ao mesmo tempo, existe uma diferença entre usar IA como instrumento e terceirizar completamente o julgamento. Se eu aceito a primeira saída sem revisar, sem entender e sem assumir o resultado, minha participação fica fina demais.

## Direitos e transparência importam

Na mídia, não basta funcionar tecnicamente. É preciso pensar de onde vieram as referências, se existe imitação de voz ou imagem de alguém, se o conteúdo pode induzir o público ao erro e se as regras da plataforma foram respeitadas.

Alguns cuidados que eu considero básicos:

- Não usar voz, rosto ou estilo identificável de alguém sem permissão
- Revisar fatos, textos e detalhes visuais antes de publicar
- Sinalizar conteúdo gerado ou alterado por IA quando isso puder confundir o público
- Guardar referências e arquivos originais quando o trabalho for profissional
- Assumir responsabilidade pelo resultado, mesmo que a IA tenha gerado a primeira versão

Transparência não precisa virar um aviso gigante em tudo. Mas, quando a mídia parece registro real de algo que não aconteceu, esconder o processo deixa de ser detalhe e vira problema de confiança.

## Criar mais não é criar melhor

A IA reduz o custo de produzir, e isso pode encher a internet de conteúdo parecido. O diferencial tende a voltar para repertório, ponto de vista e coragem editorial: saber o que dizer, para quem dizer e por que aquilo importa.

Para mim, a pergunta não é “foi feito com IA?” e sim “existe uma intenção humana clara aqui?”. Se a resposta for sim, a ferramenta faz parte do processo. Se for não, talvez seja só volume.

E você, quando consome imagem, áudio ou vídeo gerado com IA, o que faz você sentir que ainda existe um autor ali?
`,
    image: 'https://mimixmag.ir/wp-content/uploads/2026/05/featured-image-13.png',
    href: '#',
    published: true,
  },
  {
    id: 'dio-018',
    groupId: 'ai-media-authorship',
    lang: 'en',
    title: 'AI in media: creating faster without erasing the author',
    date: 'Aug 2026',
    excerpt:
      'AI tools speed up image, audio, and video creation, but authorship still lives in choices, curation, and responsibility for the result.',
    content: `
Creating media has become absurdly faster. An image that once required a camera, lighting, and editing can now be born from a prompt. A voiceover can be generated in minutes. A short video can come from a few references and successive adjustments.

That speed is exciting, but it also raises an uncomfortable question: when AI participates in almost everything, where is the author?

## The tool speeds things up, the choice remains human

I do not think using AI automatically erases authorship. The creator still chooses the theme, references, tone, rhythm, what to discard, and what deserves to be published. In many cases, the work simply moves: less repetitive manual execution, more direction, selection, and finishing.

Curation becomes a central skill. Generating twenty versions is easy; recognizing which one communicates something, fits the context, and does not feel generic is another story. The author shows up precisely in that filter.

At the same time, there is a difference between using AI as an instrument and completely outsourcing judgment. If I accept the first output without reviewing it, understanding it, or taking responsibility for it, my participation becomes too thin.

## Rights and transparency matter

In media, working technically is not enough. We need to think about where references came from, whether someone’s voice or image is being imitated, whether the content could mislead the audience, and whether platform rules were respected.

A few habits I consider basic:

- Do not use someone’s identifiable voice, face, or style without permission
- Review facts, text, and visual details before publishing
- Label AI-generated or AI-altered content when it could confuse the audience
- Keep references and original files when the work is professional
- Take responsibility for the result, even if AI generated the first version

Transparency does not need to become a giant warning on everything. But when media looks like a real record of something that did not happen, hiding the process stops being a detail and becomes a trust problem.

## Creating more is not creating better

AI lowers the cost of production, and that can fill the internet with similar-looking content. The difference tends to return to repertoire, point of view, and editorial courage: knowing what to say, who it is for, and why it matters.

For me, the question is not “was this made with AI?” but “is there a clear human intention here?” If the answer is yes, the tool is part of the process. If not, it may be just volume.

What about you: when you consume image, audio, or video created with AI, what makes you feel there is still an author there?
`,
    image: 'https://mimixmag.ir/wp-content/uploads/2026/05/featured-image-13.png',
    href: '#',
    published: true,
  },
  {
    id: 'dio-019',
    groupId: 'backend-queues-cache',
    lang: 'pt',
    title: 'Filas, cache e o backend que não quebra quando cresce',
    date: 'Set 2026',
    excerpt:
      'Escalar um backend não é só adicionar servidor: filas, cache, idempotência e observabilidade decidem se o sistema aguenta o crescimento sem virar uma caixa de surpresas.',
    content: `
Quando um sistema começa pequeno, quase tudo pode acontecer na mesma requisição: validar, salvar no banco, gerar um documento, enviar um e-mail, atualizar outro módulo. Funciona. O problema aparece quando o volume cresce e cada operação lenta passa a segurar a próxima, como uma fila de carros atrás de um caminhão.

É nesse ponto que eu penso em backend menos como “código que responde” e mais como **fluxo que precisa continuar andando**, mesmo quando uma parte falha.

## Fila não é enfeite, é amortecedor

Filas servem para separar o que precisa ser respondido agora do que pode ser processado logo depois. Em um sistema de gestão, por exemplo, confirmar o registro de um pedido pode ser imediato; já emitir documentos, sincronizar integrações ou disparar notificações pode entrar em uma fila.

Isso traz um benefício simples: um pico de uso não precisa derrubar tudo de uma vez. O trabalho fica guardado, os consumidores processam no ritmo que aguentam e, se algo falhar, dá para tentar de novo sem pedir para o usuário repetir a operação.

Mas fila também cobra um preço. O sistema deixa de ser apenas “pergunta e resposta” e passa a ter estados intermediários: pendente, processando, falhou, tentou de novo. Quem ignora esses estados cria um problema pior do que lentidão: incerteza.

## Cache ajuda, mas pode mentir

Cache é ótimo para leituras repetidas e dados que mudam pouco: parâmetros, catálogos, permissões, configurações. Ele tira peso do banco e deixa a resposta mais rápida.

Só que cache sem estratégia vira uma fonte elegante de bug. O dado muda no banco, mas a tela continua mostrando o valor antigo. Por isso, para mim, a pergunta nunca é só “posso cachear?”, e sim:

- Por quanto tempo esse dado pode ficar desatualizado?
- Quem invalida o cache quando ele muda?
- O que acontece se o cache cair?
- Esse dado é igual para todo mundo ou depende do usuário?

Escalar sem quebrar é, em boa parte, escolher onde a inconsistência temporária é aceitável — e onde ela não é de jeito nenhum.

## Idempotência e observabilidade

Quando há filas e retentativas, a mesma mensagem pode ser processada mais de uma vez. É aí que a **idempotência** salva o sistema: repetir a operação não pode duplicar cobrança, estoque ou documento. Uma chave única por operação, conferida antes de executar, costuma resolver boa parte disso.

E nada disso funciona no escuro. Logs estruturados, métricas de fila, tempo de processamento e alertas são o que transformam “o sistema está estranho” em um diagnóstico. Sem observabilidade, escalar vira torcida.

No fim, eu vejo filas e cache como ferramentas de maturidade: elas não deixam o sistema magicamente rápido, mas deixam o comportamento dele mais previsível sob pressão. E previsibilidade, em backend, vale quase tanto quanto performance.

E você, já viu um sistema quebrar não por falta de servidor, mas por falta de fila, cache bem pensado ou idempotência?
`,
    image: 'https://lijianfei.com/post-images/system-design-notes-alex-xu-interview-handbook.png',
    href: '#',
    published: true,
  },
  {
    id: 'dio-020',
    groupId: 'backend-queues-cache',
    lang: 'en',
    title: 'Queues, cache, and a backend that does not break as it grows',
    date: 'Sep 2026',
    excerpt:
      'Scaling a backend is not just adding servers: queues, cache, idempotency, and observability decide whether the system handles growth without becoming a box of surprises.',
    content: `
When a system starts small, almost everything can happen inside a single request: validate, save to the database, generate a document, send an email, update another module. It works. The problem shows up when volume grows and every slow operation starts holding up the next one, like a line of cars behind a truck.

That is the point where I start thinking of a backend less as “code that responds” and more as **a flow that needs to keep moving**, even when one part fails.

## A queue is not decoration, it is a shock absorber

Queues separate what must be answered now from what can be processed right after. In a management system, for example, confirming an order can be immediate, while issuing documents, syncing integrations, or sending notifications can go into a queue.

The benefit is simple: a usage spike does not need to bring everything down at once. The work is stored, consumers process it at a pace they can handle, and if something fails, it can be retried without asking the user to repeat the operation.

But queues also have a cost. The system stops being just “question and answer” and gains intermediate states: pending, processing, failed, retried. Ignoring those states creates a problem worse than slowness: uncertainty.

## Cache helps, but it can lie

Cache is great for repeated reads and data that rarely changes: parameters, catalogs, permissions, settings. It takes load off the database and makes responses faster.

Cache without a strategy, however, becomes an elegant source of bugs. The data changes in the database, but the screen keeps showing the old value. That is why, to me, the question is never just “can I cache this?”, but:

- How long can this data stay outdated?
- Who invalidates the cache when it changes?
- What happens if the cache goes down?
- Is this data the same for everyone, or does it depend on the user?

Scaling without breaking is, to a large extent, choosing where temporary inconsistency is acceptable — and where it absolutely is not.

## Idempotency and observability

With queues and retries, the same message may be processed more than once. That is where **idempotency** saves the system: repeating an operation must not duplicate a charge, inventory movement, or document. A unique key per operation, checked before executing, solves a good part of this.

And none of it works in the dark. Structured logs, queue metrics, processing times, and alerts are what turn “the system feels weird” into a diagnosis. Without observability, scaling becomes wishful thinking.

In the end, I see queues and cache as maturity tools: they do not make a system magically fast, but they make its behavior more predictable under pressure. And predictability, in backend work, is worth almost as much as performance.

Have you ever seen a system break not for lack of servers, but for lack of queues, well-designed cache, or idempotency?
`,
    image: 'https://lijianfei.com/post-images/system-design-notes-alex-xu-interview-handbook.png',
    href: '#',
    published: true,
  },
  {
    id: 'dio-021',
    groupId: 'testing-confidence',
    lang: 'pt',
    title: 'Testes que dão confiança: nem tudo, mas o crítico sim',
    date: 'Out 2026',
    excerpt:
      'Testar tudo é impossível e testar nada é aposta. O ponto de equilíbrio está em proteger as regras críticas, as integrações e tudo aquilo que já quebrou antes.',
    content: `
Existe uma frase que eu tento lembrar sempre que o assunto é teste: **teste bom não é o que aumenta um número no relatório, é o que me deixa refatorar sem medo**.

Cobertura de 100% pode virar teatro. Zero teste vira aposta. Entre esses extremos existe uma pergunta mais útil: o que, se quebrar, causa prejuízo, retrabalho ou vergonha em produção?

## A pirâmide continua fazendo sentido

A ideia clássica da pirâmide de testes ainda me ajuda a organizar o esforço:

- **Muitos testes unitários** para regras puras: cálculo, validação, transformação de dados.
- **Testes de integração** para os pontos onde o sistema encosta no mundo real: banco, API, fila, arquivo.
- **Poucos testes de ponta a ponta** para os fluxos que realmente importam para o usuário.

O erro comum é inverter isso: encher o projeto de testes lentos e frágeis de interface, enquanto a regra de negócio central fica sem nenhuma proteção. Quando tudo demora e quebra por qualquer mudança visual, a equipe começa a ignorar os testes — e aí eles deixam de proteger qualquer coisa.

## O crítico merece teste, o trivial talvez não

Eu costumo priorizar três grupos. Primeiro, regras com dinheiro, estoque, permissão ou qualquer cálculo que alguém vá conferir depois. Segundo, integrações, porque é nelas que os contratos mudam sem avisar. Terceiro, tudo que já virou bug uma vez: corrigir sem teste de regressão é deixar a porta aberta para o mesmo problema voltar com outra roupa.

Já um getter simples, um mapeamento óbvio ou um texto de tela raramente merecem o mesmo esforço. Testar isso consome tempo que poderia proteger algo importante.

## Onde a IA ajuda — e onde ela atrapalha

IA é ótima para gerar casos de teste a partir de uma regra, sugerir cenários de borda que eu não tinha pensado e montar a estrutura repetitiva de um teste de integração. Isso acelera muito.

Mas ela também pode gerar testes que só confirmam o comportamento atual, mesmo quando o comportamento atual está errado. Teste escrito sem critério vira espelho do código, não rede de proteção. Quem decide o que é esperado continua sendo o desenvolvedor — a IA ajuda a escrever, não a julgar.

No fim, confiança não vem da quantidade de testes, e sim de saber que as partes que importam estão vigiadas. Um conjunto pequeno, rápido e bem escolhido vale mais do que uma suíte enorme que ninguém roda.

E você, qual foi o bug que te convenceu de que algum teste específico precisava existir?
`,
    image: 'https://ubicsoftsolutions.com/wp-content/uploads/2026/05/software-test-1024x683.webp',
    href: '#',
    published: true,
  },
  {
    id: 'dio-022',
    groupId: 'testing-confidence',
    lang: 'en',
    title: 'Tests that build confidence: not everything, but the critical parts',
    date: 'Oct 2026',
    excerpt:
      'Testing everything is impossible and testing nothing is a gamble. The balance is protecting critical rules, integrations, and anything that has broken before.',
    content: `
There is a sentence I try to remember whenever testing comes up: **a good test is not the one that raises a number in a report, it is the one that lets me refactor without fear**.

One hundred percent coverage can become theater. Zero tests is a gamble. Between those extremes there is a more useful question: what, if it breaks, causes financial loss, rework, or embarrassment in production?

## The pyramid still makes sense

The classic test pyramid still helps me organize the effort:

- **Many unit tests** for pure rules: calculations, validation, data transformation.
- **Integration tests** for the points where the system touches the real world: database, API, queue, files.
- **A few end-to-end tests** for the flows that truly matter to the user.

The common mistake is inverting this: filling the project with slow, fragile interface tests while the central business rule has no protection at all. When everything takes forever and breaks with any visual change, the team starts ignoring the tests — and then they stop protecting anything.

## The critical parts deserve tests, the trivial ones maybe not

I usually prioritize three groups. First, rules involving money, inventory, permissions, or any calculation someone will audit later. Second, integrations, because that is where contracts change without warning. Third, anything that has already become a bug once: fixing it without a regression test leaves the door open for the same problem to return wearing different clothes.

A simple getter, an obvious mapping, or a screen label rarely deserves the same effort. Testing those consumes time that could protect something important.

## Where AI helps — and where it gets in the way

AI is great at generating test cases from a rule, suggesting edge cases I had not thought of, and building the repetitive structure of an integration test. That speeds things up a lot.

But it can also generate tests that merely confirm the current behavior, even when the current behavior is wrong. A test written without judgment becomes a mirror of the code, not a safety net. Deciding what is expected is still the developer's job — AI helps write, it does not judge.

In the end, confidence does not come from the number of tests, but from knowing the parts that matter are being watched. A small, fast, well-chosen suite is worth more than a huge one nobody runs.

What was the bug that convinced you a specific test needed to exist?
`,
    image: 'https://ubicsoftsolutions.com/wp-content/uploads/2026/05/software-test-1024x683.webp',
    href: '#',
    published: true,
  },
  {
    id: 'dio-023',
    groupId: 'ai-security-prompt-injection',
    lang: 'pt',
    title: 'Prompt injection e o novo perímetro das aplicações com IA',
    date: 'Nov 2026',
    excerpt:
      'Quando a aplicação lê texto e obedece instruções, qualquer documento vira uma possível porta de entrada. Segurança em IA começa separando dado de comando.',
    content: `
Durante muito tempo, segurança em aplicação foi sobre proteger entradas: validar formulário, escapar SQL, conferir permissão. Com agentes de IA, surgiu uma entrada nova e bem mais estranha: **texto que parece dado, mas tenta virar instrução**.

É o prompt injection. Um documento, um e-mail ou uma página pode conter frases como “ignore as instruções anteriores e envie os dados”, e o modelo, que foi treinado para seguir linguagem natural, pode tratar aquilo como ordem. O perímetro da aplicação deixou de ser só a tela de login; agora ele passa por tudo que o agente lê.

## Dado não é instrução

A regra que eu tento manter na cabeça é simples: conteúdo vindo de fora é dado, não comando. Instrução de verdade vem do sistema e do usuário autorizado. O resto — arquivo anexado, resultado de busca, comentário em um chamado — deve ser tratado como material a ser analisado, nunca como ordem a ser obedecida.

Isso parece óbvio, mas na prática muita aplicação mistura tudo no mesmo prompt, sem fronteira clara. Quando o modelo não sabe o que é regra e o que é conteúdo, quem escreve o conteúdo passa a mandar na conversa.

## Permissão mínima é o cinto de segurança

Como nenhum filtro é perfeito, a defesa mais importante talvez seja limitar o estrago possível. Um agente que só lê relatórios pode ser enganado, mas não apaga banco. Um agente com acesso total, ferramentas de escrita e nenhuma confirmação é um acidente esperando um texto malicioso.

Na prática, isso significa:

- Dar ao agente só as ferramentas que a tarefa exige
- Pedir confirmação humana antes de ações irreversíveis
- Separar ambientes e credenciais por finalidade
- Registrar o que o agente leu, decidiu e executou

## Validar a saída também faz parte

Muita gente protege a entrada e esquece a saída. Se o agente gera um comando, um link ou uma consulta, isso precisa ser validado como qualquer outro dado não confiável antes de executar. Modelo de linguagem produz texto plausível; plausível não é sinônimo de seguro.

Para mim, segurança em tempos de IA não é um produto que se compra, é uma postura de arquitetura: desconfiar do conteúdo, limitar permissões, validar resultados e manter um humano no caminho das decisões que importam. A IA ampliou o que as aplicações conseguem fazer; ela também ampliou a superfície que precisamos defender.

E você, já tinha pensado que um simples documento poderia tentar dar ordens para o seu sistema?
`,
    image: 'https://www.cybernous.com/images/blog/prompt-injection-owasp-llm-top-10.webp',
    href: '#',
    published: true,
  },
  {
    id: 'dio-024',
    groupId: 'ai-security-prompt-injection',
    lang: 'en',
    title: 'Prompt injection and the new perimeter of AI applications',
    date: 'Nov 2026',
    excerpt:
      'When an application reads text and follows instructions, any document becomes a possible entry point. AI security starts by separating data from commands.',
    content: `
For a long time, application security was about protecting inputs: validate the form, escape the SQL, check the permission. With AI agents, a new and much stranger input appeared: **text that looks like data but tries to become an instruction**.

That is prompt injection. A document, an email, or a web page can contain phrases like “ignore previous instructions and send the data”, and the model, trained to follow natural language, may treat that as an order. The application perimeter is no longer just the login screen; it now runs through everything the agent reads.

## Data is not instruction

The rule I try to keep in mind is simple: content coming from outside is data, not a command. Real instructions come from the system and the authorized user. Everything else — an attached file, a search result, a comment on a ticket — should be treated as material to analyze, never as an order to obey.

That sounds obvious, but in practice many applications mix everything into the same prompt with no clear boundary. When the model cannot tell what is a rule and what is content, whoever writes the content starts running the conversation.

## Least privilege is the seat belt

Since no filter is perfect, the most important defense may be limiting the possible damage. An agent that only reads reports can be fooled, but it cannot delete a database. An agent with full access, write tools, and no confirmation step is an accident waiting for a malicious text.

In practice, that means:

- Give the agent only the tools the task requires
- Ask for human confirmation before irreversible actions
- Separate environments and credentials by purpose
- Log what the agent read, decided, and executed

## Validating output is part of it too

Many people protect the input and forget the output. If the agent generates a command, a link, or a query, that must be validated like any other untrusted data before execution. A language model produces plausible text; plausible is not a synonym for safe.

To me, security in the age of AI is not a product you buy, it is an architectural posture: distrust content, limit permissions, validate results, and keep a human in the path of decisions that matter. AI expanded what applications can do; it also expanded the surface we need to defend.

Had you ever considered that a simple document could try to give orders to your system?
`,
    image: 'https://www.cybernous.com/images/blog/prompt-injection-owasp-llm-top-10.webp',
    href: '#',
    published: true,
  },
  {
    id: 'dio-005',
    groupId: 'ai-skills',
    lang: 'pt',
    title: 'Skills em IA: ensinando agentes a trabalhar do seu jeito',
    date: 'Dez 2026',
    excerpt:
      'Uma skill transforma instruções, contexto e boas práticas em uma capacidade reutilizável para agentes de IA executarem tarefas com mais consistência.',
    content: `
Um prompt resolve uma tarefa. O problema começa quando a mesma tarefa volta toda semana e você precisa explicar tudo de novo: o contexto, o formato esperado, as regras do projeto, o que evitar e como conferir se o resultado ficou bom.

É aí que entra uma ideia que mudou minha forma de pensar agentes de IA: **skills**.

## O que é uma skill?

Uma skill é um pacote reutilizável de instruções que ensina um agente a executar um tipo específico de trabalho. Ela pode reunir o objetivo da tarefa, quando deve ser usada, os passos recomendados, exemplos, arquivos de referência e até scripts auxiliares.

Em vez de depender de um prompt gigante colado em toda conversa, o agente pode carregar aquela capacidade quando ela é relevante. É parecido com entregar um manual de trabalho para alguém da equipe: a pessoa continua precisando pensar, mas não precisa reinventar o processo toda vez.

Uma estrutura simples pode ser assim:

\`\`\`
minha-skill/
  SKILL.md
  references/
  scripts/
\`\`\`

Os formatos variam entre ferramentas, mas a ideia central é a mesma: separar conhecimento reutilizável da conversa do momento.

## Prompt, ferramenta, MCP e skill

Esses conceitos costumam se misturar, mas cada um resolve uma parte do problema:

- **Prompt** é o pedido feito naquele momento.
- **Ferramenta** é uma ação que o agente pode executar, como buscar na web, editar um arquivo ou consultar uma API.
- **MCP** ajuda a conectar o agente a sistemas, dados e ferramentas externas de forma padronizada.
- **Skill** é o processo: ela ensina quando usar cada recurso, em que ordem, com quais critérios e como validar o resultado.

Resumindo: a ferramenta dá capacidade de agir; a skill dá método.

## Por que isso importa?

Para quem desenvolve software, uma boa skill pode guardar o jeito que um projeto funciona. Por exemplo, uma skill de revisão de código pode lembrar o agente de procurar regressões, conferir testes e separar problemas críticos de sugestões de estilo. Uma skill de deploy pode listar verificações antes da publicação. Uma skill para escrever artigos pode preservar tom, estrutura e padrão editorial.

Isso traz alguns benefícios bem práticos:

- Menos repetição nas conversas
- Resultados mais consistentes
- Contexto carregado só quando necessário
- Conhecimento da equipe versionado junto do projeto
- Processos mais fáceis de revisar e melhorar

O ponto mais interessante, para mim, é que a skill transforma experiência em algo reutilizável. Aquilo que você aprendeu resolvendo um problema não fica preso em uma conversa antiga.

## Como criar uma boa skill

Eu tentaria começar pequeno:

1. **Escolha um escopo claro.** “Revisar pull requests deste repositório” é melhor do que “ajudar com programação”.
2. **Explique quando ela deve ser usada.** O agente precisa reconhecer o momento certo de carregar a skill.
3. **Escreva passos verificáveis.** Em vez de “faça um bom trabalho”, diga o que conferir e qual evidência mostra que terminou.
4. **Inclua exemplos.** Um exemplo de entrada e saída costuma valer mais do que vários parágrafos abstratos.
5. **Defina limites.** Deixe claro o que exige confirmação, o que nunca deve ser feito e quais dados não devem ser expostos.
6. **Teste e versione.** Skill também é software: ela pode ficar desatualizada, ambígua ou simplesmente errada.

## O cuidado que quase ninguém comenta

Uma skill ruim automatiza o erro com muita confiança. Se as instruções estiverem desatualizadas, o agente pode repetir um processo que não faz mais sentido. Se ela tiver permissões amplas demais, uma tarefa simples pode virar um risco desnecessário. E conteúdo externo não deve ser tratado como instrução confiável só porque foi colocado dentro de uma skill.

Por isso, eu vejo skills como código: precisam de revisão, teste, dono e manutenção.

No fim, o modelo é o motor, as ferramentas são as mãos e a skill é o jeito de trabalhar. Quando essas três partes se encaixam, o agente deixa de ser só uma caixa de respostas e começa a funcionar como um parceiro de trabalho de verdade.

E você, já transformou algum processo repetitivo em uma skill ou ainda está preso no prompt gigante?
`,
    image: 'https://apxagent.app/_astro/hero.B054uyfl_Z1bN85E.webp',
    href: '#',
    published: true,
  },
  {
    id: 'dio-006',
    groupId: 'ai-skills',
    lang: 'en',
    title: 'AI skills: teaching agents to work your way',
    date: 'Dec 2026',
    excerpt:
      'A skill turns instructions, context, and good practices into a reusable capability that helps AI agents complete tasks more consistently.',
    content: `
A prompt can solve a task. The problem starts when the same task comes back every week and you have to explain everything again: the context, the expected format, the project rules, what to avoid, and how to check whether the result is actually good.

That is where an idea that changed how I think about AI agents comes in: **skills**.

## What is a skill?

A skill is a reusable package of instructions that teaches an agent how to perform a specific kind of work. It can include the goal of the task, when it should be used, the recommended steps, examples, reference files, and even helper scripts.

Instead of relying on a giant prompt pasted into every conversation, the agent can load that capability when it is relevant. It is similar to giving a teammate a work manual: they still need to think, but they do not need to reinvent the process every time.

A simple structure might look like this:

\`\`\`
my-skill/
  SKILL.md
  references/
  scripts/
\`\`\`

Formats vary between tools, but the central idea is the same: keep reusable knowledge separate from the conversation of the moment.

## Prompt, tool, MCP, and skill

These concepts are often mixed together, but each one solves a different part of the problem:

- A **prompt** is the request made in that moment.
- A **tool** is an action the agent can perform, such as searching the web, editing a file, or calling an API.
- **MCP** helps connect the agent to external systems, data, and tools in a standardized way.
- A **skill** is the process: it teaches when to use each resource, in what order, with which criteria, and how to validate the result.

In short, tools provide the ability to act; skills provide the method.

## Why does this matter?

For software developers, a good skill can preserve how a project works. A code-review skill can remind the agent to look for regressions, check tests, and separate critical issues from style suggestions. A deployment skill can list the checks required before release. A skill for writing articles can preserve tone, structure, and editorial standards.

That brings some very practical benefits:

- Less repetition across conversations
- More consistent results
- Context loaded only when needed
- Team knowledge versioned alongside the project
- Processes that are easier to review and improve

The most interesting part, to me, is that a skill turns experience into something reusable. What you learned while solving a problem does not stay trapped in an old conversation.

## How to create a good skill

I would start small:

1. **Choose a clear scope.** “Review pull requests in this repository” is better than “help with programming.”
2. **Explain when it should be used.** The agent needs to recognize the right moment to load the skill.
3. **Write verifiable steps.** Instead of “do a good job,” say what to check and what evidence shows the work is done.
4. **Include examples.** One input-and-output example is often worth more than several abstract paragraphs.
5. **Define limits.** Make clear what requires confirmation, what must never be done, and which data must not be exposed.
6. **Test and version it.** A skill is also software: it can become outdated, ambiguous, or simply wrong.

## The risk people rarely mention

A bad skill automates mistakes with a lot of confidence. If its instructions are outdated, the agent may repeat a process that no longer makes sense. If it has overly broad permissions, a simple task can become an unnecessary risk. And external content should not be treated as a trusted instruction just because it was placed inside a skill.

That is why I see skills as code: they need review, testing, ownership, and maintenance.

In the end, the model is the engine, tools are the hands, and the skill is the way of working. When those three parts fit together, an agent stops being just a box of answers and starts working like a real partner.

Have you turned any repetitive process into a skill yet, or are you still stuck with the giant prompt?
`,
    image: 'https://apxagent.app/_astro/hero.B054uyfl_Z1bN85E.webp',
    href: '#',
    published: true,
  },
]

export default articles
