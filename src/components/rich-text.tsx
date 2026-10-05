import React from 'react'

type Node = { type?: string; text?: string; format?: number; tag?: string; url?: string; fields?: { url?: string }; children?: Node[]; listType?: string }

const safeUrl = (url: string | undefined) => url && (/^(https?:\/\/|mailto:|tel:|\/|#)/i.test(url)) ? url : null

function nodes(items: Node[] | undefined): React.ReactNode {
  return items?.map((node, index) => {
    if (node.type === 'text') {
      let value: React.ReactNode = node.text || ''
      if (node.format && node.format & 1) value = <strong>{value}</strong>
      if (node.format && node.format & 2) value = <em>{value}</em>
      return <React.Fragment key={index}>{value}</React.Fragment>
    }
    const children = nodes(node.children)
    switch (node.type) {
      case 'heading': return React.createElement(node.tag && /^h[2-6]$/.test(node.tag) ? node.tag : 'h2', { key: index }, children)
      case 'paragraph': return <p key={index}>{children}</p>
      case 'quote': return <blockquote key={index}>{children}</blockquote>
      case 'list': return node.listType === 'number' ? <ol key={index}>{children}</ol> : <ul key={index}>{children}</ul>
      case 'listitem': return <li key={index}>{children}</li>
      case 'link':
      case 'autolink': {
        const href = safeUrl(node.fields?.url || node.url)
        return href ? <a key={index} href={href} rel={/^https?:\/\//i.test(href) ? 'noopener noreferrer' : undefined}>{children}</a> : <React.Fragment key={index}>{children}</React.Fragment>
      }
      case 'linebreak': return <br key={index} />
      default: return <React.Fragment key={index}>{children}</React.Fragment>
    }
  })
}

export function RichText({ value }: { value?: { root?: { children?: unknown[] } } }) {
  return <div className="article-prose">{nodes(value?.root?.children as Node[] | undefined)}</div>
}
