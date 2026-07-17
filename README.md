# 🚀 Landing Page Kit — High Conversion Template

> **Kit completo para landing pages de infoprodutos** baseado na análise dos 3 maiores infoprodutores do Brasil: Pablo Marçal, Thiago Nigro (Primo Rico) e Érico Rocha.

---

## 📦 O Que Inclui

| Pasta/Arquivo | Descrição |
|---------------|-----------|
| `01-MANUAL-LANDING-PAGE-ALTA-CONVERSAO.md` | Manual definitivo: estrutura seção a seção, checklist técnico, roadmap A/B |
| `02-DESIGN-SYSTEM-BLUE.md` | Design System completo: tokens, componentes, seções, acessibilidade WCAG 2.1 AA |
| `03-TEMPLATE-HTML/` | **Template pronto para deploy** (Vite + vanilla JS) |
| `05-COPY-TEMPLATES/` | 50+ fórmulas de headline, email sequences, VSL scripts |

---

## 🎯 O Que Tem no Template (`03-TEMPLATE-HTML/`)

```
03-TEMPLATE-HTML/
├── index.html              # Landing page completa (mobile-first)
├── package.json            # Vite + scripts
├── vite.config.js          # Build otimizado (hash, minify, gzip)
├── css/
│   ├── variables.css       # Design tokens (cores OKLCH, typo, spacing)
│   ├── components.css      # Botões, forms, cards, badges, alerts
│   ├── sections.css        # Hero, Authority, Problem, Solution, etc.
│   └── main.css            # Build final compilado
├── js/
│   ├── main.js             # Entry point
│   ├── tracking.js         # GA4 + Meta CAPI + Hotjar/Clarity + Hotmart + LGPD
│   └── interactions.js     # Carousel, Modal, Counter, Smooth scroll, Tabs
└── public/                 # Assets estáticos (fonts, images)
```

---

## 🚀 Quick Start

```bash
# 1. Clone e entre
cd 03-TEMPLATE-HTML

# 2. Instale dependências
npm install

# 3. Dev server (hot reload)
npm run dev          # http://localhost:3000

# 4. Build produção
npm run build        # Gera /dist otimizado
```

---

## ⚙️ Configuração Obrigatória (3 arquivos, 5 min)

| Arquivo | O que alterar |
|---------|---------------|
| `js/tracking.js` (linhas 10-20) | Seus IDs: `ga4`, `metaPixel`, `hotjar`, `clarity`, `hotmartPixel` |
| `index.html` (~linha 400) | `href="https://pay.hotmart.com/SEU_LINK_REAL"` |
| `index.html` + `05-COPY-TEMPLATES/` | Substitua copy placeholder pelo seu (use `05-COPY-TEMPLATES/`) |

---

## 🎨 Design System — Paleta Blue Conversion

```css
/* Primary — Confiança, Autoridade, Tech */
--color-primary: oklch(0.45 0.20 250);      /* #2563EB */
--color-primary-hover: oklch(0.38 0.18 250);

/* Accent — Urgência, Valor, Premium */
--color-accent: oklch(0.65 0.22 85);        /* #F59E0B */
--color-accent-hover: oklch(0.55 0.20 85);
```

> Baseada nos 3 maiores: **Azul = Autoridade (Thiago Nigro/Érico)** + **Âmbar = Urgência/Valor (Pablo Marçal)**

---

## 📊 Tracking Incluso (LGPD-Ready)

| Plataforma | Eventos |
|------------|---------|
| **GA4** | `page_view`, `scroll_depth` (25/50/75/100%), `cta_click`, `form_submit`, `video_play/progress/complete`, `faq_open`, `outbound_click`, `file_download`, `purchase` |
| **Meta Pixel (CAPI)** | `PageView`, `Lead`, `InitiateCheckout`, `Purchase`, `AddToCart` |
| **Hotjar / Clarity** | Heatmaps, gravações, funis |
| **Hotmart Pixel** | `PageView`, `Lead`, `Purchase` |
| **LGPD** | Banner de consentimento nativo, só carrega scripts após `granted` |

---

## 📋 Seções da Landing Page (Ordem Validada)

| Seção | Baseada Em |
|-------|------------|
| **Hero** | Strike-through + promessa + prova imediata (Pablo) |
| **Authority** | Badges + números + cases vídeo (Thiago/Érico) |
| **Problem/Agitação** | 4 dores reais + pivot (Pablo) |
| **Solution/Method** | 3 pilares nomeados + micro-provas (Érico) |
| **Deliverables/Value Stack** | Principal + 3 bônus + urgência real (Todos) |
| **Social Proof** | Grid cases + contadores animados (Todos) |
| **FAQ** | 7 objeções reais + guarantee badge (Todos) |
| **Guarantee** | 7 dias incondicional + badges segurança (Todos) |
| **Final CTA** | Verbo benefício + parcelado + trust badges (Todos) |

---

## 🧪 A/B Testing Roadmap (Prioridade)

| Semana | Teste | Hipótese | Métrica |
|--------|-------|----------|---------|
| 1 | Headline A vs B | Benefício direto > Mecanismo | CTR / Scroll |
| 2 | CTA: "Comprar" vs "Começar" vs "Transformar" | Verbo benefício > Verbo transação | Conversão |
| 3 | Prova: Vídeo 30s vs Texto vs Números | Vídeo curto > Texto longo | Tempo / Conv. |
| 4 | Garantia: 7 vs 15 vs 30 dias | Mais dias = Menos risco percebido | Conv. / Reembolso |
| 5 | Preço: À vista vs Parcelado destaque | Parcelado = Barreira menor | Ticket médio / Conv. |
| 6 | Bônus urgência: Sim vs Não | Escassez real > Sem escassez | Conv. (últimas 24h) |

---

## 📱 Mobile-First + Acessibilidade

- ✅ Mobile-first breakpoints: 640 / 768 / 1024 / 1280px
- ✅ Touch targets mínimos 44×44px (botões 52px)
- ✅ Focus visible em todos elementos interativos
- ✅ Skip link no topo
- ✅ Contraste 4.5:1 (tokens garantem)
- ✅ `prefers-reduced-motion` suportado
- ✅ Semantic HTML5 (`section`, `article`, `nav`, `main`)

---

## 📁 Copy Templates (`05-COPY-TEMPLATES/`)

| Arquivo | Uso |
|---------|-----|
| `copy-formulas.md` | 50+ fórmulas de headline testadas (6 categorias) |
| `headline-formulas.md` | 60+ templates + framework A/B |
| `email-sequences.md` | Automação 5-7 dias (launch + evergreen) |
| `vsl-scripts.md` | 3 roteiros: 8min (tripwire), 20min (core), 30min (high-ticket) |

---

## 🏗️ Stack Técnica

| Ferramenta | Versão | Uso |
|------------|--------|-----|
| **Vite** | 5.x | Dev server + Build |
| **PostCSS** | 8.x | Autoprefixer + CSSNano |
| **ES Modules** | Native | Zero bundler overhead |
| **CSS Variables** | Native | Design tokens runtime |
| **Inter Variable Font** | Latest | Fonte única, pesos 100-900 |

---

## 📈 Benchmarks de Conversão (Referência)

| Métrica | Ruim | Bom | Top 1% |
|---------|------|-----|--------|
| **Hero → Scroll 50%** | < 30% | 40-55% | > 65% |
| **Hero → CTA Click** | < 1% | 2-4% | > 6% |
| **LP → Checkout** | < 0.5% | 1-2% | > 3% |
| **ROAS (tráfego frio)** | < 1.5 | 2-3 | > 4 |

---

## 📄 Licença

MIT — Use livremente em projetos próprios e de clientes.

---

## 🤝 Contribuição

1. Fork o repo
2. Crie branch: `git checkout -b feature/nova-secao`
3. Commit: `git commit -m "feat: adiciona seção X"`
4. Push: `git push origin feature/nova-secao`
5. Abra PR

---

## 📞 Suporte

- **Issues**: [GitHub Issues](https://github.com/eferreiradepaulajunior-design/landing-page-kit/issues)
- **Email**: edsonjr182@gmail.com

---

> **Feito para converter.** Baseado no que *realmente* funciona no mercado brasileiro de infoprodutos. Não é teoria — é engenharia reversa de quem fatura 7-9 dígitos. 💙🟡