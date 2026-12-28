// O código vem depois do "#", que o navegador não manda ao servidor.
var TEXTOS = {
  pt: {
    titulo: 'Venha ler com a gente',
    resumo: 'Você recebeu um convite para um clube de leitura no VoxPages. Cada um lê no seu ritmo, e os comentários só abrem quando você chega à página.',
    rotulo: 'Código do convite',
    copiar: 'Copiar código',
    copiado: 'Código copiado',
    baixar: 'Baixar na App Store',
    passo1: 'Baixe o VoxPages. É gratuito.',
    passo2: 'Abra a aba Clubes e entre na sua conta.',
    passo3: 'Toque em “Tenho um código” e cole o código.',
    prazo: 'O convite vale por 7 dias. Se não funcionar, peça outro a quem convidou você.',
    android: 'O VoxPages ainda não está disponível para Android. Por enquanto, ele funciona no iPhone.',
    computador: 'O VoxPages funciona no iPhone. Abra este link no seu celular.',
    semCodigo: 'Este link chegou sem o código. Peça a quem convidou você que envie o convite de novo.',
    privacidade: 'Privacidade',
    termos: 'Termos de uso',
  },
  en: {
    titulo: 'Come read with us',
    resumo: 'You’ve been invited to a book club on VoxPages. Everyone reads at their own pace, and comments only open when you reach the page.',
    rotulo: 'Invite code',
    copiar: 'Copy code',
    copiado: 'Code copied',
    baixar: 'Download on the App Store',
    passo1: 'Download VoxPages. It’s free.',
    passo2: 'Open the Clubs tab and sign in.',
    passo3: 'Tap “I have a code” and paste the code.',
    prazo: 'The invite works for 7 days. If it doesn’t work, ask whoever invited you for a new one.',
    android: 'VoxPages isn’t available for Android yet. For now, it works on iPhone.',
    computador: 'VoxPages works on iPhone. Open this link on your phone.',
    semCodigo: 'This link arrived without the code. Ask whoever invited you to send the invite again.',
    privacidade: 'Privacy',
    termos: 'Terms of use',
  },
};

// As mesmas 32 letras e números que a nuvem sorteia: sem I, O, 0 e 1.
function lerCodigo(hash) {
  var texto;
  try { texto = decodeURIComponent(hash.slice(1)); } catch (e) { return null; }
  var c = texto.toUpperCase().replace(/[\s-]/g, '');
  return /^[A-HJ-NP-Z2-9]{8}$/.test(c) ? c.slice(0, 4) + '-' + c.slice(4) : null;
}

function escolherIdioma(idiomas) {
  for (var i = 0; i < idiomas.length; i++) {
    var l = idiomas[i].slice(0, 2).toLowerCase();
    if (l === 'pt' || l === 'en') return l;
  }
  return 'en';
}

function qualAparelho(agente) {
  if (/iPhone|iPad|iPod/.test(agente)) return 'ios';
  return /Android/.test(agente) ? 'android' : 'outro';
}

function montar() {
  var idioma = escolherIdioma(navigator.languages || [navigator.language]);
  var textos = TEXTOS[idioma];
  var codigo = lerCodigo(location.hash);
  var id = function (nome) { return document.getElementById(nome); };
  document.documentElement.lang = idioma === 'pt' ? 'pt-BR' : 'en';
  document.title = textos.titulo + ' | VoxPages';
  document.querySelectorAll('[data-t]').forEach(function (e) { e.textContent = textos[e.dataset.t]; });
  document.body.dataset.aparelho = qualAparelho(navigator.userAgent);
  document.body.dataset.codigo = codigo ? 'sim' : 'nao';
  id('codigo').textContent = codigo || '';
  id('privacidade').href = '/voxpages-legal/' + (idioma === 'pt' ? 'privacidade' : 'privacy') + '.html';
  id('termos').href = '/voxpages-legal/' + (idioma === 'pt' ? 'termos' : 'terms') + '.html';
  id('copiar').onclick = function () {
    navigator.clipboard.writeText(codigo).then(function () {
      id('copiar').textContent = textos.copiado;
    }, function () {
      // Sem permissão para copiar: deixa o código selecionado.
      getSelection().selectAllChildren(id('codigo'));
    });
  };
}

if (typeof document !== 'undefined') {
  montar();
  addEventListener('hashchange', montar);
}
