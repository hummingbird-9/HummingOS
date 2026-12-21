@file:OptIn(ExperimentalWasmJsInterop::class)

import kotlin.js.ExperimentalWasmJsInterop

class Greeting(val text: String)

fun main(): String {
  val greeting = Greeting("Hello from Kotlin WasmGC")
  return greeting.text
}
