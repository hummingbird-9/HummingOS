# WasmGC Starter

This project runs on WebAssembly GC (WasmGC). The browser must support WasmGC.

Building needs a Kotlin/Wasm toolchain:

- Install a Kotlin compiler with Wasm support (`kotlinc -wasm`) or use a Gradle Kotlin/Wasm project.
- `hmngc build` calls `kotlinc -wasm` when it finds `wasm/*.kt` files and copies the generated
  `.mjs` and `.wasm` files into the package. The manifest marks the module as `wasm-gc` and sets
  `capabilities.wasm.gc = true`.
- If you use Gradle or another command, set `adapters.kotlin.command` and
  `adapters.kotlin.outputs` in `hmng.config.json`, for example:

```json
"adapters": {
  "kotlin": {
    "command": "./gradlew wasmJsBrowserDistribution",
    "outputs": ["wasm/app.mjs", "wasm/app.wasm"]
  }
}
```

If no Kotlin/Wasm toolchain is installed, `hmngc build` stops with an error that names the
missing tool. The package is never marked as built when the WasmGC module is missing.
