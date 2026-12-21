import { basicSetup } from 'codemirror';
import { EditorView } from '@codemirror/view';
import { Compartment, EditorState } from '@codemirror/state';
import { oneDark } from '@codemirror/theme-one-dark';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { json } from '@codemirror/lang-json';

function languageFor(name: string) {
  const lower = name.toLowerCase();
  if (lower.endsWith('.html') || lower.endsWith('.htm')) return html();
  if (lower.endsWith('.css')) return css();
  if (lower.endsWith('.json') || lower.endsWith('.config')) return json();
  if (lower.endsWith('.tsx') || lower.endsWith('.ts')) return javascript({ jsx: true, typescript: true });
  if (lower.endsWith('.jsx')) return javascript({ jsx: true });
  if (lower.endsWith('.js') || lower.endsWith('.mjs')) return javascript();
  return [];
}

export class CodeEditor {
  private view: EditorView;
  private languageSlot = new Compartment();
  private currentName = '';
  private suppressChange = false;

  constructor(parent: HTMLElement, private onChange: (value: string) => void) {
    this.view = new EditorView({
      parent,
      state: EditorState.create({
        doc: '',
        extensions: [
          basicSetup,
          oneDark,
          EditorView.lineWrapping,
          this.languageSlot.of([]),
          EditorView.updateListener.of(update => {
            if (update.docChanged && !this.suppressChange) this.onChange(update.state.doc.toString());
          })
        ]
      })
    });
  }

  setDocument(name: string, content: string) {
    this.suppressChange = true;
    this.currentName = name;
    const effects = this.languageSlot.reconfigure(languageFor(name));
    this.view.dispatch({
      changes: { from: 0, to: this.view.state.doc.length, insert: content },
      effects
    });
    this.suppressChange = false;
  }

  focus() {
    this.view.focus();
  }

  get name() {
    return this.currentName;
  }

  destroy() {
    this.view.destroy();
  }
}
