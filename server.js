const express = require('express');
const crypto = require('crypto');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

app.get('/api/status', (req, res) => {
  res.json({ status: 'Servidor rodando!' });
});

app.post('/api/gerar-senha', (req, res) => {
  const { tamanho, maiusculas, numeros, simbolos } = req.body;

  const minusculas = 'abcdefghijklmnopqrstuvwxyz';
  const MAIUSCULAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const NUMEROS = '0123456789';
  const SIMBOLOS = '!@#$%^&*()_+-=[]{}|;:,.<>?';

  let caracteresDisponiveis = minusculas;
  if (maiusculas) caracteresDisponiveis += MAIUSCULAS;
  if (numeros) caracteresDisponiveis += NUMEROS;
  if (simbolos) caracteresDisponiveis += SIMBOLOS;

  let senha = '';
  for (let i = 0; i < tamanho; i++) {
    const indiceAleatorio = Math.floor(Math.random() * caracteresDisponiveis.length);
    senha += caracteresDisponiveis[indiceAleatorio];
  }

  res.json({ senha });
});

// Verifica vazamento usando k-anonymity: nunca enviamos a senha nem o hash
// completo pela rede. Apenas os 5 primeiros caracteres do hash SHA-1 são
// enviados à API; a comparação com o restante é feita localmente.
app.post('/api/verificar-vazamento', async (req, res) => {
  const { senha } = req.body;

  try {
    const hash = crypto.createHash('sha1').update(senha).digest('hex').toUpperCase();
    const prefixo = hash.substring(0, 5);
    const sufixo = hash.substring(5);

    const resposta = await fetch(`https://api.pwnedpasswords.com/range/${prefixo}`);
    const texto = await resposta.text();
    const linhas = texto.split('\r\n');

    let vezesVazada = 0;
    for (const linha of linhas) {
      const [sufixoLinha, contagem] = linha.split(':');
      if (sufixoLinha === sufixo) {
        vezesVazada = parseInt(contagem);
        break;
      }
    }

    res.json({
      vazada: vezesVazada > 0,
      vezes: vezesVazada
    });

  } catch (erro) {
    console.error('Erro ao verificar vazamento:', erro);
    res.status(500).json({ erro: 'Não foi possível verificar o vazamento' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});