import type { Document } from './legal-content'

type LexicalNode = { type: string; version: number; [key: string]: unknown }
const text = (value: string): LexicalNode => ({ detail: 0, format: 0, mode: 'normal', style: '', text: value, type: 'text', version: 1 })
const element = (type: string, children: LexicalNode[], extra: Record<string, unknown> = {}) => ({ children, direction: 'ltr' as const, format: '' as const, indent: 0, type, version: 1, ...extra })

// Pre-fill the Payload editor with the current built-in draft. Editors can
// revise both languages without copying text out of the source code.
export function legalDocumentToLexical(document: Document) {
  return { root: element('root', document.blocks.flatMap((block) => [
    element('heading', [text(block.heading)], { tag: 'h2' }),
    ...(block.paragraphs || []).map((paragraph) => element('paragraph', [text(paragraph)], { textFormat: 0, textStyle: '' })),
    ...(block.items?.length ? [element('list', block.items.map((item) => element('listitem', [text(item)], { value: 1 })), { listType: 'bullet', start: 1, tag: 'ul' })] : []),
  ])) }
}
