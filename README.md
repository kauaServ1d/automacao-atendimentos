# Automação de Atendimentos

Central de atendimento com chatbot feita em **HTML, CSS e JavaScript puro** (sem frameworks e sem backend), pensada para demonstrar como uma pequena empresa pode automatizar o primeiro atendimento ao cliente.

O projeto roda em **modo demo**: as conversas de exemplo são fictícias e todos os dados ficam salvos apenas no navegador, usando `localStorage`. Nenhuma informação é enviada para servidor algum.

## Funcionalidades

- **Chatbot com fluxos automáticos**
  - Menu de opções numerado (preços, horários, agendamento, endereço, pagamento e falar com humano);
  - Respostas por palavra-chave, sem diferenciar maiúsculas ou acentos (ex.: “qual o preço?”, “quero agendar”, “falar com humano”);
  - Fluxo de agendamento que pergunta o dia/período e confirma o pedido;
  - Detecção de urgência (ex.: “urgente”, “sem acesso”), que transfere o cliente para a fila com prioridade alta;
  - Transbordo automático para humano quando o cliente pede ou quando o bot não entende a mensagem duas vezes seguidas;
  - Encerramento automático quando o cliente diz “obrigado” / “era isso”.
- **Fila de atendimentos com prioridade e status**
  - Status por conversa: com o bot, na fila, com humano e resolvido;
  - Prioridades alta, média e baixa, editáveis na conversa;
  - Fila ordenada por prioridade e, em caso de empate, por quem espera há mais tempo;
  - Busca por nome/assunto e filtros por status.
- **Respostas rápidas (modelos de mensagem)**
  - Modelos prontos (saudação, aguardando retorno, confirmar agendamento e encerramento);
  - Clique no modelo para enviar como atendente, assumindo a conversa;
  - Cadastro de novos modelos pela interface.
- **Métricas simples**
  - Atendimentos criados hoje;
  - Conversas aguardando na fila;
  - Tempo médio simulado de primeira resposta do bot;
  - Quantidade e percentual de atendimentos resolvidos pelo bot x por humano.
- **Interface de central de atendimento**
  - Lista de conversas à esquerda, chat no meio e painel de automações à direita;
  - Responsiva: em telas menores as áreas se adaptam e, no celular, viram abas (Conversas / Chat / Automações);
  - Botão para criar uma nova conversa de teste e para restaurar a demo.

## Tecnologias

- HTML5 semântico
- CSS3 (Grid, Flexbox e media queries para celular, tablet e computador)
- JavaScript puro (ES6+), sem bibliotecas
- `localStorage` para persistir conversas, fila e modelos no navegador

> Observação: por ser um projeto de estudo/portfólio, não há integração real com WhatsApp ou outro canal de mensagens, nem backend. A stack de PHP/MySQL não é usada nesta versão; a ideia foi manter tudo executável só abrindo o arquivo no navegador.

## Como rodar

Não precisa instalar nada.

**Opção 1 — abrir direto:** abra o arquivo `index.html` no navegador.

**Opção 2 — servidor local** (recomendado para testar como site):

```bash
# dentro da pasta do projeto
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000` no navegador.

Para testar o chatbot, crie uma nova conversa e envie mensagens como `1`, `qual o preço?`, `quero agendar`, `falar com humano` ou `obrigado`. Os dados ficam no `localStorage`; use o botão **Restaurar demo** para voltar às conversas de exemplo.

## Estrutura de pastas

```text
automacao-atendimentos/
├── index.html      # Estrutura da central de atendimento
├── css/
│   └── style.css   # Estilos e responsividade (celular/tablet/computador)
├── js/
│   └── app.js      # Chatbot, fila, respostas rápidas, métricas e localStorage
└── README.md
```

## Autor

**Kauã Silva de Souza Levino** — Técnico em Desenvolvimento de Sistemas

- GitHub: https://github.com/kauaServ1d
- LinkedIn: https://www.linkedin.com/in/kauã-silva-de-souza-levino-679a1b322
