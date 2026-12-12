window.__ModuleLoader__.load({
  id: 'dsh-brand-custom',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    /**
     * Occupies the shell's `sidebar.brand.name` slot and renders the
     * wordmark only. The host wraps this in its `.brandName` span, so
     * typography and theme ink are inherited from the surrounding row.
     */
    function CustomBrandName() {
      return h('span', {
        style: {
          fontWeight: 600,
          letterSpacing: '0.01em',
          whiteSpace: 'nowrap',
        },
      }, 'deepseek');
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
      },
    };
  },
});
