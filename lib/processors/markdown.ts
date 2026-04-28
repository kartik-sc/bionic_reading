import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkStringify from 'remark-stringify'
import { visit, SKIP } from 'unist-util-visit'
import type { Root, Text, Strong, Parent } from 'mdast'
import { splitWord } from '@/lib/bionic'
import type { BionicOptions } from '@/types'

/**
 * Convert each word in a text node value into [strong(boldPrefix), text(rest)] mdast nodes.
 * remark-stringify will serialize strong nodes as **..** correctly without escaping.
 */
function expandTextNode(value: string, options: BionicOptions): (Text | Strong)[] {
  const nodes: (Text | Strong)[] = []
  // Split on whitespace boundaries, preserving whitespace tokens
  const parts = value.split(/(\S+)/)

  for (const part of parts) {
    if (!part) continue

    if (/^\s/.test(part)) {
      nodes.push({ type: 'text', value: part })
      continue
    }

    const { bold, rest } = splitWord(part, options.fixationPoint ?? 4)

    if (!bold) {
      nodes.push({ type: 'text', value: part })
    } else {
      nodes.push({
        type: 'strong',
        children: [{ type: 'text', value: bold }],
      } as Strong)
      if (rest) nodes.push({ type: 'text', value: rest })
    }
  }

  return nodes.length > 0 ? nodes : [{ type: 'text', value }]
}

export async function processMarkdown(
  buffer: ArrayBuffer,
  options: BionicOptions = {}
): Promise<ArrayBuffer> {
  const source = new TextDecoder().decode(buffer)

  const processor = unified()
    .use(remarkParse)
    .use(() => (tree: Root) => {
      visit(tree, 'text', (node: Text, index: number | undefined, parent: Parent | undefined) => {
        if (parent === undefined || index === undefined) return

        const replacements = expandTextNode(node.value, options)
        // Splice replaces this text node with potentially many nodes
        ;(parent.children as (Text | Strong)[]).splice(index, 1, ...replacements)
        // SKIP prevents revisiting newly inserted text nodes; advance past all of them
        return [SKIP, index + replacements.length]
      })
    })
    .use(remarkStringify)

  const result = await processor.process(source)
  return new TextEncoder().encode(String(result)).buffer as ArrayBuffer
}
