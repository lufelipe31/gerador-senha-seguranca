Gerador de Senhas Seguras
Aplicação web full-stack para gerar senhas fortes e customizáveis, avaliar sua robustez e verificar se já foram expostas em vazamentos de dados conhecidos.

Funcionalidades
Geração de senhas customizável: escolha o tamanho (6 a 32 caracteres) e quais tipos de caractere incluir (maiúsculas, números, símbolos).
Verificador de força: análise em tempo real baseada em critérios de segurança (tamanho, variedade de caracteres), exibida visualmente através de uma barra colorida.
Checagem de vazamento: integração com a API pública do Have I Been Pwned, que informa se a senha gerada já apareceu em vazamentos de dados conhecidos.
Copiar com um clique: botão para copiar a senha gerada diretamente para a área de transferência.

Sobre a segurança da checagem de vazamento
A verificação de vazamento utiliza o método k-anonymity, adotado oficialmente pela API do Have I Been Pwned:
A senha é convertida em um hash SHA-1 no back-end.
Apenas os 5 primeiros caracteres do hash são enviados à API externa.
A API retorna todos os hashes que compartilham esse prefixo (geralmente centenas).
A comparação com o hash completo é feita localmente, no servidor.
Isso significa que a senha em texto puro nunca é enviada pela rede, e nem mesmo o hash completo chega a sair do servidor — apenas um prefixo que pode corresponder a centenas de senhas diferentes.

Tecnologias utilizadas
Back-end: Node.js + Express
Front-end: HTML, CSS e JavaScript puro
API externa: Have I Been Pwned - Pwned Passwords API
Módulo nativo: `crypto` (Node.js) para geração de hash SHA-1

Como rodar o projeto localmente
Pré-requisito: ter o Node.js instalado (versão 18 ou superior, para suporte nativo ao `fetch`).
```bash
# Clone o repositório
git clone https://github.com/lufelipe31/gerador-senha-seguranca.git

# Entre na pasta do projeto
cd gerador-senha-seguranca

# Instale as dependências
npm install

# Inicie o servidor
node server.js
```
Depois, acesse http://localhost:3000 no navegador.

Possíveis melhorias futuras
Histórico de senhas geradas (armazenado localmente, nunca em texto puro)
Opção de gerar senhas no formato "passphrase" (palavras memoráveis)
Testes automatizados para as rotas da API

Autor
Luís Felipe Borges Lourenço — GitHub