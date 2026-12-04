/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    // 间距：全量覆盖，只保留这 9 档，数值定义在 src/style.css
    spacing: {
      px: '1px',
      0: '0px',
      1: 'var(--space-1)',
      2: 'var(--space-2)',
      3: 'var(--space-3)',
      4: 'var(--space-4)',
      6: 'var(--space-6)',
      8: 'var(--space-8)',
      12: 'var(--space-12)',
      16: 'var(--space-16)',
      24: 'var(--space-24)',
    },
    extend: {
      // 控件尺寸与骨架高度不参与间距刻度，单独定义
      width: {
        control: '36px',
        'control-lg': '40px',
      },
      height: {
        control: '36px',
        'control-lg': '40px',
        skeleton: '256px',
      },
      minWidth: {
        control: '36px',
      },
      // 圆角：3 档；full 仅用于既有的胶囊按钮，是唯一例外
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        full: '9999px',
      },
      // 字号：9 档，12px 为下限；hero 是首屏唯一的流体档
      fontSize: {
        hero: ['clamp(48px, 8vw, 96px)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        heading: ['36px', { lineHeight: '40px' }],
        display: ['28px', { lineHeight: '36px' }],
        title: ['20px', { lineHeight: '28px' }],
        subtitle: ['18px', { lineHeight: '26px' }],
        'body-lg': ['16px', { lineHeight: '26px' }],
        body: ['14px', { lineHeight: '22px' }],
        note: ['13px', { lineHeight: '20px' }],
        label: ['12px', { lineHeight: '18px' }],
      },
      // 颜色：中性为主，唯一强调色 accent；亮/暗两套值在 src/style.css
      colors: {
        page: 'rgb(var(--page) / <alpha-value>)',
        surface: {
          DEFAULT: 'rgb(var(--surface) / <alpha-value>)',
          soft: 'rgb(var(--surface-soft) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgb(var(--ink) / <alpha-value>)',
          muted: 'rgb(var(--ink-muted) / <alpha-value>)',
          subtle: 'rgb(var(--ink-subtle) / <alpha-value>)',
          faint: 'rgb(var(--ink-faint) / <alpha-value>)',
        },
        inverse: {
          DEFAULT: 'rgb(var(--inverse) / <alpha-value>)',
          surface: 'rgb(var(--inverse-surface) / <alpha-value>)',
        },
        line: {
          DEFAULT: 'rgb(var(--line) / <alpha-value>)',
          strong: 'rgb(var(--line-strong) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
          hover: 'rgb(var(--accent-hover) / <alpha-value>)',
          subtle: 'rgb(var(--accent-subtle) / <alpha-value>)',
        },
      },
      // 版面宽度：整站容器 / 长文正文
      maxWidth: {
        container: '1200px',
        content: '720px',
      },
      // 阴影：只给浮层用，卡片一律用边框
      boxShadow: {
        'float-sm': '0 1px 2px rgba(0, 0, 0, 0.06)',
        'float-md': '0 4px 12px rgba(0, 0, 0, 0.08)',
        'float-lg': '0 8px 24px rgba(0, 0, 0, 0.10)',
      },
    },
  },
  plugins: [],
}
