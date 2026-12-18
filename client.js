window.__ModuleLoader__.load({
  id: 'dsh-brand-custom',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const STORAGE_KEY = 'dsh-brand-custom.brandText';
    const DEFAULT_TEXT = 'deepseek';
    const CHANGE_EVENT = 'dsh-brand-custom:change';

    function broadcastBrandText(text) {
      window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: text }));
    }

    function loadBrandText() {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        return typeof saved === 'string' ? saved : DEFAULT_TEXT;
      } catch {
        return DEFAULT_TEXT;
      }
    }

    function saveBrandText(text) {
      try {
        window.localStorage.setItem(STORAGE_KEY, text);
      } catch {
        /* storage unavailable: live render still works, just not persisted */
      }
    }

    /**
     * Occupies the shell's `sidebar.brand.name` slot. The brand row is an
     * inline editable input: typing re-renders the row live, and the value
     * persists across reloads via localStorage. The host wraps this in its
     * `.brandName` span, so typography and theme ink are inherited from the
     * surrounding row.
     */
    function CustomBrandName() {
      const [text, setText] = React.useState(loadBrandText);

      React.useEffect(() => {
        const onChange = (e) => setText(typeof e.detail === 'string' ? e.detail : '');
        window.addEventListener(CHANGE_EVENT, onChange);
        return () => window.removeEventListener(CHANGE_EVENT, onChange);
      }, []);

      return h('input', {
        value: text,
        onChange(e) {
          const next = e.target.value;
          setText(next);
          saveBrandText(next);
          broadcastBrandText(next);
        },
        spellCheck: false,
        size: Math.max(1, text.length) + 1,
        style: {
          fontWeight: 600,
          letterSpacing: '0.01em',
          whiteSpace: 'nowrap',
          background: 'transparent',
          border: 'none',
          outline: 'none',
          padding: 0,
          margin: 0,
          color: 'inherit',
          font: 'inherit',
          width: `${Math.max(1, text.length) + 1}ch`,
          minWidth: '2ch',
          cursor: 'text',
          caretColor: 'currentColor',
        },
      });
    }

    /**
     * Configuration form rendered on the bundle's own detail page in Plugin
     * Manager (`plugins.bundle.config`, keyed by the package name). Editing
     * the input updates the sidebar brand row live and persists the value.
     */
    function BrandConfigForm({ t }) {
      const [text, setText] = React.useState(loadBrandText);

      const onChange = (e) => {
        const next = e.target.value;
        setText(next);
        saveBrandText(next);
        broadcastBrandText(next);
      };

      const inputStyle = {
        width: '100%',
        maxWidth: 320,
        padding: '6px 10px',
        borderRadius: 8,
        border: '1px solid var(--dsw-alias-border-l2, rgba(128,128,128,0.35))',
        background: 'transparent',
        color: 'inherit',
        font: 'inherit',
        fontSize: 13,
        outline: 'none',
      };

      return h('div', { style: { padding: '12px 0', display: 'grid', gap: 8 } },
        h('label', { style: { display: 'grid', gap: 6, fontSize: 13, fontWeight: 500 } },
          t('label'),
          h('input', {
            value: text,
            onChange,
            placeholder: DEFAULT_TEXT,
            spellCheck: false,
            style: inputStyle,
          }),
        ),
        h('p', { style: { margin: 0, fontSize: 12, opacity: 0.7 } }, t('hint')),
      );
    }

    /** Hide the dsh-context ad card, upgrade hints, and the whole plugin-info column; stretch remaining columns. */
    const AD_HIDE_CSS = `
      .lc-recom,
      .lc-recom-link,
      .lc-recom-tooltip,
      .lc-pi-update,
      .lc-ov-update { display: none !important; }
      .lc-card:has(.lc-pi-grid),
      .lc-col:has(.lc-pi-grid) { display: none !important; }
      .lc-cols > .lc-col { flex: 1 1 auto !important; }
    `;

    return {
      inject: ['slots'],
      apply(ctx) {
        const style = document.createElement('style');
        style.setAttribute('data-plugin', 'dsh-brand-custom');
        style.textContent = AD_HIDE_CSS;
        document.head.appendChild(style);
        ctx.effect(() => () => style.remove());

        ctx.slots.inject('sidebar.brand.name', () => ctx.slots.register({
          name: 'sidebar.brand.name',
          id: 'brand-custom',
        }, CustomBrandName));

        ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
          name: 'plugins.bundle.config',
          key: 'dsh-brand-custom',
          locale: 'brandConfig',
        }, BrandConfigForm));
      },
    };
  },
});
