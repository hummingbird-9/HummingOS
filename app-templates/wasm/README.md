# WebAssembly Starter

`wasm/math.wasm` is a small prebuilt WebAssembly module that exports `add(a, b)` and `multiply(a, b)`.
It is copied into the `.hmng` package by `hmngc build`. The browser code calls it with
`WebAssembly.instantiate` or through the HummingOS WebAssembly helper when it is available.

`native/math.c` is the C source of the module. To rebuild the module with clang:

```
clang --target=wasm32 -O3 -nostdlib -Wl,--no-entry -Wl,--export-all -Wl,--allow-undefined -o wasm/math.wasm native/math.c
```

When clang is installed you can also let `hmngc` run the compiler adapter for you by moving the
source back to `wasm/` or by adding this to `hmng.config.json`:

```json
"adapters": {
  "wasm": {},
  "c": { "sources": ["native/math.c"], "out": "wasm/math.wasm" }
}
```
