const inputTamanho = document.getElementById('tamanho');
const valorTamanho = document.getElementById('valorTamanho');
const checkMaiusculas = document.getElementById('maiusculas');
const checkNumeros = document.getElementById('numeros');
const checkSimbolos = document.getElementById('simbolos');
const btnGerar = document.getElementById('btnGerar');
const btnCopiar = document.getElementById('btnCopiar');
const senhaGerada = document.getElementById('senhaGerada');
const barraPreenchida = document.getElementById('barraPreenchida');
const textoForcaSenha = document.getElementById('textoForcaSenha');

inputTamanho.addEventListener('input', () => {
  valorTamanho.textContent = inputTamanho.value;
});

btnGerar.addEventListener('click', async () => {
  const opcoes = {
    tamanho: parseInt(inputTamanho.value),
    maiusculas: checkMaiusculas.checked,
    numeros: checkNumeros.checked,
    simbolos: checkSimbolos.checked
  };

  try {
    const resposta = await fetch('/api/gerar-senha', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(opcoes)
    });

    const dados = await resposta.json();

    senhaGerada.value = dados.senha;
    atualizarForcaSenha(dados.senha);
    verificarVazamento(dados.senha);

  } catch (erro) {
    console.error('Erro ao gerar senha:', erro);
    senhaGerada.value = 'Erro ao gerar senha';
  }
});

btnCopiar.addEventListener('click', () => {
  if (!senhaGerada.value) return;

  navigator.clipboard.writeText(senhaGerada.value);

  const textoOriginal = btnCopiar.textContent;
  btnCopiar.textContent = 'Copiado!';
  setTimeout(() => {
    btnCopiar.textContent = textoOriginal;
  }, 1500);
});

// Pontuação de 0 a 5 com base em critérios de segurança; cada 2 pontos
// sobe um nível de força (Fraca / Média / Forte).
function atualizarForcaSenha(senha) {
  let pontuacao = 0;

  if (senha.length >= 8) pontuacao++;
  if (senha.length >= 12) pontuacao++;
  if (/[A-Z]/.test(senha)) pontuacao++;
  if (/[0-9]/.test(senha)) pontuacao++;
  if (/[^A-Za-z0-9]/.test(senha)) pontuacao++;

  let porcentagem, cor, texto;

  if (pontuacao <= 2) {
    porcentagem = 33;
    cor = '#ef4444';
    texto = 'Fraca';
  } else if (pontuacao <= 4) {
    porcentagem = 66;
    cor = '#f59e0b';
    texto = 'Média';
  } else {
    porcentagem = 100;
    cor = '#4ade80';
    texto = 'Forte';
  }

  barraPreenchida.style.width = porcentagem + '%';
  barraPreenchida.style.background = cor;
  textoForcaSenha.textContent = texto;
  textoForcaSenha.style.color = cor;
}

async function verificarVazamento(senha) {
  try {
    const resposta = await fetch('/api/verificar-vazamento', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ senha })
    });

    const dados = await resposta.json();

    if (dados.vazada) {
      textoForcaSenha.textContent += ` ⚠️ Encontrada em ${dados.vezes} vazamentos!`;
    }
  } catch (erro) {
    console.error('Erro ao verificar vazamento:', erro);
  }
}