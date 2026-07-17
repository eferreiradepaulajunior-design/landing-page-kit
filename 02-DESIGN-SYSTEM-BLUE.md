# 🎨 Design System: BLUE CONVERSION
## Sistema de Design para Landing Pages de Alta Conversão (Infoprodutos Brasil)

> **Baseado na análise visual e estrutural de:** Pablo Marçal (Mestres da Riqueza), Thiago Nigro (Grupo Primo/Primo Rico), Érico Rocha (Fórmula de Lançamento)
> **Paleta:** Azul Profissional + Acento Dourado/Âmbar (Confiança + Urgência)
> **Princípio:** "Design que não aparece — só converte"

---

## 🎯 1. DESIGN TOKENS (Variáveis CSS)

### 1.1 Paleta de Cores (OKLCH para consistência perceptual)

```css
:root {
  /* ===== AZUL PRIMÁRIO — Confiança, Autoridade, Tecnologia ===== */
  --color-blue-50:  oklch(0.97 0.02 250);   /* Backgrounds sutis */
  --color-blue-100: oklch(0.93 0.04 250);   /* Hover cards, borders */
  --color-blue-200: oklch(0.86 0.08 250);   /* Borders, disabled */
  --color-blue-300: oklch(0.75 0.12 250);   /* Placeholders, icons muted */
  --color-blue-400: oklch(0.62 0.16 250);   /* Icons, secondary text */
  --color-blue-500: oklch(0.52 0.19 250);   /* **PRIMARY BRAND** */
  --color-blue-600: oklch(0.45 0.20 250);   /* Hover primary buttons */
  --color-blue-700: oklch(0.38 0.18 250);   /* Active, strong text */
  --color-blue-800: oklch(0.30 0.15 250);   /* Headlines dark mode */
  --color-blue-900: oklch(0.22 0.12 250);   /* Near black blue */
  --color-blue-950: oklch(0.15 0.08 250);   /* Darkest */

  /* ===== ÂMBAR/DOURADO — Urgência, Valor, Premiação ===== */
  --color-amber-50:  oklch(0.98 0.02 85);
  --color-amber-100: oklch(0.94 0.06 85);
  --color-amber-200: oklch(0.88 0.12 85);
  --color-amber-300: oklch(0.80 0.18 85);
  --color-amber-400: oklch(0.72 0.20 85);
  --color-amber-500: oklch(0.65 0.22 85);   /* **ACCENT PRIMARY** */
  --color-amber-600: oklch(0.55 0.20 85);   /* Hover accent */
  --color-amber-700: oklch(0.45 0.16 85);   /* Active, strong */
  --color-amber-800: oklch(0.35 0.12 85);
  --color-amber-900: oklch(0.25 0.08 85);

  /* ===== SEMÂNTICOS (Derivados) ===== */
  --color-primary: var(--color-blue-600);
  --color-primary-hover: var(--color-blue-700);
  --color-primary-active: var(--color-blue-800);
  --color-primary-light: var(--color-blue-50);
  --color-primary-border: var(--color-blue-200);

  --color-accent: var(--color-amber-500);
  --color-accent-hover: var(--color-amber-600);
  --color-accent-active: var(--color-amber-700);
  --color-accent-light: var(--color-amber-50);
  --color-accent-border: var(--color-amber-200);

  --color-success: oklch(0.55 0.15 150);
  --color-success-light: oklch(0.95 0.03 150);
  --color-warning: var(--color-amber-600);
  --color-warning-light: var(--color-amber-50);
  --color-error: oklch(0.55 0.20 25);
  --color-error-light: oklch(0.97 0.03 25);

  /* ===== NEUTROS (Cinza Azulado — mais elegante que cinza puro) ===== */
  --color-neutral-0:   #ffffff;
  --color-neutral-50:  oklch(0.985 0.005 250);
  --color-neutral-100: oklch(0.96 0.01 250);
  --color-neutral-200: oklch(0.92 0.015 250);
  --color-neutral-300: oklch(0.86 0.02 250);
  --color-neutral-400: oklch(0.72 0.02 250);
  --color-neutral-500: oklch(0.58 0.02 250);
  --color-neutral-600: oklch(0.45 0.02 250);
  --color-neutral-700: oklch(0.35 0.02 250);
  --color-neutral-800: oklch(0.25 0.02 250);
  --color-neutral-900: oklch(0.18 0.02 250);
  --color-neutral-950: oklch(0.12 0.01 250);

  /* ===== ALIAS SEMÂNTICOS PARA USO DIRETO ===== */
  --color-bg: var(--color-neutral-0);
  --color-bg-secondary: var(--color-neutral-50);
  --color-bg-tertiary: var(--color-neutral-100);
  --color-bg-inverse: var(--color-neutral-900);

  --color-text-primary: var(--color-neutral-900);
  --color-text-secondary: var(--color-neutral-600);
  --color-text-tertiary: var(--color-neutral-400);
  --color-text-inverse: var(--color-neutral-0);
  --color-text-link: var(--color-primary);
  --color-text-link-hover: var(--color-primary-hover);

  --color-border: var(--color-neutral-200);
  --color-border-strong: var(--color-neutral-300);
  --color-border-focus: var(--color-primary);
  --color-border-error: var(--color-error);

  --color-overlay: oklch(0.15 0.02 250 / 0.6);
}
```

### 1.2 Modo Escuro (Opcional — para área de membros)

```css
@media (prefers-color-scheme: dark) {
  :root {
    --color-bg: var(--color-neutral-950);
    --color-bg-secondary: var(--color-neutral-900);
    --color-bg-tertiary: var(--color-neutral-800);

    --color-text-primary: var(--color-neutral-50);
    --color-text-secondary: var(--color-neutral-400);
    --color-text-tertiary: var(--color-neutral-500);

    --color-border: var(--color-neutral-800);
    --color-border-strong: var(--color-neutral-700);

    --color-primary-light: var(--color-blue-900);
    --color-accent-light: var(--color-amber-900);
  }
}

/* Ou via classe para controle manual */
[data-theme="dark"] { /* mesmas variáveis acima */ }
```

---

### 1.3 Tipografia (Inter + Display)

```css
:root {
  /* Font Families */
  --font-sans: 'Inter Variable', 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  --font-display: 'Inter Variable', 'Inter', system-ui, sans-serif;  /* Mesmo, pesos diferentes */
  --font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', monospace;

  /* Font Sizes — Escala Tipo (Major Third 1.25) */
  --text-xs:    0.75rem;   /* 12px — labels, captions */
  --text-sm:    0.875rem;  /* 14px — body small, meta */
  --text-base:  1rem;      /* 16px — body padrão */
  --text-lg:    1.125rem;  /* 18px — lead paragraph */
  --text-xl:    1.25rem;   /* 20px — subheadlines */
  --text-2xl:   1.5rem;    /* 24px — h3, card titles */
  --text-3xl:   1.875rem;  /* 30px — h2 */
  --text-4xl:   2.25rem;   /* 36px — h1 mobile */
  --text-5xl:   3rem;      /* 48px — h1 desktop */
  --text-6xl:   3.75rem;   /* 60px — hero headline */
  --text-7xl:   4.5rem;    /* 72px — hero XL */

  /* Line Heights */
  --leading-tight:   1.1;
  --leading-snug:    1.375;
  --leading-normal:  1.5;
  --leading-relaxed: 1.625;
  --leading-loose:   2;

  /* Font Weights */
  --font-light:      300;
  --font-normal:     400;
  --font-medium:     500;
  --font-semibold:   600;
  --font-bold:       700;
  --font-extrabold:  800;

  /* Letter Spacing */
  --tracking-tighter: -0.05em;
  --tracking-tight:   -0.025em;
  --tracking-normal:  0;
  --tracking-wide:    0.025em;
  --tracking-wider:   0.05em;
  --tracking-widest:  0.1em;
}
```

**Uso por Elemento:**
| Elemento | Tamanho | Peso | Line Height | Tracking |
|----------|---------|------|-------------|----------|
| Hero Headline | `--text-6xl` / `--text-7xl` | `--font-extrabold` | `--leading-tight` | `--tracking-tighter` |
| H1 Section | `--text-4xl` / `--text-5xl` | `--font-bold` | `--leading-tight` | `--tracking-tight` |
| H2 | `--text-3xl` | `--font-semibold` | `--leading-snug` | `--tracking-tight` |
| H3 / Card Title | `--text-2xl` | `--font-semibold` | `--leading-snug` | `--tracking-normal` |
| Body Large (Lead) | `--text-lg` | `--font-normal` | `--leading-relaxed` | `--tracking-normal` |
| Body | `--text-base` | `--font-normal` | `--leading-normal` | `--tracking-normal` |
| Body Small / Meta | `--text-sm` | `--font-normal` | `--leading-normal` | `--tracking-normal` |
| Label / Caption | `--text-xs` | `--font-medium` | `--leading-normal` | `--tracking-wide` |
| Button | `--text-sm` / `--text-base` | `--font-semibold` | `--leading-none` | `--tracking-wide` |
| Number/Money | `--text-base`+ | `--font-bold`/`-extrabold` | `--leading-tight` | `--tracking-normal` |

---

### 1.4 Espaçamento (Sistema 4px / 8px base)

```css
:root {
  --space-0:     0;
  --space-1:     0.25rem;  /* 4px  */
  --space-2:     0.5rem;   /* 8px  */
  --space-3:     0.75rem;  /* 12px */
  --space-4:     1rem;     /* 16px */
  --space-5:     1.25rem;  /* 20px */
  --space-6:     1.5rem;   /* 24px */
  --space-8:     2rem;     /* 32px */
  --space-10:    2.5rem;   /* 40px */
  --space-12:    3rem;     /* 48px */
  --space-16:    4rem;     /* 64px */
  --space-20:    5rem;     /* 80px */
  --space-24:    6rem;     /* 96px */
  --space-32:    8rem;     /* 128px */

  /* Semantic spacing */
  --space-section-y: var(--space-16);    /* Padding vertical de seções */
  --space-section-x: var(--space-6);     /* Padding horizontal mobile */
  --space-section-x-lg: var(--space-12); /* Padding horizontal desktop */
  --space-container: var(--space-6);     /* Gap grid containers */
  --space-card: var(--space-6);          /* Padding interno cards */
  --space-card-lg: var(--space-8);       /* Padding cards grandes */
}
```

**Breakpoints:**
```css
:root {
  --bp-sm:  640px;   /* Mobile landscape */
  --bp-md:  768px;   /* Tablet */
  --bp-lg:  1024px;  /* Desktop */
  --bp-xl:  1280px;  /* Wide */
  --bp-2xl: 1536px;  /* Ultra-wide */

  --container-max: 1200px;  /* Largura máx conteúdo */
  --container-padding: var(--space-section-x);
}
```

---

### 1.5 Border Radius

```css
:root {
  --radius-none:     0;
  --radius-xs:       0.125rem;  /* 2px  — badges, chips */
  --radius-sm:       0.25rem;   /* 4px  — inputs, buttons small */
  --radius-md:       0.375rem;  /* 6px  — buttons, cards padrão */
  --radius-lg:       0.5rem;    /* 8px  — cards grandes, modals */
  --radius-xl:       0.75rem;   /* 12px — hero cards, feature boxes */
  --radius-2xl:      1rem;      /* 16px — containers principais */
  --radius-full:     9999px;    /* pills, avatars, badges */
}
```

---

### 1.6 Sombras (Elevation System)

```css
:root {
  /* Nível 0 — Flat */
  --shadow-0: none;

  /* Nível 1 — Sutil (cards, inputs focus) */
  --shadow-1: 0 1px 2px 0 oklch(0.2 0.02 250 / 0.05);

  /* Nível 2 — Baixo (cards hover, dropdowns) */
  --shadow-2: 0 4px 6px -1px oklch(0.2 0.02 250 / 0.07),
              0 2px 4px -2px oklch(0.2 0.02 250 / 0.04);

  /* Nível 3 — Médio (modals, popovers) */
  --shadow-3: 0 10px 15px -3px oklch(0.2 0.02 250 / 0.08),
              0 4px 6px -4px oklch(0.2 0.02 250 / 0.05);

  /* Nível 4 — Alto (hero cards, sticky headers) */
  --shadow-4: 0 20px 25px -5px oklch(0.2 0.02 250 / 0.10),
              0 8px 10px -6px oklch(0.2 0.02 250 / 0.06);

  /* Nível 5 — Máximo (toasts, drawers mobile) */
  --shadow-5: 0 25px 50px -12px oklch(0.2 0.02 250 / 0.15);

  /* Focus Ring (Acessibilidade) */
  --focus-ring: 0 0 0 3px var(--color-blue-100);
  --focus-ring-dark: 0 0 0 3px var(--color-blue-800);

  /* Glow Primário (CTAs, badges ativos) */
  --glow-primary: 0 0 20px oklch(0.52 0.19 250 / 0.3);
  --glow-accent: 0 0 20px oklch(0.65 0.22 85 / 0.4);
}
```

---

### 1.7 Transições e Animações

```css
:root {
  --duration-instant:  0ms;
  --duration-fast:     150ms;
  --duration-normal:   250ms;
  --duration-slow:     350ms;
  --duration-slower:   500ms;

  --ease-linear:     linear;
  --ease-in:         cubic-bezier(0.4, 0, 1, 1);
  --ease-out:        cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out:     cubic-bezier(0.4, 0, 0.2, 1);
  --ease-bounce:     cubic-bezier(0.68, -0.55, 0.265, 1.55);
  --ease-spring:     cubic-bezier(0.34, 1.56, 0.64, 1);

  /* Transições padrão */
  --transition-fast:   var(--duration-fast)   var(--ease-out);
  --transition-normal: var(--duration-normal) var(--ease-out);
  --transition-slow:   var(--duration-slow)   var(--ease-out);
  --transition-spring: var(--duration-slower) var(--ease-spring);

  /* Reduzir movimento (acessibilidade) */
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
}
```

---

### 1.8 Z-Index Scale

```css
:root {
  --z-hide:       -1;
  --z-base:       0;
  --z-dropdown:   100;
  --z-sticky:     200;
  --z-fixed:      300;
  --z-modal-backdrop: 400;
  --z-modal:      500;
  --z-popover:    600;
  --z-tooltip:    700;
  --z-toast:      800;
  --z-max:        9999;
}
```

---

## 🧱 2. COMPONENTES BASE

### 2.1 Botões (Button System)

```css
/* ===== BASE ===== */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  line-height: var(--leading-none);
  letter-spacing: var(--tracking-wide);
  text-decoration: none;
  white-space: nowrap;
  border: 2px solid transparent;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  user-select: none;

  /* Focus visível para acessibilidade */
  &:focus-visible {
    outline: none;
    box-shadow: var(--focus-ring);
  }
}

/* Tamanhos */
.btn-sm  { padding: var(--space-1) var(--space-3); font-size: var(--text-xs); gap: var(--space-1); }
.btn-md  { padding: var(--space-2) var(--space-5); font-size: var(--text-sm); }
.btn-lg  { padding: var(--space-3) var(--space-7); font-size: var(--text-base); }
.btn-xl  { padding: var(--space-4) var(--space-10); font-size: var(--text-lg); }

/* ===== VARIANTES ===== */

/* Primary — Ação principal (CTA) */
.btn-primary {
  background: var(--color-primary);
  color: var(--color-text-inverse);
  border-color: var(--color-primary);
  box-shadow: var(--shadow-2);

  &:hover:not(:disabled) {
    background: var(--color-primary-hover);
    border-color: var(--color-primary-hover);
    box-shadow: var(--shadow-3), var(--glow-primary);
    transform: translateY(-1px);
  }
  &:active:not(:disabled) {
    background: var(--color-primary-active);
    transform: translateY(0);
    box-shadow: var(--shadow-1);
  }
}

/* Secondary — Ação secundária */
.btn-secondary {
  background: transparent;
  color: var(--color-primary);
  border-color: var(--color-primary);

  &:hover:not(:disabled) {
    background: var(--color-primary-light);
    border-color: var(--color-primary-hover);
  }
  &:active:not(:disabled) {
    background: var(--color-blue-100);
  }
}

/* Accent — Urgência, bônus, "Só hoje" */
.btn-accent {
  background: var(--color-accent);
  color: var(--color-text-inverse);
  border-color: var(--color-accent);
  box-shadow: var(--shadow-2);

  &:hover:not(:disabled) {
    background: var(--color-accent-hover);
    border-color: var(--color-accent-hover);
    box-shadow: var(--shadow-3), var(--glow-accent);
    transform: translateY(-1px);
  }
}

/* Ghost — Mínimo visual */
.btn-ghost {
  background: transparent;
  color: var(--color-text-secondary);
  border-color: transparent;

  &:hover:not(:disabled) {
    background: var(--color-bg-tertiary);
    color: var(--color-text-primary);
  }
}

/* Outline — Borda apenas */
.btn-outline {
  background: transparent;
  color: var(--color-text-primary);
  border-color: var(--color-border);

  &:hover:not(:disabled) {
    background: var(--color-bg-tertiary);
    border-color: var(--color-border-strong);
  }
}

/* Destrutivo */
.btn-destructive {
  background: var(--color-error);
  color: var(--color-text-inverse);
  border-color: var(--color-error);

  &:hover:not(:disabled) {
    background: oklch(0.50 0.20 25);
  }
}

/* Largura total */
.btn-block { width: 100%; }

/* Loading state */
.btn-loading {
  position: relative;
  color: transparent !important;
  pointer-events: none;
}
.btn-loading::after {
  content: "";
  position: absolute;
  width: 1.25rem;
  height: 1.25rem;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* Desabilitado */
.btn:disabled,
.btn[aria-disabled="true"] {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
  box-shadow: var(--shadow-1) !important;
}

/* Com ícone à esquerda/direita */
.btn-icon-left { flex-direction: row; }
.btn-icon-right { flex-direction: row-reverse; }
```

---

### 2.2 Inputs e Formulários

```css
/* ===== FORM FIELD WRAPPER ===== */
.form-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.form-label {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text-primary);
  letter-spacing: var(--tracking-normal);
}

.form-hint {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
}

.form-error {
  font-size: var(--text-xs);
  color: var(--color-error);
  display: flex;
  align-items: center;
  gap: var(--space-1);
}

/* ===== INPUT BASE ===== */
.form-input,
.form-select,
.form-textarea {
  width: 100%;
  font-family: var(--font-sans);
  font-size: var(--text-base);
  font-weight: var(--font-normal);
  line-height: var(--leading-normal);
  color: var(--color-text-primary);
  background: var(--color-bg);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-3) var(--space-4);
  transition: all var(--transition-fast);

  &::placeholder {
    color: var(--color-text-tertiary);
  }

  &:hover:not(:disabled):not([aria-invalid="true"]) {
    border-color: var(--color-border-strong);
  }

  &:focus {
    outline: none;
    border-color: var(--color-border-focus);
    box-shadow: var(--focus-ring);
  }

  &:disabled {
    background: var(--color-bg-tertiary);
    color: var(--color-text-tertiary);
    cursor: not-allowed;
  }

  &[aria-invalid="true"] {
    border-color: var(--color-error);
    &:focus {
      box-shadow: 0 0 0 3px var(--color-error-light);
    }
  }
}

/* Select nativo com ícone */
.form-select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20' fill='none' stroke='%2364748B' stroke-width='1.5'%3E%3Cpath d='M6 8l4 4 4-4'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right var(--space-3) center;
  padding-right: var(--space-10);
}

/* Textarea */
.form-textarea {
  min-height: 120px;
  resize: vertical;
  font-family: var(--font-sans);
}

/* ===== CHECKBOX / RADIO ===== */
.form-checkbox,
.form-radio {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  cursor: pointer;
}

.form-checkbox input,
.form-radio input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.form-checkbox .checkmark,
.form-radio .radiomark {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border: 2px solid var(--color-border);
  background: var(--color-bg);
  transition: all var(--transition-fast);
  flex-shrink: 0;
}

.form-checkbox .checkmark { border-radius: var(--radius-sm); }
.form-radio .radiomark { border-radius: var(--radius-full); }

.form-checkbox input:checked + .checkmark {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-text-inverse);
}
.form-checkbox input:checked + .checkmark::after {
  content: "✓";
  font-size: 12px;
  font-weight: bold;
}

.form-radio input:checked + .radiomark {
  border-color: var(--color-primary);
}
.form-radio input:checked + .radiomark::after {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: var(--radius-full);
  background: var(--color-primary);
}

.form-checkbox input:focus-visible + .checkmark,
.form-radio input:focus-visible + .radiomark {
  box-shadow: var(--focus-ring);
}

.form-checkbox-label,
.form-radio-label {
  font-size: var(--text-sm);
  color: var(--color-text-primary);
  cursor: pointer;
  user-select: none;
}

/* ===== INPUT GROUP (com prefixo/sufixo) ===== */
.input-group {
  display: flex;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--color-bg);
  transition: all var(--transition-fast);

  &:focus-within {
    border-color: var(--color-border-focus);
    box-shadow: var(--focus-ring);
  }
}

.input-group-addon {
  display: flex;
  align-items: center;
  padding: var(--space-3) var(--space-4);
  background: var(--color-bg-tertiary);
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  border-right: 2px solid var(--color-border);
  white-space: nowrap;
}

.input-group .form-input {
  border: none;
  border-radius: 0;
  flex: 1;
  &:focus { box-shadow: none; }
}
```

---

### 2.3 Cards (Card System)

```css
/* ===== BASE CARD ===== */
.card {
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--space-card);
  transition: all var(--transition-normal);
}

.card-hover {
  &:hover {
    border-color: var(--color-primary-border);
    box-shadow: var(--shadow-3);
    transform: translateY(-2px);
  }
}

.card-bordered { border-width: 2px; }
.card-elevated { box-shadow: var(--shadow-2); }

/* Variantes */
.card-primary {
  border-color: var(--color-primary-border);
  background: linear-gradient(180deg, var(--color-primary-light) 0%, var(--color-bg) 100%);
}

.card-accent {
  border-color: var(--color-accent-border);
  background: linear-gradient(180deg, var(--color-accent-light) 0%, var(--color-bg) 100%);
}

.card-inverse {
  background: var(--color-bg-inverse);
  border-color: var(--color-neutral-800);
  color: var(--color-text-inverse);
}

/* Card com badge */
.card-with-badge {
  position: relative;
}
.card-badge {
  position: absolute;
  top: calc(-1 * var(--space-3));
  right: var(--space-4);
  /* badge styles abaixo */
}

/* ===== FEATURE CARD (para grid de benefícios) ===== */
.feature-card {
  @extend .card, .card-hover;
  text-align: center;
  padding: var(--space-card-lg);
}

.feature-icon {
  width: 64px;
  height: 64px;
  border-radius: var(--radius-xl);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--space-4);
  font-size: 1.5rem;
  background: var(--color-primary-light);
  color: var(--color-primary);
}

.feature-card:hover .feature-icon {
  background: var(--color-primary);
  color: var(--color-text-inverse);
  box-shadow: var(--glow-primary);
}

.feature-title { @extend .text-2xl, .font-semibold; margin-bottom: var(--space-2); }
.feature-desc { @extend .text-base, .text-secondary; }

/* ===== TESTIMONIAL CARD ===== */
.testimonial-card {
  @extend .card, .card-hover;
  padding: var(--space-card-lg);
}

.testimonial-header {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
}

.testimonial-avatar {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-full);
  object-fit: cover;
  border: 2px solid var(--color-border);
}

.testimonial-author {
  .name { @extend .font-semibold, .text-sm; }
  .meta { @extend .text-xs, .text-tertiary; }
}

.testimonial-text {
  @extend .text-base, .text-primary;
  line-height: var(--leading-relaxed);
  margin-bottom: var(--space-4);
}

.testimonial-result {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-1) var(--space-3);
  background: var(--color-accent-light);
  color: var(--color-amber-700);
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
}
```

---

### 2.4 Badges e Tags

```css
/* ===== BADGE BASE ===== */
.badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-full);
  white-space: nowrap;
  line-height: var(--leading-none);
}

/* Variantes */
.badge-primary {
  background: var(--color-primary-light);
  color: var(--color-primary);
  border: 1px solid var(--color-primary-border);
}

.badge-accent {
  background: var(--color-accent-light);
  color: var(--color-amber-700);
  border: 1px solid var(--color-accent-border);
}

.badge-success {
  background: var(--color-success-light);
  color: var(--color-success);
}

.badge-warning {
  background: var(--color-warning-light);
  color: var(--color-warning);
}

.badge-error {
  background: var(--color-error-light);
  color: var(--color-error);
}

.badge-neutral {
  background: var(--color-bg-tertiary);
  color: var(--color-text-secondary);
  border: 1px solid var(--color-border);
}

.badge-inverse {
  background: var(--color-text-primary);
  color: var(--color-text-inverse);
}

/* Badge com pulso (urgência) */
.badge-pulse {
  animation: pulse 2s ease-in-out infinite;
}
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

/* Badge "SÓ HOJE" / Urgência */
.badge-urgency {
  background: linear-gradient(135deg, var(--color-amber-500), var(--color-amber-600));
  color: var(--color-text-inverse);
  border: none;
  box-shadow: var(--shadow-2), var(--glow-accent);
  animation: pulse 1.5s ease-in-out infinite;
}

/* Tamanhos */
.badge-sm { padding: var(--space-0) var(--space-1); font-size: 10px; }
.badge-lg { padding: var(--space-2) var(--space-3); font-size: var(--text-sm); }
```

---

### 2.5 Avatar

```css
.avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  background: var(--color-bg-tertiary);
  color: var(--color-text-tertiary);
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  overflow: hidden;
  flex-shrink: 0;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-sm { width: 32px; height: 32px; font-size: var(--text-xs); }
.avatar-lg { width: 56px; height: 56px; font-size: var(--text-lg); }
.avatar-xl { width: 80px; height: 80px; font-size: var(--text-2xl); }

/* Grupo de avatares (stack) */
.avatar-group {
  display: flex;
  .avatar + .avatar { margin-left: -12px; border: 2px solid var(--color-bg); }
  .avatar:first-child { z-index: 3; }
  .avatar:nth-child(2) { z-index: 2; }
  .avatar:nth-child(3) { z-index: 1; }
}
```

---

### 2.6 Alert / Toast / Notification

```css
.alert {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-4);
  border-radius: var(--radius-lg);
  border: 1px solid;
}

.alert-icon {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  margin-top: 2px;
}

.alert-content { flex: 1; min-width: 0; }
.alert-title { font-weight: var(--font-semibold); margin-bottom: var(--space-1); }
.alert-text { font-size: var(--text-sm); line-height: var(--leading-normal); }
.alert-close { flex-shrink: 0; color: var(--color-text-tertiary); cursor: pointer; }

/* Variantes */
.alert-info    { background: var(--color-primary-light); border-color: var(--color-primary-border); color: var(--color-blue-800); }
.alert-success { background: var(--color-success-light); border-color: var(--color-success); color: oklch(0.35 0.15 150); }
.alert-warning { background: var(--color-warning-light); border-color: var(--color-warning); color: var(--color-amber-800); }
.alert-error   { background: var(--color-error-light); border-color: var(--color-error); color: var(--color-error); }

/* Toast (canto inferior) */
.toast-container {
  position: fixed;
  bottom: var(--space-6);
  right: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  z-index: var(--z-toast);
  max-width: 380px;
}

.toast {
  @extend .alert;
  animation: toast-in var(--duration-normal) var(--ease-out);
  box-shadow: var(--shadow-4);
}
@keyframes toast-in {
  from { opacity: 0; transform: translateX(100px); }
  to { opacity: 1; transform: translateX(0); }
}
.toast-exiting { animation: toast-out var(--duration-fast) var(--ease-in) forwards; }
@keyframes toast-out { to { opacity: 0; transform: translateX(100px); } }
```

---

## 🏗️ 3. LAYOUT E SEÇÕES (Section Components)

### 3.1 Container & Grid

```css
.container {
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--container-padding);
}

.container-fluid { max-width: 100%; padding: 0 var(--space-6); }
.container-narrow { max-width: 800px; }
.container-wide { max-width: 1400px; }

/* Grid System */
.grid {
  display: grid;
  gap: var(--space-container);
}

.grid-cols-1 { grid-template-columns: 1fr; }
.grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
.grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
.grid-cols-4 { grid-template-columns: repeat(4, 1fr); }

/* Responsive */
@media (max-width: 768px) {
  .grid-cols-2,
  .grid-cols-3,
  .grid-cols-4 { grid-template-columns: 1fr; }
}

@media (min-width: 768px) and (max-width: 1024px) {
  .grid-cols-3,
  .grid-cols-4 { grid-template-columns: repeat(2, 1fr); }
}

/* Flex utilities */
.flex { display: flex; }
.flex-col { flex-direction: column; }
.items-center { align-items: center; }
.justify-center { justify-content: center; }
.justify-between { justify-content: space-between; }
.gap-2 { gap: var(--space-2); }
.gap-4 { gap: var(--space-4); }
.gap-6 { gap: var(--space-6); }
.gap-8 { gap: var(--space-8); }
```

---

### 3.2 Hero Section (A mais crítica)

```css
.hero {
  position: relative;
  padding: var(--space-20) 0 var(--space-16);
  overflow: hidden;
}

/* Background sutil com gradiente radial */
.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 60% 50% at 20% 0%, var(--color-primary-light) 0%, transparent 60%),
    radial-gradient(ellipse 40% 40% at 80% 100%, var(--color-accent-light) 0%, transparent 50%);
  opacity: 0.5;
  pointer-events: none;
  z-index: -1;
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-6);
  padding: var(--space-2) var(--space-4);
  background: var(--color-bg);
  border: 1px solid var(--color-primary-border);
  border-radius: var(--radius-full);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-primary);
  box-shadow: var(--shadow-2);
}

.hero-headline {
  font-size: var(--text-6xl);
  font-weight: var(--font-extrabold);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tighter);
  color: var(--color-text-primary);
  margin-bottom: var(--space-6);
}

.hero-headline .highlight {
  background: linear-gradient(135deg, var(--color-primary), var(--color-blue-400));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-headline .strike {
  text-decoration: line-through;
  color: var(--color-text-tertiary);
  position: relative;
}
.hero-headline .strike::after {
  content: "";
  position: absolute;
  bottom: 0.3em;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--color-text-tertiary);
}

.hero-headline .correction {
  color: var(--color-accent);
  font-weight: var(--font-extrabold);
}

.hero-subheadline {
  font-size: var(--text-xl);
  line-height: var(--leading-relaxed);
  color: var(--color-text-secondary);
  max-width: 60ch;
  margin: 0 auto var(--space-8);
}

.hero-proof {
  display: flex;
  justify-content: center;
  gap: var(--space-8);
  margin-bottom: var(--space-10);
  flex-wrap: wrap;
}

.hero-proof-item { text-align: center; }
.hero-proof-number {
  font-size: var(--text-4xl);
  font-weight: var(--font-extrabold);
  color: var(--color-text-primary);
  line-height: var(--leading-tight);
}
.hero-proof-label {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-top: var(--space-1);
}

.hero-cta-group {
  display: flex;
  justify-content: center;
  gap: var(--space-4);
  flex-wrap: wrap;
  margin-bottom: var(--space-6);
}

.hero-guarantee {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  font-size: var(--text-sm);
  color: var(--color-text-tertiary);
}

.hero-guarantee-item {
  display: flex;
  align-items: center;
  gap: var(--space-1);
}

/* Mobile adjustments */
@media (max-width: 768px) {
  .hero { padding: var(--space-12) 0 var(--space-10); }
  .hero-headline { font-size: var(--text-4xl); }
  .hero-proof { gap: var(--space-6); }
  .hero-proof-number { font-size: var(--text-3xl); }
  .hero-cta-group { flex-direction: column; align-items: center; }
  .hero-cta-group .btn { width: 100%; max-width: 320px; }
}
```

---

### 3.3 Section Wrapper (Padrão para todas as seções)

```css
.section {
  padding: var(--space-section-y) 0;
  position: relative;
}

.section-header {
  text-align: center;
  max-width: 700px;
  margin: 0 auto var(--space-12);
}

.section-badge {
  @extend .badge, .badge-primary;
  margin-bottom: var(--space-4);
  display: inline-block;
}

.section-title {
  font-size: var(--text-4xl);
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  color: var(--color-text-primary);
  margin-bottom: var(--space-4);
}

.section-title .highlight {
  background: linear-gradient(135deg, var(--color-primary), var(--color-blue-400));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.section-subtitle {
  font-size: var(--text-lg);
  line-height: var(--leading-relaxed);
  color: var(--color-text-secondary);
}

/* Divisor decorativo */
.section-divider {
  width: 60px;
  height: 4px;
  background: linear-gradient(90deg, var(--color-primary), var(--color-accent));
  border-radius: var(--radius-full);
  margin: var(--space-6) auto 0;
}

/* Backgrounds alternados */
.section-alt {
  background: var(--color-bg-secondary);
}
.section-alt:nth-child(even) { /* auto via nth-child no HTML */ }
```

---

### 3.4 Problem/Agitation Section

```css
.problem-section { @extend .section; }

.problem-grid {
  @extend .grid, .grid-cols-2, .gap-6;
}

.problem-card {
  @extend .card, .card-hover, .card-bordered;
  padding: var(--space-card-lg);
  text-align: left;
}

.problem-icon {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-xl);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  margin-bottom: var(--space-4);
  background: var(--color-error-light);
  color: var(--color-error);
}

.problem-title {
  @extend .text-xl, .font-semibold;
  margin-bottom: var(--space-2);
  color: var(--color-text-primary);
}

.problem-text {
  @extend .text-base, .text-secondary;
  line-height: var(--leading-relaxed);
}

.problem-pivot {
  text-align: center;
  margin-top: var(--space-10);
  padding: var(--space-8);
  background: var(--color-primary-light);
  border: 1px solid var(--color-primary-border);
  border-radius: var(--radius-2xl);
}

.problem-pivot-text {
  font-size: var(--text-xl);
  font-weight: var(--font-medium);
  color: var(--color-primary);
  max-width: 600px;
  margin: 0 auto;
}
```

---

### 3.5 Solution/Method Section

```css
.solution-section { @extend .section; }

.solution-steps {
  @extend .grid, .gap-8;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}

.solution-step {
  @extend .card, .card-hover;
  padding: var(--space-card-lg);
  position: relative;
}

.step-number {
  position: absolute;
  top: var(--space-4);
  right: var(--space-4);
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  background: var(--color-primary-light);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: var(--font-extrabold);
  font-size: var(--text-lg);
  border: 2px solid var(--color-primary-border);
}

.step-icon {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-xl);
  background: var(--color-primary-light);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  margin-bottom: var(--space-4);
}

.step-title { @extend .text-xl, .font-semibold; margin-bottom: var(--space-3); }
.step-list { list-style: none; display: flex; flex-direction: column; gap: var(--space-2); }
.step-list li {
  @extend .text-sm, .text-secondary;
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  line-height: var(--leading-relaxed);
}
.step-list li::before {
  content: "✓";
  color: var(--color-primary);
  font-weight: var(--font-bold);
  flex-shrink: 0;
  margin-top: 2px;
}

/* Diagrama do mecanismo */
.mechanism-diagram {
  margin-top: var(--space-12);
  text-align: center;
}
.mechanism-diagram img {
  max-width: 100%;
  height: auto;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-3);
  border: 1px solid var(--color-border);
}
```

---

### 3.6 Deliverables/Stack de Valor

```css
.deliverables-section { @extend .section; }

.deliverables-grid {
  @extend .grid, .gap-6;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
}

.deliverable-card {
  @extend .card, .card-hover;
  padding: var(--space-card-lg);
  display: flex;
  flex-direction: column;
  position: relative;
}

.deliverable-badge {
  position: absolute;
  top: var(--space-4);
  right: var(--space-4);
}

.deliverable-main { @extend .badge, .badge-primary; }
.deliverable-bonus { @extend .badge, .badge-accent; }
.deliverable-urgency { @extend .badge, .badge-urgency; }

.deliverable-title {
  @extend .text-xl, .font-semibold;
  margin: var(--space-4) 0 var(--space-2);
}

.deliverable-meta {
  @extend .text-sm, .text-tertiary;
  margin-bottom: var(--space-4);
}

.deliverable-items {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  flex: 1;
  margin-bottom: var(--space-4);
}
.deliverable-items li {
  @extend .text-sm, .text-secondary;
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  line-height: var(--leading-relaxed);
}
.deliverable-items li::before {
  content: "→";
  color: var(--color-primary);
  font-weight: var(--font-bold);
  flex-shrink: 0;
}

.deliverable-value {
  @extend .text-base, .font-bold;
  color: var(--color-primary);
}

/* Stack de Valor Total */
.value-stack {
  margin-top: var(--space-12);
  padding: var(--space-8);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-2xl);
  text-align: center;
}

.value-row {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: var(--space-8);
  flex-wrap: wrap;
  margin-bottom: var(--space-4);
}

.value-item {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.value-label { @extend .text-sm, .text-tertiary; text-transform: uppercase; letter-spacing: var(--tracking-wide); }
.value-amount { @extend .text-3xl, .font-extrabold; }
.value-amount.highlight { color: var(--color-accent); }
.value-installment { @extend .text-sm, .text-tertiary; }

.value-divider {
  @extend .text-2xl, .font-bold;
  color: var(--color-text-tertiary);
}

.value-savings {
  @extend .text-lg, .font-semibold;
  color: var(--color-success);
  margin-top: var(--space-4);
}
.value-savings strong { color: var(--color-text-primary); }
```

---

### 3.7 Social Proof / Testimonials

```css
.social-proof-section { @extend .section; }

/* Carrossel de vídeos */
.testimonial-carousel {
  position: relative;
  margin-bottom: var(--space-12);
}

.testimonial-video-card {
  @extend .card, .card-hover;
  overflow: hidden;
  aspect-ratio: 16/9;
  background: var(--color-neutral-900);
}

.testimonial-video-card video { width: 100%; height: 100%; object-fit: cover; }
.testimonial-video-card .testimonial-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 50%, var(--color-overlay) 100%);
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.testimonial-overlay h4 { @extend .text-lg, .font-semibold, .text-inverse; margin-bottom: var(--space-1); }
.testimonial-overlay p { @extend .text-sm, .text-inverse; opacity: 0.9; margin-bottom: var(--space-2); }
.testimonial-tag {
  @extend .badge, .badge-primary;
  width: fit-content;
}

/* Grid de cases escritos */
.cases-grid {
  @extend .grid, .gap-6;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}

.case-card {
  @extend .card, .card-hover, .card-bordered;
  padding: var(--space-card-lg);
  text-align: center;
}

.case-result { @extend .text-4xl, .font-extrabold; color: var(--color-accent); line-height: var(--leading-tight); }
.case-time { @extend .text-lg, .font-medium; color: var(--color-primary); margin-bottom: var(--space-2); }
.case-desc { @extend .text-sm, .text-secondary; margin-bottom: var(--space-4); }
.case-author { @extend .text-xs, .text-tertiary; font-style: italic; }

/* Contadores animados */
.social-counter {
  @extend .grid, .grid-cols-3, .gap-8;
  margin-top: var(--space-12);
  padding: var(--space-8);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-2xl);
  text-align: center;
}

.counter-item .counter-number {
  @extend .text-4xl, .font-extrabold;
  color: var(--color-text-primary);
  line-height: var(--leading-tight);
}
.counter-item .counter-label { @extend .text-sm, .text-tertiary; margin-top: var(--space-1); }
```

---

### 3.8 FAQ Section

```css
.faq-section { @extend .section; }

.faq-list {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.faq-item {
  @extend .card, .card-bordered;
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.faq-question {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-5) var(--space-6);
  background: transparent;
  border: none;
  text-align: left;
  font-family: inherit;
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: var(--color-text-primary);
  cursor: pointer;
  gap: var(--space-4);
}

.faq-icon {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-tertiary);
  transition: transform var(--transition-fast);
}

.faq-item[open] .faq-icon { transform: rotate(45deg); }

.faq-answer {
  padding: 0 var(--space-6) var(--space-6);
  @extend .text-base, .text-secondary;
  line-height: var(--leading-relaxed);
  animation: faq-open var(--duration-normal) var(--ease-out);
}

@keyframes faq-open {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

.faq-answer ul { margin: var(--space-3) 0; padding-left: var(--space-6); }
.faq-answer li { margin-bottom: var(--space-2); }
.faq-answer .badge { margin-left: var(--space-2); }
.faq-guarantee-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  margin-top: var(--space-3);
  padding: var(--space-2) var(--space-3);
  background: var(--color-success-light);
  color: var(--color-success);
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
}
```

---

### 3.9 Guarantee/Trust Section

```css
.guarantee-section {
  @extend .section;
  background: var(--color-bg-secondary);
}

.guarantee-card {
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
  padding: var(--space-10);
  @extend .card, .card-elevated;
  border-color: var(--color-primary-border);
  background: linear-gradient(180deg, var(--color-primary-light) 0%, var(--color-bg) 100%);
}

.guarantee-icon {
  width: 80px;
  height: 80px;
  border-radius: var(--radius-full);
  background: var(--color-primary);
  color: var(--color-text-inverse);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  margin-bottom: var(--space-6);
  box-shadow: var(--glow-primary);
}

.guarantee-title { @extend .text-3xl, .font-bold; margin-bottom: var(--space-4); }
.guarantee-text { @extend .text-lg, .text-secondary; line-height: var(--leading-relaxed); margin-bottom: var(--space-8); }

.guarantee-badges {
  display: flex;
  justify-content: center;
  gap: var(--space-4);
  flex-wrap: wrap;
}
.guarantee-badge {
  width: 64px;
  height: 64px;
  border-radius: var(--radius-lg);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-1);
  transition: all var(--transition-fast);
}
.guarantee-badge:hover { transform: translateY(-2px); box-shadow: var(--shadow-2); }
.guarantee-badge img { max-width: 36px; max-height: 36px; }
```

---

### 3.10 Final CTA Section

```css
.cta-final-section {
  @extend .section;
  background: var(--color-primary);
  color: var(--color-text-inverse);
}

.cta-final-card {
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
  padding: var(--space-10);
}

.cta-final-title { @extend .text-4xl, .font-extrabold; line-height: var(--leading-tight); margin-bottom: var(--space-4); }
.cta-final-text { @extend .text-lg; opacity: 0.9; line-height: var(--leading-relaxed); margin-bottom: var(--space-8); }

.cta-final-btn {
  @extend .btn, .btn-accent, .btn-xl, .btn-block;
  max-width: 400px;
  margin: 0 auto var(--space-6);
}

.cta-final-trust {
  @extend .text-sm;
  opacity: 0.8;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-4);
  flex-wrap: wrap;
}
```

---

### 3.11 Footer Minimal

```css
.footer-minimal {
  padding: var(--space-10) 0;
  border-top: 1px solid var(--color-border);
  background: var(--color-bg);
}

.footer-links { display: flex; justify-content: center; gap: var(--space-6); margin-bottom: var(--space-4); flex-wrap: wrap; }
.footer-links a { @extend .text-sm, .text-tertiary; transition: color var(--transition-fast); }
.footer-links a:hover { color: var(--color-primary); }

.footer-copyright { @extend .text-sm, .text-tertiary; text-align: center; margin-bottom: var(--space-2); }
.footer-disclaimer { @extend .text-xs, .text-tertiary; text-align: center; max-width: 600px; margin: 0 auto; line-height: var(--leading-relaxed); }
.footer-disclaimer strong { color: var(--color-text-secondary); }
```

---

## 📱 4. RESPONSIVIDADE E MOBILE FIRST

### 4.1 Breakpoints Strategy

```css
/* Mobile First — base styles já são mobile */

/* Tablet: ≥ 640px */
@media (min-width: 640px) {
  :root {
    --text-4xl: 3rem;
    --text-5xl: 3.5rem;
    --text-6xl: 4rem;
  }
  .hero-proof { gap: var(--space-10); }
  .section-header { text-align: left; margin-left: 0; }
  .section-divider { margin-left: 0; }
}

/* Desktop: ≥ 1024px */
@media (min-width: 1024px) {
  :root {
    --text-5xl: 4rem;
    --text-6xl: 4.5rem;
    --text-7xl: 5.5rem;
  }
  .container-padding: var(--space-12);
  .hero { padding: var(--space-24) 0 var(--space-16); }
  .section { padding: var(--space-20) 0; }
}

/* Wide: ≥ 1280px */
@media (min-width: 1280px) {
  :root { --text-7xl: 6rem; }
}
```

### 4.2 Touch Targets (Acessibilidade)

```css
/* Mínimo 44x44px para touch */
.touch-target {
  min-height: 44px;
  min-width: 44px;
}

/* Botões em mobile */
@media (max-width: 768px) {
  .btn { min-height: 52px; }
  .form-input { min-height: 52px; font-size: 16px; } /* Evita zoom no iOS */
}

/* Espaçamento extra entre elementos clicáveis mobile */
@media (max-width: 768px) {
  .card-hover:hover { transform: none; } /* Remove hover em touch */
  .btn:hover { transform: none; }
}
```

---

## ♿ 5. ACESSIBILIDADE (WCAG 2.1 AA)

```css
/* Skip link */
.skip-link {
  position: absolute;
  top: -100%;
  left: var(--space-4);
  padding: var(--space-2) var(--space-4);
  background: var(--color-primary);
  color: var(--color-text-inverse);
  border-radius: var(--radius-md);
  z-index: var(--z-max);
  transition: top var(--transition-fast);
}
.skip-link:focus { top: var(--space-4); }

/* Focus visible global */
*:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring);
}

/* Contraste mínimo garantido pelos tokens */
/* AA: 4.5:1 texto normal, 3:1 large text */
/* AAA: 7:1 normal, 4.5:1 large */

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* High contrast mode */
@media (prefers-contrast: high) {
  :root {
    --color-border: var(--color-text-primary);
    --color-primary: var(--color-blue-700);
    --color-accent: var(--color-amber-700);
  }
  .btn-primary, .btn-accent { border-width: 3px; }
}

/* Screen reader only */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

---

## ⚡ 6. PERFORMANCE E CORE WEB VITALS

### 6.1 Critical CSS (Inline no `<head>`)

```html
<!-- Inline critical CSS para LCP < 2.5s -->
<style>
  /* Apenas: variables, reset, hero, btn-primary, container, typography base */
</style>
```

### 6.2 Font Loading Strategy

```html
<!-- Preconnect -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<!-- Preload font principal (WOFF2 variable) -->
<link rel="preload" as="font" type="font/woff2" crossorigin
  href="/fonts/inter-variable.woff2">

<!-- Font face com font-display: swap -->
<style>
@font-face {
  font-family: 'Inter Variable';
  src: url('/fonts/inter-variable.woff2') format('woff2 supports variations'),
       url('/fonts/inter-variable.woff2') format('woff2-variations');
  font-weight: 100 900;
  font-display: swap;
  font-stretch: 75% 125%;
}
</style>
```

### 6.3 Image Optimization

```html
<!-- Hero image / diagrams -->
<picture>
  <source type="image/avif" srcset="/assets/diagram.avif">
  <source type="image/webp" srcset="/assets/diagram.webp">
  <img src="/assets/diagram.png"
       alt="Diagrama do Método CAD"
       width="800" height="600"
       loading="lazy"
       decoding="async"
       class="mechanism-diagram-img">
</picture>

<!-- Avatars / testimonials -->
<img src="/assets/avatar-joao.webp"
     alt="João Silva"
     width="48" height="48"
     loading="lazy"