# 🚀 Blue Conversion — Landing Page Template

> **Template de Landing Page de Alta Conversão para Infoprodutos**
> Baseado na análise dos 3 maiores infoprodutores do Brasil: Pablo Marçal, Thiago Nigro, Érico Rocha

---

## 📁 Estrutura do Projeto

```
03-TEMPLATE-HTML/
├── index.html              # Landing page completa (pronta para uso)
├── package.json            # Configuração Vite + scripts
├── vite.config.js          # Build otimizado para produção
├── css/
│   └── main.css            # Design System completo (46KB minificado)
├── js/
│   └── main.js             # Tracking (GA4 + Meta Pixel) + Interações
├── public/                 # Arquivos estáticos servidos diretamente
│   ├── fonts/              # Fontes (Inter Variable WOFF2)
│   ├── images/             # Imagens otimizadas
│   └── favicon.ico
└── dist/                   # Build de produção (gerado pelo `npm run build`)
```

---

## ⚡ Quick Start

### 1. Instalar dependências
```bash
cd 03-TEMPLATE-HTML
npm install
```

### 2. Desenvolvimento (Hot Reload)
```bash
npm run dev
# Abre em http://localhost:3000
```

### 3. Build de Produção
```bash
npm run build
# Gera pasta /dist otimizada (minified, hashed, gzipped)
```

### 4. Preview do Build
```bash
npm run preview
# Testa o build localmente em http://localhost:4173
```

---

## 🎨 Personalização Rápida

### 1. Cores (Design Tokens)
Edite as variáveis CSS em `css/main.css` (linhas 1-100):
```css
:root {
  --color-primary: var(--color-blue-600);    /* Azul principal */
  --color-accent: var(--color-amber-500);    /* Âmbar/dourado (urgência) */
  /* ... */
}
```

### 2. Copy (Textos)
Edite `index.html` — procure por:
- `hero-headline` — Headline principal
- `section-title` — Títulos das seções
- `deliverable-title` — Nomes dos módulos/bônus
- `case-result` — Resultados dos cases
- `faq-question` — Perguntas do FAQ

### 3. Tracking (Analytics)
Edite `js/main.js` — linhas 1-20:
```javascript
const CONFIG = {
  ga4: 'G-SEU_ID_AQUI',
  metaPixel: 'SEU_PIXEL_ID',
  hotjar: 'SEU_HOTJAR_ID',
  clarity: 'SEU_CLARITY_ID'
};
```

### 4. Link de Checkout (Hotmart/Kiwify/Eduzz)
No `index.html`, procure:
```html
<a href="https://pay.hotmart.com/SEU_LINK_AQUI" target="_blank" ...>
```
Substitua pelo seu link real de checkout.

### 5. Imagens
Coloque em `public/images/` e referencie no HTML:
```html
<img src="/images/seu-diagrama.webp" alt="Descrição" width="800" height="600" loading="lazy">
```

---

## 📦 Deploy

### Vercel (Recomendado - Grátis)
```bash
npm i -g vercel
vercel --prod
```

### Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### Cloudflare Pages
1. Conecte seu repo GitHub
2. Build command: `npm run build`
3. Output directory: `dist`

### VPS/Próprio servidor
```bash
npm run build
# Copie pasta /dist para /var/www/seu-site
# Configure Nginx para servir dist/
```

---

## ✅ Checklist Pré-Lançamento

- [ ] **GA4 configurado** + Enhanced Measurement ativo
- [ ] **Meta Pixel** + Eventos de teste (InitiateCheckout, Lead, Purchase)
- [ ] **Hotmart Pixel** (se usar Hotmart) — teste de compra
- [ ] **LGPD/Cookie Banner** implementado (respeita consentimento no `js/main.js`)
- [ ] **SSL/HTTPS** ativo (Cloudflare grátis)
- [ ] **Domínio próprio** configurado
- [ ] **Teste mobile** (Chrome DevTools device toolbar)
- [ ] **Velocidade** — PageSpeed Insights > 90 mobile
- [ ] **Acessibilidade** — axe DevTools / Lighthouse > 95
- [ ] **Formulários** — teste de envio + webhook CRM
- [ ] **Checkout** — compra teste completa (R$ 1,00 ou cupom 100%)

---

## 🎯 Otimizações Inclusas

| Feature | Implementação |
|---------|---------------|
| **Critical CSS** | Inline no `<head>` (Hero + tokens + buttons) |
| **Font Loading** | `preload` + `font-display: swap` + WOFF2 variable |
| **Images** | `<picture>` com WebP/AVIF + lazy loading nativo |
| **JS** | Defer + async + módulos ES6 |
| **CSS** | Minificado + hashed + purged (vite build) |
| **Cache** | Headers `Cache-Control: immutable` para assets hashed |
| **Compression** | Gzip + Brotli (configure no servidor) |
| **Prefetch** | Links internos com `rel="prefetch"` |
| **Tracking** | Consent-first (LGPD) + GA4 + Meta CAPI + Hotjar/Clarity |

---

## 📱 Mobile First

O template é **mobile-first** por design:
- Breakpoints: 640px, 768px, 1024px, 1280px
- Touch targets mínimos 44x44px (52px botões)
- Font-size 16px base (evita zoom iOS)
- Hover states desabilitados em touch

---

## ♿ Acessibilidade (WCAG 2.1 AA)

- Skip link no topo
- Focus visible em todos elementos interativos
- Contraste 4.5:1 (tokens garantem)
- ARIA labels em botões/icon-only
- Semantic HTML5 (section, article, nav, main)
- Reduced motion support
- High contrast mode support

---

## 🔧 Stack Tecnológica

| Ferramenta | Versão | Uso |
|------------|--------|-----|
| **Vite** | 5.x | Dev server + Build |
| **PostCSS** | 8.x | Autoprefixer + CSSNano |
| **ESLint** | 8.x | Lint JS |
| **Prettier** | 3.x | Formatação |
| **Inter Variable** | Latest | Fonte principal (WOFF2) |

---

## 📚 Documentação Completa

- **Manual de Copy/Conversão:** `../01-MANUAL-LANDING-PAGE-ALTA-CONVERSAO.md`
- **Design System (Tokens + Componentes):** `../02-DESIGN-SYSTEM-BLUE.md`

---

## ⚠️ Legal / Disclaimer

> **Este template é apenas estrutura e design.**
> Resultados de vendas dependem de: oferta, copy, tráfego, nicho, preço, garantia, autoridade, timing.
> 
> **Não há garantia de conversão.** Teste, meça, itere.
> 
> Números citados (50.000+ alunos, R$ 1B+, etc.) são **exemplos ilustrativos** baseados em dados públicos dos infoprodutores analisados. Substitua pelos **seus dados reais**.

---

## 🤝 Suporte

- **Issues:** GitHub Issues do repo
- **Dúvidas de implementação:** Consulte os `.md` em `../`
- **Customização avançada:** Fork + adapte

---

**Feito para converter.** 💙🟡