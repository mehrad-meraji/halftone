import { LitElement, css, html } from 'lit';

/**
 * Hover and focus hint for the element it wraps. The bubble is an inverse surface (dark on
 * light themes) rendered in the top layer, so it is never clipped.
 *
 * The wrapped element receives `aria-description` with the `text`, and the bubble has
 * `role="tooltip"`. Use it for supplementary hints, not for essential information.
 *
 * @tag ht-tooltip
 * @summary Tooltip.
 *
 * @slot - The element that triggers the tooltip.
 * @slot content - Rich content, instead of `text`.
 *
 * @csspart bubble - The tooltip bubble.
 *
 * @cssprop [--ht-tooltip-max-width=20rem] - Maximum bubble width.
 */
export class HtTooltip extends LitElement {
  static properties = {
    /** Plain-text content. */
    text: {},
    /** Preferred side. Flips if there is no room. */
    placement: { reflect: true },
    /** Milliseconds before showing on hover. Focus shows immediately. */
    delay: { type: Number },
    disabled: { type: Boolean, reflect: true },
    /** Draws a small pointer from the bubble to the wrapped element. */
    arrow: { type: Boolean, reflect: true },
    /** Space between the wrapped element and the bubble, in pixels. */
    offset: { type: Number },
  };

  declare text: string;
  declare placement: 'top' | 'bottom' | 'left' | 'right';
  declare delay: number;
  declare disabled: boolean;
  declare arrow: boolean;
  declare offset: number;

  #timer = 0;

  constructor() {
    super();
    this.text = '';
    this.placement = 'top';
    this.delay = 300;
    this.disabled = false;
    this.arrow = false;
    this.offset = 8;
    this.addEventListener('pointerenter', () => this.#schedule());
    this.addEventListener('pointerleave', () => this.hide());
    this.addEventListener('pointerdown', () => this.hide());
    this.addEventListener('focusin', (e) => {
      if ((e.target as Element).matches(':focus-visible')) this.show();
    });
    this.addEventListener('focusout', () => this.hide());
    this.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.hide();
    });
  }

  static styles = css`
    :host { display: inline-block; }
    .bubble {
      position: fixed;
      inset: auto;
      margin: 0;
      box-sizing: border-box;
      max-width: var(--ht-tooltip-max-width, 20rem);
      padding: 4px 8px;
      font: 400 0.75rem/1rem var(--ht-font-ui);
      color: var(--ht-inverse-ink);
      /* The dark button face: a lift toward white at the top (lighter at the top in both themes), a short soft shadow. */
      background: linear-gradient(color-mix(in oklab, var(--ht-inverse), white 8%), var(--ht-inverse));
      border: 0;
      border-radius: var(--ht-radius-md);
      box-shadow: 0 8px 16px -6px color-mix(in oklab, black 45%, transparent);
      overflow: visible;
      pointer-events: none;
      opacity: 0;
      transform: translateY(2px) scale(0.94);
      transition:
        opacity 80ms ease-in,
        transform 80ms ease-in,
        overlay 80ms allow-discrete,
        display 80ms allow-discrete;
    }
    .bubble:popover-open {
      opacity: 1;
      transform: none;
      transition-duration: 160ms;
      transition-timing-function: var(--ht-ease-spring);
    }
    @starting-style {
      .bubble:popover-open { opacity: 0; transform: translateY(2px) scale(0.94); }
    }
    /* The pointer is a turned square in the bubble's own colour. It sits on the edge facing the trigger. */
    :host([arrow]) .bubble::before {
      content: '';
      position: absolute;
      width: 8px;
      height: 8px;
      background: inherit;
      border-radius: 1px;
      pointer-events: none;
    }
    :host([arrow]) .bubble[data-side='top']::before { bottom: -4px; left: var(--_ax, 50%); transform: translateX(-50%) rotate(45deg); }
    :host([arrow]) .bubble[data-side='bottom']::before { top: -4px; left: var(--_ax, 50%); transform: translateX(-50%) rotate(45deg); }
    :host([arrow]) .bubble[data-side='left']::before { right: -4px; top: var(--_ay, 50%); transform: translateY(-50%) rotate(45deg); }
    :host([arrow]) .bubble[data-side='right']::before { left: -4px; top: var(--_ay, 50%); transform: translateY(-50%) rotate(45deg); }
    @media (prefers-reduced-motion: reduce) {
      .bubble { transition: none; }
    }
  `;

  get #bubble() {
    return this.renderRoot.querySelector<HTMLElement>('.bubble');
  }

  #schedule() {
    clearTimeout(this.#timer);
    this.#timer = window.setTimeout(() => this.show(), this.delay);
  }

  /** Shows the tooltip now. */
  show() {
    clearTimeout(this.#timer);
    const bubble = this.#bubble;
    if (!bubble || this.disabled) return;
    const hasContent = this.text || this.querySelector('[slot="content"]');
    if (!hasContent || bubble.matches(':popover-open')) return;
    bubble.showPopover();
    this.#place(bubble);
  }

  /** Hides the tooltip. */
  hide() {
    clearTimeout(this.#timer);
    const bubble = this.#bubble;
    if (!bubble) return;
    if (bubble.matches(':popover-open')) bubble.hidePopover();
  }

  #place(bubble: HTMLElement) {
    const gap = this.offset;
    const t = this.getBoundingClientRect();
    const b = bubble.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = document.documentElement.clientHeight;
    const pos = {
      top: { x: t.left + (t.width - b.width) / 2, y: t.top - b.height - gap },
      bottom: { x: t.left + (t.width - b.width) / 2, y: t.bottom + gap },
      left: { x: t.left - b.width - gap, y: t.top + (t.height - b.height) / 2 },
      right: { x: t.right + gap, y: t.top + (t.height - b.height) / 2 },
    };
    const flip = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' } as const;
    // Only the main axis decides a flip; the cross axis is clamped below.
    const fits = (side: keyof typeof pos) =>
      side === 'top' || side === 'bottom'
        ? pos[side].y >= 4 && pos[side].y + b.height <= vh - 4
        : pos[side].x >= 4 && pos[side].x + b.width <= vw - 4;
    let side = this.placement;
    if (!fits(side) && fits(flip[side])) side = flip[side];
    const p = pos[side];
    const left = Math.min(Math.max(4, p.x), vw - b.width - 4);
    const top = Math.min(Math.max(4, p.y), vh - b.height - 4);
    bubble.style.left = `${left}px`;
    bubble.style.top = `${top}px`;
    // Point the pointer at the trigger's centre, clear of the rounded corners.
    const clamp = (v: number, size: number) => Math.min(Math.max(v, 8), Math.max(8, size - 8));
    bubble.dataset.side = side;
    bubble.style.setProperty('--_ax', `${clamp(t.left + t.width / 2 - left, b.width)}px`);
    bubble.style.setProperty('--_ay', `${clamp(t.top + t.height / 2 - top, b.height)}px`);
  }

  #syncAria = (e: Event) => {
    const el = (e.target as HTMLSlotElement).assignedElements()[0];
    if (el && this.text) el.setAttribute('aria-description', this.text);
  };

  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this.#timer);
  }

  render() {
    return html`<slot @slotchange=${this.#syncAria}></slot>
      <div part="bubble" class="bubble" role="tooltip" popover="manual"><slot name="content">${this.text}</slot></div>`;
  }
}

if (!customElements.get('ht-tooltip')) customElements.define('ht-tooltip', HtTooltip);

declare global {
  interface HTMLElementTagNameMap {
    'ht-tooltip': HtTooltip;
  }
}
