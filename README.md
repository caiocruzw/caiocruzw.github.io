# Portfólio — Caio Lima

Site estático de portfólio para design gráfico, branding e comunicação visual.

## Tecnologias

- HTML5
- CSS3
- JavaScript vanilla
- Sem frameworks, dependências ou etapa de build
- Compatível com GitHub Pages

## Estrutura

```text
portfolio-caio-design/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── favicon.svg
│   │   ├── og-cover.svg
│   │   └── profile-placeholder.svg
│   └── projects/
│       ├── project-01.svg
│       └── ... project-09.svg
├── .nojekyll
└── README.md
```

## Visualizar localmente

Você pode abrir `index.html` diretamente no navegador.

Para evitar limitações do navegador e simular melhor o servidor:

### Com Python

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000`.

### Com VS Code

Instale a extensão **Live Server**, clique com o botão direito em `index.html` e selecione **Open with Live Server**.

## Personalização essencial

### 1. Foto

Substitua:

```text
assets/images/profile-placeholder.svg
```

por sua foto. Você pode manter o nome do arquivo ou alterar o caminho no `index.html`.

Recomendação: imagem vertical em JPG, PNG ou WebP, com pelo menos 1000 × 1200 px.

### 2. Projetos e carrossel

A seção de projetos agora possui um carrossel manual com no máximo 8 imagens.

Para trocar uma peça:

1. Copie sua imagem para `assets/projects/`.
2. No `index.html`, procure por `CARROSSEL DE PROJETOS`.
3. Altere o `src` da imagem, o texto de `alt`, o título e a descrição.

Exemplo:

```html
<img src="assets/projects/minha-campanha.jpg" alt="Campanha criada para a marca X">
```

Para usar menos de 8 imagens, remova os slides excedentes e os pontos correspondentes dentro de `carousel-dots`.

### 3. E-mail do formulário

Abra `js/script.js` e altere:

```js
const CONTACT_EMAIL = "";
```

para:

```js
const CONTACT_EMAIL = "seuemail@dominio.com";
```

O formulário usa `mailto:` e não exige servidor. Ao enviar, ele abre o aplicativo de e-mail do visitante com a mensagem pronta.

> Para envio direto sem abrir o aplicativo de e-mail, conecte um serviço como Formspree, Basin ou Netlify Forms. Isso exige uma conta externa.

### 4. Redes sociais

No final do `index.html`, procure a classe `contact-links` e substitua os endereços do LinkedIn, Behance e Instagram.

### 5. Textos e cores

- Textos: `index.html`
- Cores e aparência: variáveis no início de `css/styles.css`
- Interações: `js/script.js`

## Publicar no GitHub

### 1. Crie um repositório vazio

No GitHub, crie um repositório, por exemplo:

```text
portfolio-design
```

Não marque a opção para criar README, `.gitignore` ou licença, pois o projeto já possui arquivos.

### 2. Envie o projeto com Git

No terminal, dentro da pasta do projeto:

```bash
git init
git add .
git commit -m "Publica portfólio inicial"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/portfolio-design.git
git push -u origin main
```

Substitua `SEU-USUARIO` pelo seu nome de usuário no GitHub.

### 3. Ative o GitHub Pages

No repositório:

1. Abra **Settings**.
2. No menu lateral, abra **Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**.
4. Em **Branch**, selecione `main`.
5. Em pasta, selecione `/ (root)`.
6. Clique em **Save**.

O endereço normalmente será:

```text
https://SEU-USUARIO.github.io/portfolio-design/
```

### Site de usuário

Para publicar diretamente em:

```text
https://SEU-USUARIO.github.io/
```

o repositório deve se chamar exatamente:

```text
SEU-USUARIO.github.io
```

## Atualizar o site depois

Após editar arquivos:

```bash
git add .
git commit -m "Atualiza portfólio"
git push
```

O GitHub Pages publicará a nova versão automaticamente.

## Observações

- Todos os caminhos são relativos, por isso o site funciona em repositórios de projeto do GitHub Pages.
- O arquivo `.nojekyll` evita processamento desnecessário pelo Jekyll.
- Não coloque senhas, chaves de API ou informações privadas no repositório.
