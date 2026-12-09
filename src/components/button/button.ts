import { LitElement, css, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

/**
 * Button with a soft gradient face, a bright top edge, a thin outer edge and a long shadow,
 * after the Mullion kit's buttons. Hover lightens the face, press sinks it. Renders a link
 * when `href` is set.
 *
 * @tag ht-button
 * @summary Action control. Submits or resets its form like a native button, or navigates when `href` is set.
 *
 * @slot - Button label.
 * @slot prefix - Icon or element before the label.
 * @slot suffix - Icon or element after the label.
 *
 * @csspart base - The inner native `<button>` or `<a>`.
 * @csspart label - The wrapper around the label and affixes. It moves 1px down when the button is pressed.
 *
 * @cssprop [--ht-flush-radius=0] - Border radius used when `flush` is set. `ht-dialog` sets this for its footer.
 */
export class HtButton extends LitElement {
  /** @internal */
  static formAssociated = true;

  static properties = {
    /** `primary` accent face, `default` neutral face, `danger` red face, `quiet` flat with a hover tint. */
    variant: { reflect: true },
    /** Height: xs 24px, sm 28px, md 32px, lg 36px. */
    size: { reflect: true },
    /** Disables interaction and form submission. */
    disabled: { type: Boolean, reflect: true },
    /** Native button behaviour inside a form. Ignored when `href` is set. */
    type: { reflect: true },
    /** Renders an `<a>` and navigates instead of acting as a button. */
    href: {},
    /** Link target. `_blank` also sets `rel="noopener noreferrer"`. */
    target: {},
    /** Fills the width of its container. */
    block: { type: Boolean, reflect: true },
    /** Fills its container's height with a flat face. Set automatically by `ht-dialog` footers. */
    flush: { type: Boolean, reflect: true },
  };

  declare variant: 'primary' | 'default' | 'danger' | 'quiet';
  declare size: 'xs' | 'sm' | 'md' | 'lg';
  declare disabled: boolean;
  declare type: 'button' | 'submit' | 'reset';
  declare href: string;
  declare target: string;
  declare block: boolean;
  declare flush: boolean;

  #internals = this.attachInternals();

  constructor() {
    super();
    this.variant = 'primary';
    this.size = 'md';
    this.disabled = false;
    this.type = 'button';
    this.href = '';
    this.target = '';
    this.block = false;
    this.flush = false;
    // On the host, so a programmatic `el.click()` also submits or resets the form.
    this.addEventListener('click', this.#onClick);
  }

  static styles = css`
    :host {
      display: inline-block;
      --_h: 2rem;
      --_px: 0.75rem;
      --_fs: 0.875rem;
      --_icon: 16px;
      /* Face layers, set per variant. The ring is empty until focus. */
      --_top: var(--ht-surface-raised);
      --_bottom: color-mix(in oklab, var(--ht-surface-raised), var(--ht-text) 6%);
      --_hi: color-mix(in oklab, white 10%, transparent);
      --_edge: color-mix(in oklab, var(--ht-text) 10%, transparent);
      --_drop: 0 8px 12px -10px color-mix(in oklab, black 30%, transparent);
      --_drop-press: 0 2px 4px -2px color-mix(in oklab, black 30%, transparent);
      --_ring: 0 0 0 0 transparent;
    }
    :host([size='xs']) { --_h: 1.5rem; --_px: 0.5rem; --_fs: 0.75rem; --_icon: 14px; }
    :host([size='sm']) { --_h: 1.75rem; --_px: 0.5rem; --_fs: 0.75rem; --_icon: 14px; }
    :host([size='lg']) { --_h: 2.25rem; --_px: 1rem; }
    /* Icons are 4px larger than the text, so they do not read as smaller than the letters. */
    ::slotted(ht-icon:not([size])), ::slotted(svg) { flex: none; width: var(--_icon); height: var(--_icon); }
    :host([disabled]) { opacity: 0.4; }
    :host([block]) { display: block; }
    :host([block]) .btn { display: flex; width: 100%; }

    /* Accent and danger faces: the fill is the same mid-tone in both themes, so it is lifted toward white and sunk toward black. */
    :host([variant='primary']),
    :host([variant='danger']) {
      --_top: color-mix(in oklab, var(--_fill), white var(--_lift));
      --_bottom: color-mix(in oklab, var(--_fill), black var(--_sink));
      --_hi: color-mix(in oklab, white 22%, transparent);
      --_edge: color-mix(in oklab, var(--_fill), black 45%);
      --_drop: 0 12px 20px -12px color-mix(in oklab, black 45%, transparent);
    }
    /* The lift, sink and hover amounts are the most the label keeps 4.5:1 against (see scripts/contrast.mjs). The danger fill has less room, so it moves less. */
    :host([variant='primary']) { --_fg: var(--ht-accent-ink); --_fill: var(--ht-accent); --_lift: 4%; --_sink: 8%; --_hover: 3%; }
    :host([variant='danger']) { --_fg: var(--ht-danger-ink); --_fill: var(--ht-danger); --_lift: 2%; --_sink: 6%; --_hover: 1.5%; }
    :host([variant='default']) { --_fg: var(--ht-text); --_fill: var(--ht-surface-raised); }

    .btn {
      all: unset;
      box-sizing: border-box;
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: var(--_h);
      min-height: var(--_h);
      padding-inline: var(--_px);
      font: 500 var(--_fs) / 1rem var(--ht-font-ui);
      white-space: nowrap;
      cursor: pointer;
      user-select: none;
      color: var(--_fg);
      border-radius: var(--ht-radius-md);
      background: linear-gradient(var(--_top), var(--_bottom));
      box-shadow: inset 0 1px 0 0 var(--_hi), 0 0 0 1px var(--_edge), var(--_drop), var(--_ring);
      transition: background 120ms var(--ht-ease), box-shadow 120ms var(--ht-ease);
    }
    .label {
      position: relative;
      display: inherit;
      align-items: inherit;
      justify-content: inherit;
      gap: 0.5rem;
      transition: transform 120ms var(--ht-ease);
    }
    /* Hover lifts the face a little: toward white on the coloured faces, toward the text colour on the neutral one (darker in light mode, lighter in dark). */
    .btn:hover:not(:disabled) {
      background: linear-gradient(
        color-mix(in oklab, var(--_top), var(--_nudge, white) var(--_hover, 4%)),
        color-mix(in oklab, var(--_bottom), var(--_nudge, white) var(--_hover, 4%))
      );
    }
    :host([variant='default']) .btn { --_nudge: var(--ht-text); }
    /* Pressed: flat bottom colour, sunk in, label 1px down. */
    .btn:active:not(:disabled) {
      background: var(--_bottom);
      box-shadow:
        inset 0 2px 4px 0 color-mix(in oklab, black 35%, transparent),
        0 0 0 1px var(--_edge),
        var(--_drop-press),
        var(--_ring);
    }
    .btn:active:not(:disabled) .label { transform: translateY(1px); }
    .btn:disabled { cursor: not-allowed; }
    /* Focus: a 2px gap in the surface colour, then a 2px ring. */
    .btn:focus-visible { --_ring: 0 0 0 2px var(--ht-surface), 0 0 0 4px var(--ht-focus); }

    /* quiet: flat, tint on hover, no face */
    :host([variant='quiet']) .btn {
      --_fg: var(--ht-text-muted);
      font-weight: 400;
      background: none;
      box-shadow: var(--_ring);
    }
    :host([variant='quiet']) .btn:hover:not(:disabled) { background: color-mix(in oklch, var(--ht-text) 6%, transparent); color: var(--ht-text); }
    :host([variant='quiet']) .btn:active:not(:disabled) { background: color-mix(in oklch, var(--ht-text) 10%, transparent); box-shadow: var(--_ring); }
    :host([variant='quiet']) .btn:active:not(:disabled) .label { transform: none; }

    /* flush: dialog footers. Flat fill, radius from the footer. */
    :host([flush]) { display: flex; min-width: 0; }
    :host([flush]) .btn {
      flex: 1;
      min-width: 0;
      height: auto;
      min-height: 50px;
      padding: 0.5rem var(--ht-flush-padding, 3rem);
      /* Long labels wrap inside the key instead of pushing it past its container. */
      white-space: normal;
      text-align: center;
      overflow-wrap: break-word;
      font-weight: 700;
      border-radius: var(--ht-flush-radius, 0);
      background: var(--_fill);
      box-shadow: none;
    }
    :host([flush]) .btn:hover:not(:disabled) { background: color-mix(in oklab, var(--_fill), black 4%); }
    :host([flush]) .btn:active:not(:disabled) { background: color-mix(in oklab, var(--_fill), black 8%); box-shadow: none; }
    :host([flush]) .btn:active:not(:disabled) .label { transform: none; }
    :host([flush]) .btn:focus-visible { box-shadow: inset 0 0 0 2px var(--ht-focus); }
    /* Secondary footer keys: a plain face outlined on the top and sides, open at the bottom edge. */
    :host([flush][variant='quiet']) .btn,
    :host([flush][variant='default']) .btn {
      --_fill: var(--ht-surface);
      border: 1px solid var(--ht-border-strong);
      border-bottom-width: 0;
    }
    :host([flush][variant='quiet']) { --_fg: var(--ht-text); }
    /* A key on the dialog's left or right edge drops the outline on that side. */
    :host([flush][data-edge-left]) .btn { border-left-width: 0; }
    :host([flush][data-edge-right]) .btn { border-right-width: 0; }
  `;

  #onClick = () => {
    if (this.disabled || this.href) return;
    const form = this.#internals.form;
    if (!form) return;
    if (this.type === 'submit') form.requestSubmit();
    else if (this.type === 'reset') form.reset();
  };

  render() {
    const content = html`<span part="label" class="label"
      ><slot name="prefix"></slot><slot></slot><slot name="suffix"></slot
    ></span>`;
    if (this.href && !this.disabled) {
      const rel = this.target === '_blank' ? 'noopener noreferrer' : undefined;
      return html`<a
        part="base"
        class="btn"
        href=${this.href}
        target=${ifDefined(this.target || undefined)}
        rel=${ifDefined(rel)}
        >${content}</a
      >`;
    }
    return html`<button part="base" class="btn" type="button" ?disabled=${this.disabled}>${content}</button>`;
  }
}

if (!customElements.get('ht-button')) customElements.define('ht-button', HtButton);

declare global {
  interface HTMLElementTagNameMap {
    'ht-button': HtButton;
  }
}
