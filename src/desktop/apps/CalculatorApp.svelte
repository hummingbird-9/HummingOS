<script lang="ts">
  let expression = $state('');
  const display = $derived(expression || '0');

  function evaluateMath(source: string): string {
    if (!/^[\d\s()+\-*/%.]+$/.test(source)) throw new Error('Invalid input');
    const tokens = source.match(/(?:\d+\.?\d*|\.\d+)|[()+\-*/%]/g);
    if (!tokens || tokens.join('') !== source.replace(/\s+/g, '')) throw new Error('Invalid input');
    const values: number[] = [];
    const ops: string[] = [];
    const priority: Record<string, number> = { '+': 1, '-': 1, '*': 2, '/': 2, '%': 2, neg: 3 };
    let prev = 'start';
    const apply = () => {
      const op = ops.pop() as string;
      if (op === 'neg') { values.push(-(values.pop() as number)); return; }
      const b = values.pop() as number, a = values.pop() as number;
      if (a === undefined || b === undefined) throw new Error('Incomplete expression');
      values.push(op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : op === '/' ? a / b : a % b);
    };
    for (const token of tokens) {
      if (/^\d/.test(token) || /^\.\d/.test(token)) { values.push(Number(token)); prev = 'value'; }
      else if (token === '(') { ops.push(token); prev = 'open'; }
      else if (token === ')') {
        while (ops.length && ops.at(-1) !== '(') apply();
        if (ops.pop() !== '(') throw new Error('Mismatched parentheses');
        prev = 'value';
      } else {
        let op = token;
        if (op === '-' && ['start', 'operator', 'open'].includes(prev)) op = 'neg';
        if (op !== 'neg') {
          while (ops.length && ops.at(-1) !== '(' && (priority[ops.at(-1) as string] || 0) >= (priority[op] || 0)) apply();
        }
        ops.push(op);
        prev = 'operator';
      }
    }
    while (ops.length) {
      if (ops.at(-1) === '(') throw new Error('Mismatched parentheses');
      apply();
    }
    if (values.length !== 1 || !Number.isFinite(values[0])) throw new Error('Cannot calculate');
    return Number(values[0].toPrecision(11)).toString();
  }

  function press(key: string): void {
    if (key === 'C') expression = '';
    else if (key === '⌫') expression = expression.slice(0, -1);
    else if (key === '=') {
      try { expression = evaluateMath(expression); }
      catch { displayedError(); }
    } else if (key === '±') expression = expression.startsWith('-') ? expression.slice(1) : '-' + expression;
    else expression += (({ '÷': '/', '×': '*', '−': '-' } as Record<string, string>)[key] || key);
  }

  let errorText = $state('');
  function displayedError(): void {
    errorText = 'Error';
    expression = '';
    setTimeout(() => { errorText = ''; }, 1200);
  }

  const keys: Array<[string, string?]> = [
    ['C'], ['⌫'], ['%'], ['÷', 'operator'],
    ['7'], ['8'], ['9'], ['×', 'operator'],
    ['4'], ['5'], ['6'], ['−', 'operator'],
    ['1'], ['2'], ['3'], ['+', 'operator'],
    ['±'], ['0'], ['.'], ['=', 'operator']
  ];
</script>

<div class="calculator-app">
  <input class="calculator-display" id="calc-display" value={errorText || display} readonly />
  <div class="calculator-keys">
    {#each keys as item (item[0])}
      <button type="button" class={item[1]} data-calc={item[0]} onclick={() => press(item[0])}>{item[0]}</button>
    {/each}
  </div>
</div>
