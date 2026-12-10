# SUAP — Show Universitário de Avatares Primorosos

Jogo de personalização feito com HTML, CSS e JavaScript. A aparência física fica
disponível desde o início. Digite os códigos de 1 a 50, na ordem, para abrir
as caixas. Cada caixa libera uma peça, que é equipada automaticamente e fica
disponível no guarda-roupa. A aparência, a roupa equipada e o progresso são
salvos neste navegador.

## Jogar no computador

Extraia o ZIP e abra `index.html` no navegador. Mantenha a pasta `assets`
junto dos demais arquivos.

## Publicar no GitHub Pages

1. Crie um repositório e coloque os arquivos extraídos na branch `main`.
   O arquivo `index.html` deve ficar na raiz do repositório.
2. Abra **Settings → Pages**. Em **Source**, selecione **Deploy from a branch**.
3. Escolha `main` e `/(root)`, depois clique em **Save**.
4. Após a primeira publicação, abra o endereço mostrado na tela **Pages**.

[Documentação oficial do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Editar

A lista `items` em `game.js` define a ordem dos prêmios. O primeiro item
corresponde ao código 1. A imagem fornecida para o cabeçalho está na pasta
`assets`. As ilustrações do avatar e das peças são desenhadas no Canvas.
