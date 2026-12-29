/**
 * ==========================================================================
 * MALHA - SCRIPTS DE INTERATIVIDADE E EXPERIÊNCIA DO USUÁRIO
 * Escrito em JavaScript moderno (ES6+), limpo e de alto desempenho.
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* -------------------------------------------------------------------------
   * 1. Controle do Cabeçalho e Sombra ao Rolar a Página
   * ------------------------------------------------------------------------- */
  const cabecalho = document.querySelector('.site-header');

  const atualizarSombraCabecalho = () => {
    if (window.scrollY > 20) {
      cabecalho?.classList.add('rolado');
    } else {
      cabecalho?.classList.remove('rolado');
    }
  };

  window.addEventListener('scroll', atualizarSombraCabecalho, { passive: true });
  atualizarSombraCabecalho();

  /* -------------------------------------------------------------------------
   * 2. Controle do Menu Mobile (Gaveta / Drawer Lateral)
   * ------------------------------------------------------------------------- */
  const botaoMenuMobile = document.querySelector('.botao-menu-mobile');
  const menuGaveta = document.querySelector('.menu-mobile-gaveta');
  const menuBackdrop = document.querySelector('.menu-mobile-backdrop');
  const linksMenuMobile = document.querySelectorAll('.menu-mobile-gaveta a');

  const abrirMenuMobile = () => {
    menuGaveta?.classList.add('ativo');
    menuBackdrop?.classList.add('ativo');
    document.body.style.overflow = 'hidden';
    botaoMenuMobile?.setAttribute('aria-expanded', 'true');
  };

  const fecharMenuMobile = () => {
    menuGaveta?.classList.remove('ativo');
    menuBackdrop?.classList.remove('ativo');
    document.body.style.overflow = '';
    botaoMenuMobile?.setAttribute('aria-expanded', 'false');
  };

  botaoMenuMobile?.addEventListener('click', () => {
    const estaAberto = menuGaveta?.classList.contains('ativo');
    if (estaAberto) {
      fecharMenuMobile();
    } else {
      abrirMenuMobile();
    }
  });

  menuBackdrop?.addEventListener('click', fecharMenuMobile);
  document.querySelectorAll('.menu-mobile-fechar-btn').forEach(btn => btn.addEventListener('click', fecharMenuMobile));

  linksMenuMobile.forEach(link => {
    link.addEventListener('click', fecharMenuMobile);
  });

  // Fechar menu mobile ao pressionar a tecla ESC
  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && menuGaveta?.classList.contains('ativo')) {
      fecharMenuMobile();
    }
  });

  /* -------------------------------------------------------------------------
   * 3. Assistente Rápido da Página Inicial
   * ------------------------------------------------------------------------- */
  const campoBuscaAssistente = document.querySelector('.assistente-input');
  const botaoBuscaAssistente = document.querySelector('.assistente-btn-enviar');
  const pilulasAtalho = document.querySelectorAll('.pilula-atalho');
  const caixaResposta = document.querySelector('.assistente-resposta-box');

  // Cada assunto tem palavras-chave, uma resposta e a página de destino.
  // "peso" maior vence quando a pergunta fala de dois assuntos ao mesmo tempo.
  const baseConhecimento = [
    {
      termos: ['preco', 'precos', 'plano', 'planos', 'valor', 'valores', 'custo', 'custa', 'custam', 'quanto', 'mensalidade', 'simular', 'contratar'],
      peso: 10,
      titulo: '⚡ Planos e Preços',
      resposta: 'O Guest Portal custa a partir de R$ 197/mês por CNPJ no plano On-Premise, ou R$ 549/mês por CNPJ no plano Cloud. A instalação é R$ 1.549, paga uma única vez. Os demais serviços são sob consulta.',
      url: '/planos'
    },
    {
      termos: ['privacidade', 'lgpd', 'dados pessoais'],
      peso: 5,
      titulo: '🔒 Privacidade e LGPD',
      resposta: 'Veja quais dados este site coleta, para que eles são usados e como pedir a exclusão.',
      url: '/privacidade'
    },
    {
      termos: ['posto', 'postos', 'gasolina', 'combustivel', 'combustiveis', 'conveniencia', 'frota', 'frotas'],
      peso: 3,
      titulo: '⛽ Postos de Combustível',
      resposta: 'Temos experiência no segmento de postos. O Guest Portal usa o Wi-Fi do posto para captar clientes e identificar empresas com frota pelo CNPJ.',
      url: '/produtos'
    },
    {
      termos: ['backup', 'backups', 'recuperacao', 'desastre', 'restaurar', 'restauracao', 'contingencia'],
      peso: 3,
      titulo: '💾 Backup e Recuperação',
      resposta: 'Criamos planos de contingência com backups automáticos e testes periódicos de restauração.',
      url: '/servicos'
    },
    {
      termos: ['chatbot', 'chatbots', 'bot', 'robo', 'ia', 'inteligencia artificial', 'agente', 'agentes', 'atendimento automatico'],
      peso: 2,
      titulo: '🤖 Chatbots e Agentes de IA',
      resposta: 'Criamos assistentes que atendem 24 horas por dia, tiram dúvidas, qualificam o contato e passam para um vendedor na hora certa.',
      url: '/servicos'
    },
    {
      termos: ['zammad', 'helpdesk', 'chamado', 'chamados', 'ticket', 'tickets', 'atendimento', 'suporte', 'central'],
      peso: 1,
      titulo: '💬 Central de Atendimento',
      resposta: 'Reunimos os atendimentos da sua equipe em uma única plataforma integrada ao WhatsApp, organizada por departamento.',
      url: '/servicos'
    },
    {
      termos: ['site', 'sites', 'landing page', 'landing pages', 'pagina', 'automacao', 'automacoes', 'automatizar', 'n8n', 'integracao', 'integracoes', 'planilha', 'planilhas'],
      peso: 2,
      titulo: '🌐 Sites e Automações',
      resposta: 'Criamos sites e landing pages rápidos e conectamos seus sistemas para eliminar trabalho manual.',
      url: '/servicos'
    },
    {
      termos: ['guest portal', 'guestportal', 'guest', 'portal', 'captive', 'hotspot', 'visitante', 'visitantes', 'lead', 'leads', 'captar', 'captacao', 'b2b', 'cnpj', 'erp', 'clientes', 'vender'],
      peso: 2,
      titulo: '📶 Guest Portal',
      resposta: 'Transforme o Wi-Fi de visitantes em captação de clientes: o visitante se cadastra, e sua equipe comercial recebe o contato no WhatsApp.',
      url: '/produtos'
    },
    {
      termos: ['wifi', 'wi fi', 'unifi', 'ubiquiti', 'sinal', 'antena', 'antenas', 'access point', 'roaming'],
      peso: 2,
      titulo: '📡 Wi-Fi Corporativo',
      resposta: 'Projetamos e instalamos redes Wi-Fi com Ubiquiti UniFi, com a rede de visitantes separada da rede da sua operação.',
      url: '/wifi'
    },
    {
      termos: ['servidor', 'servidores', 'linux', 'ubuntu', 'docker', 'postgres', 'postgresql', 'banco de dados', 'vps', 'nuvem', 'cloud'],
      peso: 2,
      titulo: '🖥️ Servidores Linux',
      resposta: 'Instalamos, protegemos e monitoramos seus servidores, com backups automáticos.',
      url: '/servidores'
    },
    {
      termos: ['mikrotik', 'roteador', 'roteadores', 'rede', 'redes', 'internet', 'failover', 'vpn', 'infraestrutura', 'monitorar', 'monitoramento'],
      peso: 1,
      titulo: '🛡️ Redes e Infraestrutura',
      resposta: 'Configuramos roteadores MikroTik com troca automática de internet em caso de queda, alertas e regras de segurança.',
      url: '/servicos'
    },
    {
      termos: ['filial', 'filiais', 'unidade', 'unidades', 'loja', 'lojas', 'franquia', 'franquias'],
      peso: 1,
      titulo: '🏢 Empresas com Várias Filiais',
      resposta: 'Atendemos operações com várias unidades. Conte quantas filiais você tem e montamos uma proposta.',
      url: '/contato'
    },
    {
      termos: ['galeria', 'tela', 'telas', '3d', 'foto', 'fotos', 'print', 'prints', 'demonstracao'],
      peso: 1,
      titulo: '🖼️ Galeria 3D',
      resposta: 'Veja as telas do Guest Portal e do painel comercial.',
      url: '/galeria'
    },
    {
      termos: ['quem somos', 'sobre', 'socios', 'historia'],
      peso: 1,
      titulo: '🤝 Sobre a Malha',
      resposta: 'Conheça a empresa e a nossa forma de trabalhar.',
      url: '/sobre'
    },
    {
      termos: ['contato', 'diagnostico', 'proposta', 'falar', 'orcamento', 'email', 'e mail', 'especialista'],
      peso: 1,
      titulo: '🚀 Proposta e Diagnóstico',
      resposta: 'Agende uma conversa de 15 minutos, gratuita e sem compromisso.',
      url: '/contato'
    }
  ];

  // Tira acentos, pontuação e maiúsculas: "Wi-Fi é ótimo!" vira " wi fi e otimo "
  const normalizarTexto = (texto) => {
    const limpo = String(texto || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
    return ` ${limpo} `;
  };

  // Compara palavras inteiras, para "filiais" não ser confundido com "ia"
  const encontrarResposta = (texto) => {
    const pergunta = normalizarTexto(texto);
    let melhorItem = null;
    let melhorPontuacao = 0;

    baseConhecimento.forEach((item) => {
      const acertos = item.termos.filter((termo) => pergunta.includes(` ${termo} `)).length;
      const pontuacao = acertos * item.peso;
      if (pontuacao > melhorPontuacao) {
        melhorPontuacao = pontuacao;
        melhorItem = item;
      }
    });

    return melhorItem;
  };

  const processarBusca = (texto) => {
    if (!caixaResposta || !texto || texto.trim().length === 0) return;

    const item = encontrarResposta(texto);
    const estiloLink = 'color:var(--cor-primaria); font-weight:700; text-decoration:none; display:inline-block; margin-top:8px;';

    if (item) {
      caixaResposta.innerHTML = `<strong>${item.titulo}:</strong> ${item.resposta}<br><a href="${item.url}" style="${estiloLink}">Abrir esta página →</a>`;
    } else {
      caixaResposta.innerHTML = `💡 Não encontrei uma resposta pronta para isso.<br><a href="/contato" style="${estiloLink}">Falar com um especialista →</a>`;
    }
    caixaResposta.style.display = 'block';
  };

  botaoBuscaAssistente?.addEventListener('click', () => {
    processarBusca(campoBuscaAssistente?.value || '');
  });

  campoBuscaAssistente?.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter') {
      processarBusca(campoBuscaAssistente.value);
    }
  });

  pilulasAtalho.forEach((pilula) => {
    pilula.addEventListener('click', () => {
      const termo = pilula.getAttribute('data-busca') || pilula.textContent || '';
      if (campoBuscaAssistente) {
        campoBuscaAssistente.value = termo.trim();
      }
      processarBusca(termo);
    });
  });

  /* -------------------------------------------------------------------------
   * 4. Caixa de Pesquisa do Cabeçalho Superior
   * ------------------------------------------------------------------------- */
  const headerBuscaInput = document.querySelector('.header-busca-input');
  const headerBuscaBtn = document.querySelector('.header-busca-btn');
  const headerBuscaDropdown = document.querySelector('.header-busca-dropdown');

  const executarBuscaHeader = (texto) => {
    if (!texto || texto.trim().length === 0) return;
    const item = encontrarResposta(texto);
    window.location.href = item ? item.url : '/contato';
  };

  headerBuscaInput?.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter') {
      executarBuscaHeader(headerBuscaInput.value);
    }
  });

  headerBuscaBtn?.addEventListener('click', () => {
    executarBuscaHeader(headerBuscaInput?.value);
  });

  // Sugestões enquanto a pessoa digita
  headerBuscaInput?.addEventListener('input', () => {
    if (!headerBuscaDropdown) return;
    const digitado = normalizarTexto(headerBuscaInput.value).trim();

    const resultados = digitado.length < 2 ? [] : baseConhecimento.filter((item) =>
      item.termos.some((termo) => termo.startsWith(digitado)) ||
      normalizarTexto(item.titulo).includes(` ${digitado}`)
    );

    const melhor = encontrarResposta(headerBuscaInput.value);
    if (melhor && !resultados.includes(melhor)) resultados.unshift(melhor);

    if (resultados.length === 0) {
      headerBuscaDropdown.style.display = 'none';
      headerBuscaDropdown.innerHTML = '';
      return;
    }

    headerBuscaDropdown.innerHTML = resultados.slice(0, 4).map((item) => `
      <li>
        <a href="${item.url}" class="header-busca-item">
          <span>🔍</span>
          <span>${item.titulo}</span>
        </a>
      </li>
    `).join('');
    headerBuscaDropdown.style.display = 'block';
  });

  // Fechar sugestões ao clicar fora
  document.addEventListener('click', (evento) => {
    if (!evento.target.closest('.header-busca-box') && headerBuscaDropdown) {
      headerBuscaDropdown.style.display = 'none';
    }
  });

  /* -------------------------------------------------------------------------
   * 5. Modal e Formulário de Diagnóstico Técnico
   * Regra: Nome obrigatório. Pelo menos um entre e-mail e telefone obrigatório.
   * ------------------------------------------------------------------------- */
  const modalDiagnostico = document.getElementById('modal-diagnostico');
  const botoesFecharModal = document.querySelectorAll('.modal-fechar, .modal-btn-fechar, #modal-fechar-btn');
  const formDiagnostico = document.getElementById('form-diagnostico');
  const campoNome = document.getElementById('diagnostico-nome');
  const campoEmail = document.getElementById('diagnostico-email');
  const campoTelefone = document.getElementById('diagnostico-telefone');
  const campoMensagem = document.getElementById('diagnostico-mensagem');
  const mensagemErro = document.getElementById('diagnostico-erro');
  const mensagemSucesso = document.getElementById('diagnostico-sucesso');
  const botoesAbrirModal = document.querySelectorAll('.btn-abrir-modal-diagnostico');

  // Máscara de telefone brasileira inteligente: (XX) 9XXXX-XXXX ou (XX) XXXX-XXXX
  campoTelefone?.addEventListener('input', (evento) => {
    let valor = evento.target.value.replace(/\D/g, '');
    if (valor.length > 11) valor = valor.slice(0, 11);

    if (valor.length > 10) {
      // Celular com 9 dígitos
      valor = valor.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
    } else if (valor.length > 6) {
      // Fixo ou celular em digitação
      valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
    } else if (valor.length > 2) {
      valor = valor.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
    }
    evento.target.value = valor;
  });

  const abrirModal = () => {
    if (typeof fecharMenuMobile === "function") {
      fecharMenuMobile();
    }
    if (modalDiagnostico) {
      modalDiagnostico.classList.add('ativo');
      document.body.style.overflow = 'hidden';
      // Reset de mensagens
      if (mensagemErro) mensagemErro.style.display = 'none';
      if (mensagemSucesso) mensagemSucesso.style.display = 'none';
      if (formDiagnostico) formDiagnostico.style.display = 'block';
      setTimeout(() => campoNome?.focus(), 100);
    }
  };

  const fecharModal = () => {
    if (modalDiagnostico) {
      modalDiagnostico.classList.remove('ativo');
      document.body.style.overflow = '';
    }
  };

  // Vincular botões que abrem o diagnóstico (estáticos e dinâmicos)
  botoesAbrirModal.forEach(botao => {
    botao.addEventListener('click', (evento) => {
      evento.preventDefault();
      abrirModal();
    });
  });

  document.addEventListener('click', (evento) => {
    const botaoDinamico = evento.target.closest('.btn-abrir-modal-diagnostico');
    if (botaoDinamico) {
      evento.preventDefault();
      abrirModal();
    }
  });

  botoesFecharModal.forEach(btn => {
    btn.addEventListener('click', fecharModal);
  });

  modalDiagnostico?.addEventListener('click', (evento) => {
    if (evento.target === modalDiagnostico) {
      fecharModal();
    }
  });

  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && modalDiagnostico?.classList.contains('ativo')) {
      fecharModal();
    }
  });

  // Envio dos formulários: janela "Fale Conosco" e página Contato.
  // A mensagem de sucesso só aparece quando o FormSubmit confirma o envio.
  const EMAIL_CONTATO = 'contato@malha.dev.br';
  const URL_ENVIO = 'https://formsubmit.co/ajax/' + EMAIL_CONTATO;
  const TEMPO_LIMITE_MS = 20000;

  // Versões antigas do site guardavam os contatos no navegador. Apaga o que sobrou.
  try { localStorage.removeItem('malha_diagnosticos'); } catch (e) { /* sem armazenamento local */ }

  const emailValido = (valor) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
  const telefoneValido = (valor) => {
    const numeros = valor.replace(/\D/g, '');
    return numeros.length === 10 || numeros.length === 11;
  };

  // Junta os campos preenchidos, incluindo os ocultos (_subject, _template, _captcha)
  const lerCampos = (form) => {
    const dados = {};
    new FormData(form).forEach((valor, chave) => { dados[chave] = String(valor).trim(); });
    return dados;
  };

  // Monta um e-mail pronto, para a pessoa usar se o envio automático falhar
  const montarLinkEmail = (dados) => {
    const linhas = Object.keys(dados)
      .filter((chave) => !chave.startsWith('_') && dados[chave])
      .map((chave) => `- ${chave.replace(/_/g, ' ')}: ${dados[chave]}`);
    const assunto = encodeURIComponent('Contato pelo site - ' + (dados.Nome || ''));
    const corpo = encodeURIComponent('Olá, Malha!\n\n' + linhas.join('\n'));
    return `mailto:${EMAIL_CONTATO}?subject=${assunto}&body=${corpo}`;
  };

  const enviarDados = async (dados) => {
    const controle = new AbortController();
    const cronometro = setTimeout(() => controle.abort(), TEMPO_LIMITE_MS);
    try {
      const resposta = await fetch(URL_ENVIO, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(dados),
        signal: controle.signal
      });
      const resultado = await resposta.json();
      return resposta.ok && String(resultado.success) === 'true';
    } catch (erro) {
      console.error('Falha no envio do formulário:', erro);
      return false;
    } finally {
      clearTimeout(cronometro);
    }
  };

  // "validar" devolve null se estiver tudo certo, ou { campo, texto } com o problema
  const prepararFormulario = ({ form, caixaErro, caixaSucesso, linkCopia, validar }) => {
    if (!form || !caixaErro || !caixaSucesso) return;

    const mostrarErro = (texto, linkEmail) => {
      caixaErro.textContent = texto;
      if (linkEmail) {
        const link = document.createElement('a');
        link.href = linkEmail;
        link.textContent = 'Enviar por e-mail';
        link.style.cssText = 'display:block; margin-top:8px; font-weight:700; color:inherit;';
        caixaErro.appendChild(link);
      }
      caixaErro.style.display = 'block';
      caixaErro.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    form.addEventListener('submit', async (evento) => {
      evento.preventDefault();
      caixaErro.style.display = 'none';

      const dados = lerCampos(form);
      const problema = validar(dados);
      if (problema) {
        mostrarErro(problema.texto);
        problema.campo?.focus({ preventScroll: true });
        return;
      }

      const botao = form.querySelector('button[type="submit"]');
      const conteudoOriginal = botao.innerHTML;
      botao.disabled = true;
      botao.textContent = 'Enviando...';

      const enviado = await enviarDados(dados);

      botao.disabled = false;
      botao.innerHTML = conteudoOriginal;

      if (!enviado) {
        mostrarErro('Não conseguimos confirmar o envio. Tente de novo em instantes ou mande sua mensagem por e-mail:', montarLinkEmail(dados));
        return;
      }

      if (linkCopia) linkCopia.href = montarLinkEmail(dados);
      form.reset();
      form.style.display = 'none';
      caixaSucesso.style.display = 'block';
      caixaSucesso.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  // Janela "Fale Conosco": nome obrigatório e pelo menos um meio de contato
  prepararFormulario({
    form: formDiagnostico,
    caixaErro: mensagemErro,
    caixaSucesso: mensagemSucesso,
    linkCopia: document.getElementById('diagnostico-link-email-contingencia'),
    validar: (dados) => {
      if (!dados.Nome) return { campo: campoNome, texto: 'Por favor, informe seu nome completo.' };
      if (!dados.Email && !dados.Telefone_WhatsApp) return { campo: campoEmail, texto: 'Por favor, preencha o e-mail ou o telefone.' };
      if (dados.Email && !emailValido(dados.Email)) return { campo: campoEmail, texto: 'O e-mail parece incorreto. Confira e tente de novo.' };
      if (dados.Telefone_WhatsApp && !telefoneValido(dados.Telefone_WhatsApp)) return { campo: campoTelefone, texto: 'O telefone parece incorreto. Digite o DDD e o número.' };
      return null;
    }
  });

  // Página Contato: nome e e-mail obrigatórios; telefone opcional
  const contatoNome = document.getElementById('contato-nome');
  const contatoEmail = document.getElementById('contato-email');
  const contatoTelefone = document.getElementById('contato-telefone');

  prepararFormulario({
    form: document.getElementById('form-contato'),
    caixaErro: document.getElementById('contato-erro'),
    caixaSucesso: document.getElementById('contato-sucesso'),
    validar: (dados) => {
      if (!dados.Nome) return { campo: contatoNome, texto: 'Por favor, informe seu nome completo.' };
      if (!dados.Email) return { campo: contatoEmail, texto: 'Por favor, informe seu e-mail.' };
      if (!emailValido(dados.Email)) return { campo: contatoEmail, texto: 'O e-mail parece incorreto. Confira e tente de novo.' };
      if (dados.Telefone_WhatsApp && !telefoneValido(dados.Telefone_WhatsApp)) return { campo: contatoTelefone, texto: 'O telefone parece incorreto. Digite o DDD e o número.' };
      return null;
    }
  });

  // Botao para fechar o modal apos mensagem de sucesso
  document.getElementById('diagnostico-fechar-sucesso')?.addEventListener('click', () => {
    fecharModal();
  });

  /* -------------------------------------------------------------------------
   * 6. Exportação de Leads em Planilha CSV (Opção 4)
   * ------------------------------------------------------------------------- */
  const exportarLeadsParaCSV = () => {
    try {
      const historicoLeads = JSON.parse(localStorage.getItem('malha_diagnosticos') || '[]');

      if (!historicoLeads || historicoLeads.length === 0) {
        alert('Nenhum agendamento foi registrado neste navegador ainda.\nPreencha o formulário para testar!');
        return;
      }

      // Cabeçalho compatível com Excel brasileiro (delimitador ponto e vírgula)
      let conteudoCSV = 'ID;Data e Hora;Nome;E-mail;Telefone;Mensagem\r\n';

      historicoLeads.forEach(lead => {
        const idLimpo = `"${lead.id}"`;
        const dataLimpa = `"${(lead.dataCriacao || '').replace(/"/g, '""')}"`;
        const nomeLimpo = `"${(lead.nome || '').replace(/"/g, '""')}"`;
        const emailLimpo = `"${(lead.email || '').replace(/"/g, '""')}"`;
        const telefoneLimpo = `"${(lead.telefone || '').replace(/"/g, '""')}"`;
        const mensagemLimpa = `"${(lead.mensagem || '').replace(/"/g, '""').replace(/(\r\n|\n|\r)/gm, ' ')}"`;

        conteudoCSV += `${idLimpo};${dataLimpa};${nomeLimpo};${emailLimpo};${telefoneLimpo};${mensagemLimpa}\r\n`;
      });

      // Adicionar BOM UTF-8 (\uFEFF) para abrir no Excel sem corromper acentos
      const blob = new Blob(['\uFEFF' + conteudoCSV], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const linkDownload = document.createElement('a');

      const dataHoje = new Date().toISOString().slice(0, 10);
      linkDownload.setAttribute('href', url);
      linkDownload.setAttribute('download', `leads-diagnostico-malha-${dataHoje}.csv`);
      document.body.appendChild(linkDownload);
      linkDownload.click();
      document.body.removeChild(linkDownload);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error('Erro ao gerar exportação CSV:', e);
      alert('Não foi possível gerar a exportação no momento.');
    }
  };

  // Vincular todos os botões de exportar CSV na página
  document.querySelectorAll('.btn-exportar-csv').forEach(botao => {
    botao.addEventListener('click', (evento) => {
      evento.preventDefault();
      exportarLeadsParaCSV();
    });
  });

  /* -------------------------------------------------------------------------
   * 6. Rastreamento Suave de Navegação Âncora
   * ------------------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (evento) => {
      const href = link.getAttribute('href');
      if (href && href !== '#' && href.startsWith('#')) {
        const elementoAlvo = document.querySelector(href);
        if (elementoAlvo) {
          evento.preventDefault();
          const alturaHeader = cabecalho?.offsetHeight || 72;
          const posicaoElemento = elementoAlvo.getBoundingClientRect().top + window.scrollY - alturaHeader - 16;
          window.scrollTo({
            top: posicaoElemento,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  /* -------------------------------------------------------------------------
   * 7. Galeria 3D Coverflow Interativa (Originkit Smooth 3D Slideshow)
   * ------------------------------------------------------------------------- */
  const iniciarCoverflow3D = () => {
    const palco = document.querySelector('.coverflow-palco');
    if (!palco) return;

    const cards = Array.from(palco.querySelectorAll('.coverflow-card'));
    const btnAnt = document.querySelector('.coverflow-btn-anterior');
    const btnProx = document.querySelector('.coverflow-btn-proximo');
    const containerIndicadores = document.querySelector('.coverflow-indicadores');
    
    const n = cards.length;
    if (n === 0) return;

    let active = 0;
    let bloqueado = false;
    const SCALE_STEP = 0.16;
    const MAX_VISIBLE = 2;
    const DEPTH = 240;
    const TILT = 10;
    const SIDE_TILT = 7;
    const GAP = 8;
    const DURACAO_MS = 600;

    // Criar indicadores (pontos)
    if (containerIndicadores) {
      containerIndicadores.innerHTML = '';
      for (let i = 0; i < n; i++) {
        const ponto = document.createElement('div');
        ponto.className = `coverflow-ponto ${i === 0 ? 'ativo' : ''}`;
        ponto.setAttribute('aria-label', `Ir para slide ${i + 1}`);
        ponto.addEventListener('click', () => navegarPara(i));
        containerIndicadores.appendChild(ponto);
      }
    }

    const travar = () => {
      bloqueado = true;
      setTimeout(() => { bloqueado = false; }, DURACAO_MS);
    };

    const atualizar = () => {
      const isMobile = window.innerWidth <= 640;
      const gapMultiplier = isMobile ? (window.innerWidth < 420 ? 11 : 14) : 28;

      cards.forEach((card, i) => {
        let rel = i - active;
        // Loop infinito
        if (rel > n / 2) rel -= n;
        if (rel < -n / 2) rel += n;

        const ax = Math.abs(rel);
        const visible = ax <= MAX_VISIBLE;
        const isActive = rel === 0;
        const sc = Math.max(0.4, 1 - ax * SCALE_STEP);
        const tx = rel * (GAP * gapMultiplier);
        const tz = -ax * DEPTH;
        const ry = -rel * TILT;
        const rz = rel * SIDE_TILT;

        if (isActive) {
          card.classList.add('ativo');
        } else {
          card.classList.remove('ativo');
        }

        card.style.transform = `translate(-50%, -50%) translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`;
        card.style.opacity = visible ? (isActive ? '1' : '0.75') : '0';
        card.style.pointerEvents = visible ? 'auto' : 'none';
        card.style.zIndex = `${10 - ax}`;
      });

      // Atualizar pontos
      const pontos = containerIndicadores?.querySelectorAll('.coverflow-ponto');
      pontos?.forEach((p, idx) => {
        if (idx === active) {
          p.classList.add('ativo');
        } else {
          p.classList.remove('ativo');
        }
      });
    };

    const navegarPara = (indice) => {
      if (bloqueado) return;
      travar();
      active = (indice % n + n) % n;
      atualizar();
      reiniciarAutoplay();
    };

    const proximo = () => {
      if (bloqueado) return;
      travar();
      active = (active + 1) % n;
      atualizar();
      reiniciarAutoplay();
    };

    const anterior = () => {
      if (bloqueado) return;
      travar();
      active = (active - 1 + n) % n;
      atualizar();
      reiniciarAutoplay();
    };

    // Autoplay automático a cada 4 segundos (4000ms)
    const INTERVALO_AUTOPLAY = 4000;
    let timerAutoplay = null;

    const iniciarAutoplay = () => {
      pararAutoplay();
      timerAutoplay = setInterval(() => {
        // Avanco automatico
        if (!bloqueado) {
          travar();
          active = (active + 1) % n;
          atualizar();
        }
      }, INTERVALO_AUTOPLAY);
    };

    const pararAutoplay = () => {
      if (timerAutoplay) {
        clearInterval(timerAutoplay);
        timerAutoplay = null;
      }
    };

    const reiniciarAutoplay = () => {
      pararAutoplay();
      iniciarAutoplay();
    };

    // Pausar autoplay durante o hover e foco para leitura confortável
    palco.addEventListener('mouseenter', pararAutoplay);
    palco.addEventListener('mouseleave', iniciarAutoplay);
    palco.addEventListener('focusin', pararAutoplay);
    palco.addEventListener('focusout', iniciarAutoplay);

    // Pausar quando a aba estiver em segundo plano para economizar recursos
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        pararAutoplay();
      } else {
        iniciarAutoplay();
      }
    });

    // Eventos nos cards
    cards.forEach((card, i) => {
      card.addEventListener('click', () => {
        if (bloqueado) return;
        if (i === active) {
          proximo();
        } else {
          navegarPara(i);
        }
      });
    });

    // Botoes
    btnProx?.addEventListener('click', proximo);
    btnAnt?.addEventListener('click', anterior);

    // Teclado
    palco.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        proximo();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        anterior();
      }
    });

    // Touch / Swipe
    let touchStartX = 0;
    palco.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
      pararAutoplay();
    }, { passive: true });

    palco.addEventListener('touchend', (e) => {
      const touchEndX = e.changedTouches[0].clientX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) proximo();
        else anterior();
      }
      iniciarAutoplay();
    }, { passive: true });

    window.addEventListener('resize', atualizar, { passive: true });
    atualizar();
    iniciarAutoplay();
  };

  iniciarCoverflow3D();

  /* -------------------------------------------------------------------------
   * 18. Efeito Typewriter (Máquina de Escrever) - Terminal Wi-Fi UniFi
   * ------------------------------------------------------------------------- */
  const iniciarTypewriterUnifi = () => {
    const container = document.getElementById('unifi-typewriter');
    if (!container) return;

    const frases = [
      "AP-Operação Pista-01 ... [online] 14 clientes",
      "AP-Loja Caixa-02 ... [online] 6 clientes",
      "AP-Depósito-03 ... [sinal moderado]",
      "VLANs de Segurança ... [100% isoladas]",
      "Gateway Redundante ... [failover em 2s]",
      "Dispositivos Ativos ... [58 conectados]",
      "Taxa de Transferência ... [950 Mbps]"
    ];

    const delayPorCaractere = 48;       // ~50ms por letra
    const delayEntreLinhas = 200;        // pequeno delay entre as linhas
    const duracaoBarraProgresso = 1900;  // tempo para a barra verde se preencher
    const pausaAposBotao = 5000;         // 5 segundos com o botão visível antes de reiniciar

    let timerId = null;
    let isHovered = false;

    // Formata o texto final com classes de status para alto contraste e destaque
    const formatarTextoStatus = (texto) => {
      return texto
        .replace(/\s\.\.\.\s/, ' <span class="tw-dots">...</span> ')
        .replace(/(\[online\])/g, '<span class="tw-status ok">$1</span>')
        .replace(/(\[sinal moderado\])/g, '<span class="tw-status warn">$1</span>')
        .replace(/(\[100% isoladas\])/g, '<span class="tw-status cyan">$1</span>')
        .replace(/(\[failover em 2s\])/g, '<span class="tw-status ok">$1</span>')
        .replace(/(\[58 conectados\])/g, '<span class="tw-status ok">$1</span>')
        .replace(/(\[950 Mbps\])/g, '<span class="tw-status cyan">$1</span>');
    };

    const criarCursor = () => {
      const cursor = document.createElement('span');
      cursor.className = 'typewriter-cursor';
      cursor.textContent = '|';
      return cursor;
    };

    const renderConsoleHeader = () => {
      const headerDiv = document.createElement('div');
      headerDiv.className = 'tw-console-header';
      headerDiv.innerHTML = `
        <div class="tw-console-dots">
          <span class="dot-red"></span>
          <span class="dot-yellow"></span>
          <span class="dot-green"></span>
        </div>
        <span class="tw-console-title">unifi-os // status ao vivo</span>
      `;
      container.appendChild(headerDiv);
    };

    const limparEReiniciar = () => {
      if (timerId) clearTimeout(timerId);
      if (isHovered) return; // Se o usuário estiver interagindo com o botão, não reinicia
      container.innerHTML = '';
      renderConsoleHeader();
      digitarLinha(0);
    };

    const exibirBarraEBotao = () => {
      // Cria a barra de progresso que se preenche em verde e vira botão
      const morphBtn = document.createElement('a');
      morphBtn.href = '#contato';
      morphBtn.className = 'tw-morph-btn btn-abrir-modal-diagnostico';
      morphBtn.setAttribute('role', 'button');
      morphBtn.setAttribute('aria-label', 'Fale com nossos especialistas');

      const fill = document.createElement('div');
      fill.className = 'tw-fill';

      const textSpan = document.createElement('span');
      textSpan.className = 'tw-btn-text';
      textSpan.innerHTML = `
        <span>Fale com nossos especialistas</span>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      `;

      morphBtn.appendChild(fill);
      morphBtn.appendChild(textSpan);
      container.appendChild(morphBtn);

      // Controle de hover para não interromper a intenção de clique do usuário
      morphBtn.addEventListener('mouseenter', () => { isHovered = true; });
      morphBtn.addEventListener('mouseleave', () => { 
        isHovered = false; 
        if (timerId) clearTimeout(timerId);
        timerId = setTimeout(limparEReiniciar, 3500);
      });

      // Dispara o preenchimento da barra de progresso em cor verde
      requestAnimationFrame(() => {
        setTimeout(() => {
          fill.style.width = '100%';
        }, 50);
      });

      // Ao completar o preenchimento, torna-se o botão com a frase solicitada
      timerId = setTimeout(() => {
        morphBtn.classList.add('is-button');

        // Permanece 5 segundos no estado de botão antes de reiniciar o loop
        timerId = setTimeout(limparEReiniciar, pausaAposBotao);
      }, duracaoBarraProgresso);
    };

    const digitarLinha = (indiceLinha) => {
      if (indiceLinha >= frases.length) {
        timerId = setTimeout(exibirBarraEBotao, 250);
        return;
      }

      const fraseCompleta = frases[indiceLinha];
      const linhaDiv = document.createElement('div');
      linhaDiv.className = 'typewriter-line';
      container.appendChild(linhaDiv);

      const cursor = criarCursor();
      linhaDiv.appendChild(cursor);

      let indiceChar = 0;

      const digitarCaractere = () => {
        if (indiceChar < fraseCompleta.length) {
          indiceChar++;
          linhaDiv.textContent = fraseCompleta.slice(0, indiceChar);
          linhaDiv.appendChild(cursor);
          timerId = setTimeout(digitarCaractere, delayPorCaractere);
        } else {
          // Linha atual finalizada
          linhaDiv.innerHTML = formatarTextoStatus(fraseCompleta);
          
          if (indiceLinha + 1 < frases.length) {
            timerId = setTimeout(() => {
              digitarLinha(indiceLinha + 1);
            }, delayEntreLinhas);
          } else {
            // Última frase digitada: mantém o cursor piscando e inicia a barra de progresso
            linhaDiv.appendChild(cursor);
            timerId = setTimeout(exibirBarraEBotao, 350);
          }
        }
      };

      digitarCaractere();
    };

    limparEReiniciar();
  };

  iniciarTypewriterUnifi();

  /* -------------------------------------------------------------------------
   * 19. Pausa as animações contínuas que estão fora da tela
   * Elas continuam de onde pararam quando voltam a aparecer.
   * ------------------------------------------------------------------------- */
  const pausarAnimacoesForaDaTela = () => {
    if (!('IntersectionObserver' in window) || !document.getAnimations) return;

    const observador = new IntersectionObserver((itens) => {
      itens.forEach((item) => {
        item.target.classList.toggle('animacao-pausada', !item.isIntersecting);
      });
    }, { rootMargin: '100px' });

    const elementosAnimados = document.getAnimations()
      .filter((animacao) => animacao.effect?.getTiming().iterations === Infinity)
      .map((animacao) => animacao.effect.target);
    new Set(elementosAnimados).forEach((elemento) => observador.observe(elemento));
  };

  pausarAnimacoesForaDaTela();

});
