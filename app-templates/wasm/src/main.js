const output = document.getElementById('sum');
const button = document.getElementById('add');
let math = null;

async function loadWasm() {
  const sdk = window.hummingos?.wasm;
  if (sdk && typeof sdk.instantiate === 'function') {
    const instance = await sdk.instantiate('wasm/math.wasm', {});
    return instance.exports ?? instance;
  }
  const response = await fetch('./wasm/math.wasm');
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const bytes = await response.arrayBuffer();
  const { instance } = await WebAssembly.instantiate(bytes, {});
  return instance.exports;
}

async function boot() {
  try {
    math = await loadWasm();
    output.textContent = `add(2, 3) = ${math.add(2, 3)}`;
  } catch (error) {
    output.textContent = `WebAssembly module could not be loaded: ${error.message}`;
  }
}

button.addEventListener('click', () => {
  if (!math) {
    output.textContent = 'The WebAssembly module is not ready.';
    return;
  }
  output.textContent = `add(20, 22) = ${math.add(20, 22)}`;
});

void boot();
