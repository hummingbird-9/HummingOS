class MyCounter extends HTMLElement {
  private count = 0;
  private label!: HTMLButtonElement;

  connectedCallback(): void {
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `
      <style>
        .box { padding: 20px 24px; border: 1px solid var(--border, #d8e1e9); border-radius: 12px; background: var(--surface, #fff); color: var(--text, #1d2731); box-shadow: 0 8px 30px var(--shadow, #1d273122); font: 15px system-ui, sans-serif; text-align: center; }
        button { padding: 10px 16px; border: 0; border-radius: 8px; background: var(--accent, #6f5bd4); color: #fff; font: 15px system-ui, sans-serif; cursor: pointer; }
        button:hover { filter: brightness(.92); }
      </style>
      <div class="box"><button type="button"></button></div>
    `;
    this.label = root.querySelector('button') as HTMLButtonElement;
    this.render();
    this.label.addEventListener('click', () => {
      this.count += 1;
      this.render();
    });
  }

  private render(): void {
    this.label.textContent = `Count is ${this.count}`;
  }
}

if (!customElements.get('my-counter')) customElements.define('my-counter', MyCounter);

export {};
