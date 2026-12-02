import type { DirectMarketContent } from '../types'

const pt: DirectMarketContent = {
  market: 'schools',
  lang: 'pt',
  docTitle: 'Sistema de reservas para escolas e cursos | Likwiid',
  description:
    'Reservas de cursos e aulas no site da sua escola: lugares por sessão, cursos de vários dias e um sinal por cartão que garante o lugar. Sem comissões.',
  crumb: 'Escolas e cursos',
  eyebrow: 'Likwiid Direct para escolas e cursos',
  h1: 'Reservas de cursos e aulas no site da sua escola, com o lugar pago antes do dia.',
  lead: 'O aluno escolhe a data e paga um sinal que lhe garante o lugar, no site da sua escola. Cada reserva chega diretamente a si.',
  intro: [
    'Uma escola de condução ou de náutica, uma escola de surf ou de línguas, uma aula de cozinha, uma visita guiada: todas vendem um lugar numa sessão com data, e a maioria ainda fecha essas reservas por telefone, WhatsApp e e-mail. Cada lugar custa várias mensagens para combinar a data, pedir os dados e cobrar o sinal, e mesmo assim uma sessão pode ficar com um lugar vazio ou com um aluno a mais.',
    'O Likwiid Direct recebe essas reservas no site que já tem. Cada sessão tem o seu número de lugares, o aluno vê quantos restam, e um sinal por cartão ou um pedido garante o lugar. O dinheiro vai para a sua própria conta de pagamentos, sem comissão por reserva.',
  ],
  demo: 'escuela-likwiid',
  ctaDemo: 'Experimente a demo da escola',
  ctaTalk: 'Faça uma pergunta',
  demoNote:
    'A Escuela Likwiid é uma escola de vela fictícia, em espanhol e inglês, com cursos de vários dias, lugares por sessão e um passo de documentos. É uma demo, não a escola real mais abaixo. Os ficheiros ficam no seu browser e o pagamento é simulado.',
  sections: [
    {
      kind: 'proof',
      id: 'proof',
      title: 'Já em funcionamento numa escola náutica em Valência',
      body: 'A Escuela Náutica de Valencia dá o curso de Licencia de Navegación, com aulas práticas no seu próprio barco e cinco lugares por dia. Desde 15 de outubro de 2026, os alunos escolhem um dia de curso, preenchem os dados e pagam por cartão o sinal do lugar, no domínio da escola e na conta Stripe da própria escola. A escola gere os dias e os lugares no seu próprio painel, e junta à mesma lista os alunos que reservam por telefone. Construímos essa página para a escola. O Likwiid Direct é a mesma ideia, preparada para escolas e cursos como o seu.',
      linkLabel: 'Veja como funciona a página de reservas da escola',
      to: '/work/escuela-nautica-valencia',
    },
    {
      kind: 'points',
      id: 'today',
      title: 'Onde as reservas de cursos correm mal',
      items: [
        'Cada lugar custa várias mensagens de WhatsApp ou chamadas para combinar a data, pedir os dados e cobrar o sinal.',
        'Duas pessoas ficam com o último lugar da mesma sessão, porque a lista anda entre um caderno e uma conversa.',
        'Um aluno diz que sim, nunca paga o sinal, e o lugar fica vazio.',
        'Um curso de vários dias é reservado como uma aula isolada, e as datas perdem-se nas mensagens.',
        'As plataformas de reservas ficam com uma comissão sobre cada lugar que vendem.',
      ],
    },
    {
      kind: 'steps',
      id: 'flow',
      title: 'Como corre uma reserva de curso',
      items: [
        { title: 'Escolher o curso ou a aula', desc: 'Um curso de carta, uma aula de surf, uma aula de cozinha ou uma visita, cada um com as suas datas, horários e lugares.' },
        { title: 'Escolher a sessão', desc: 'O aluno vê as sessões que abriu e quantos lugares restam. Um curso de vários dias é uma só sessão com todos os dias incluídos.' },
        { title: 'Juntar o que precisa', desc: 'Aluguer de equipamento, materiais ou um transfer, com preço por pessoa ou por reserva e o total sempre à vista.' },
        { title: 'Enviar os documentos', desc: 'Quando o curso pede um documento de identificação ou um certificado, o aluno envia-o ao reservar, com a indicação de durante quanto tempo é guardado.' },
        { title: 'Sinal ou pedido', desc: 'Um sinal por cartão garante o lugar, ou a reserva fica como pedido até a escola a verificar e confirmar.' },
      ],
    },
    {
      kind: 'cards',
      id: 'handles',
      title: 'O que o Likwiid Direct trata pela sua escola',
      items: [
        { title: 'Lugares por sessão', desc: 'Cada aula, dia de curso ou saída tem o seu número de lugares. O aluno vê quantos restam e entra na lista de espera quando esgota.' },
        { title: 'Cursos de vários dias, numa só reserva', desc: 'Um curso de vários dias é uma única reserva com todas as datas, e não aulas isoladas marcadas uma a uma.' },
        { title: 'Um sinal que garante o lugar', desc: 'O aluno paga um sinal por cartão no momento em que se decide, na sua própria conta de pagamentos. O restante paga-se à chegada.' },
        { title: 'Documentos antes da primeira aula', desc: 'Cada curso indica os documentos de que precisa. O aluno envia-os ao reservar, e a escola marca cada um como recebido ou verificado no painel.' },
        { title: 'Sessões canceladas em crédito', desc: 'Cancele uma sessão no painel e os alunos inscritos recebem crédito para outra data, em vez de reembolsos a tratar um a um.' },
        { title: 'Um painel para a secretaria', desc: 'Reservas para pesquisar e exportar, pedidos para aprovar ou recusar e um calendário que bloqueia com um clique.' },
      ],
    },
    {
      kind: 'panel',
      id: 'limits',
      title: 'O que não faz por si',
      paragraphs: [
        'O Likwiid Direct recolhe a reserva, o sinal e os documentos. Não verifica um documento nem um certificado em nenhum registo oficial, nem decide quem está pronto para um curso. Põe à sua frente o que o aluno enviou antes do dia.',
        'Algumas escolas precisam de mais do que uma reserva. A página da escola de Valência também preenche o formulário oficial da licença com os dados de cada reserva, e isso foi feito para essa escola. Se a sua precisar de algo parecido, pergunte, e dizemos-lhe por escrito o que implica e quanto custa.',
      ],
    },
  ],
  faqTitle: 'Perguntas que as escolas nos fazem',
  faq: [
    {
      q: 'Serve para uma escola que não seja náutica?',
      a: 'Sim. Tudo o que se vende como um lugar numa sessão com data funciona da mesma forma: aulas de condução, cursos de surf ou de vela, cursos de línguas, aulas de cozinha ou de artesanato, visitas guiadas. A escola define as sessões, os lugares e o preço.',
    },
    {
      q: 'É possível reservar um curso de vários dias?',
      a: 'Sim. Um curso é configurado em sessões que podem durar vários dias, e cada sessão é uma única reserva com todas as datas e o seu próprio número de lugares.',
    },
    {
      q: 'O aluno precisa de instalar uma app ou de criar conta?',
      a: 'Não. O aluno reserva no seu site, no browser de qualquer telemóvel, só com o nome e o contacto. Não há conta para criar.',
    },
    {
      q: 'Funciona na língua dos meus alunos?',
      a: 'Hoje os passos da reserva existem em inglês, francês, espanhol, português e polaco. Cada passo, cada etiqueta e cada preço aparece na língua que o aluno escolhe. Precisa de outra língua? Pergunte e dizemos-lhe o que é preciso.',
    },
    {
      q: 'Posso manter o site que tenho?',
      a: 'Sim. A página de reservas fica no site que já tem, e somos nós que a instalamos. Se o site precisar de ser refeito, também o fazemos.',
    },
    {
      q: 'Quanto custa, e cobram comissão?',
      a: 'Não há comissão sobre nenhuma reserva. Uma página de reservas no site que já tem custa de 300 a 600 €, uma única vez. Um site novo completo com reservas custa de 900 a 1700 €, uma única vez. Ou então alojamos nós a página por 15 € por mês, sem custo de instalação.',
    },
  ],
  closingTitle: 'Conte-nos como a sua escola reserva hoje',
  closingBody:
    'Envie-nos os seus cursos, quantos lugares tem cada sessão e como os alunos reservam hoje. Respondemos em 24 horas com a forma como o Likwiid Direct encaixaria, e com o que não faria.',
  directCrumb: 'Likwiid Direct',
  backToDirect: 'Tudo o que o Likwiid Direct faz',
  breadcrumbLabel: 'Navegação estrutural',
}

export default pt
