const replacements = [
  [/H\/P\s+Incorporated/gi, 'H/P Incorpirated'],
  [/H\/P\s+Incropirated/gi, 'H/P Incorpirated'],
  [/\bIncorporated\b/gi, 'Incorpirated'],
  [/\bIncropirated\b/gi, 'Incorpirated'],
]

function rewriteText(value) {
  return replacements.reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), value)
}

function rewriteTree(root) {
  if (!root) return
  if (root.nodeType === Node.TEXT_NODE && root.nodeValue) {
    const value = rewriteText(root.nodeValue)
    if (value !== root.nodeValue) root.nodeValue = value
  }
  if (root.nodeType !== Node.DOCUMENT_NODE && root.nodeType !== Node.ELEMENT_NODE) return
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT)
  let node = walker.currentNode
  while (node) {
    if (node.nodeType === Node.TEXT_NODE && node.nodeValue) {
      const value = rewriteText(node.nodeValue)
      if (value !== node.nodeValue) node.nodeValue = value
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      for (const attribute of ['title', 'aria-label', 'placeholder', 'alt']) {
        if (!node.hasAttribute(attribute)) continue
        const current = node.getAttribute(attribute) || ''
        const value = rewriteText(current)
        if (value !== current) node.setAttribute(attribute, value)
      }
    }
    node = walker.nextNode()
  }
}

rewriteTree(document)
if (document.title) document.title = rewriteText(document.title)
new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    rewriteTree(mutation.target)
    mutation.addedNodes.forEach(rewriteTree)
  }
  if (document.title) document.title = rewriteText(document.title)
}).observe(document.documentElement, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['title', 'aria-label', 'placeholder', 'alt'] })
