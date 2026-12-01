const replacements = [
  [/H\/P\s+Incorporated/gi, 'H/P Incropirated'],
  [/H\/P\s+Incorp(ir)?ated/gi, 'H/P Incropirated'],
  [/\bIncorporated\b/g, 'Incropirated'],
]

function rewriteText(value) {
  let next = value
  for (const [pattern, replacement] of replacements) next = next.replace(pattern, replacement)
  return next
}

function rewriteNode(node) {
  if (node.nodeType === Node.TEXT_NODE && node.nodeValue) {
    const next = rewriteText(node.nodeValue)
    if (next !== node.nodeValue) node.nodeValue = next
  }
}

function rewriteTree(root) {
  if (!root) return
  rewriteNode(root)
  if (root.nodeType === Node.DOCUMENT_NODE || root.nodeType === Node.ELEMENT_NODE) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT)
    let node = walker.currentNode
    while (node) {
      if (node.nodeType === Node.ELEMENT_NODE) {
        for (const attribute of ['title', 'aria-label', 'placeholder', 'alt']) {
          if (node.hasAttribute?.(attribute)) {
            const current = node.getAttribute(attribute) || ''
            const next = rewriteText(current)
            if (next !== current) node.setAttribute(attribute, next)
          }
        }
      } else rewriteNode(node)
      node = walker.nextNode()
    }
  }
}

rewriteTree(document)
if (document.title) document.title = rewriteText(document.title)

const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    if (mutation.target) rewriteTree(mutation.target)
    mutation.addedNodes.forEach(rewriteTree)
  })
  if (document.title) document.title = rewriteText(document.title)
})
observer.observe(document.documentElement, { childList: true, characterData: true, subtree: true, attributes: true })
