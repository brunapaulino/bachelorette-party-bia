# Despedida de Solteira da Bianca — Futura Sra. Birais

Projeto em **React + TypeScript + Vite**, com Design System próprio (CSS variables), animações suaves (`framer-motion`), ícones (`lucide-react`) e **todas as 13 fotos já incluídas em `public/assets/`**.

## 1. Rodar no seu computador (VS Code / terminal)
Pré-requisito: **Node.js (versão LTS)** instalado.

```bash
cd despedida-bianca
npm install
npm run dev
```

Abra o endereço exibido no terminal (normalmente `http://localhost:5173`).

> **Sobre as fotos:** todas as 4 fotos da Bianca/casal e as 9 fotos únicas da Chácara Caracol já estão dentro de `public/assets/`. A foto `image_c421fb.jpg` não foi incluída por ser duplicata de `image_c42182.jpg`. Já `image_c421c6.jpg` (lago) está levemente inclinada no arquivo original — se quiser nivelar depois, basta substituir o arquivo mantendo o mesmo nome.

## 2. Conectar o RSVP ao Google Sheets (opcional)
Siga o passo a passo dentro de `apps-script/Code.gs` e cole a URL gerada em `src/config/siteConfig.ts` no campo `sheetsWebAppUrl`.
Mesmo sem configurar a planilha, o formulário já gera a mensagem pronta e abre direto o WhatsApp da Bruna (`(11) 94536-8403`).

## 3. Publicar gratuitamente na Vercel (mais fácil)
1. Suba esta pasta para um repositório no GitHub (o arquivo `.gitignore` já evita enviar `node_modules/` e `dist/`).
2. Acesse https://vercel.com, entre com o GitHub e clique em **Add New Project**.
3. Escolha o repositório (a Vercel detecta Vite automaticamente) e clique em **Deploy**.
4. Depois de publicado, copie o link final gerado (ex.: `https://despedida-bianca.vercel.app`) e substitua `https://SEU-DOMINIO-AQUI.vercel.app` dentro de `index.html` nas tags `og:url`, `og:image` e `twitter:image`. Faça um novo commit/push para a prévia no WhatsApp mostrar a foto de capa corretamente!

## 4. Testar o build final antes de publicar
```bash
npm run build
npm run preview
```
