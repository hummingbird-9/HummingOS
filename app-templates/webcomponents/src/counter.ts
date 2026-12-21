class MyCounter extends HTMLElement {
  private count = 0;
  private label!: HTMLButtonElement;

  connectedCallback(): void {
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `
      <style>
        button { padding: 10px 16px; border: 0; border-radius: 8px; background: #2f7fb8; color: #fff; font: 15px system-ui, sans-serif; cursor: pointer; }
        button:hover { background: #256a9b; }
      </style>
      <button type="button"></button>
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
