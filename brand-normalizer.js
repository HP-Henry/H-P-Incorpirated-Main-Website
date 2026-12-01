const replacements = [
  [/H\/P Incorporated/g, 'H/P Incorpirated'],
  [/H\/P INCORPORATED/g, 'H/P INCORPIRATED'],
  [/H\/P incorporated/g, 'H/P Incorpirated'],
  [/\bIncorporated\b/g, 'Incorpirated'],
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
  rewriteNode(root)
  if (root.nodeType === Node.DOCUMENT_NODE || root.nodeType === Node.ELEMENT_NODE) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT)
    let node = walker.currentNode
    while (node) {
      if (node.nodeType === Node.ELEMENT_NODE) {
        for (const attribute of ['title', 'aria-label', 'placeholder', 'alt']) {
          if (node.hasAttribute(attribute)) {
            const next = rewriteText(node.getAttribute(attribute) || '')
            if (next !== node.getAttribute(attribute)) node.setAttribute(attribute, next)
          }
        }
      } else rewriteNode(node)
      node = walker.nextNode()
    }
  }
}

rewriteTree(document)
document.title = rewriteText(document.title)

const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    if (mutation.target) rewriteTree(mutation.target)
    for (const node of mutation.addedNodes) rewriteTree(node)
  }
  document.title = rewriteText(document.title)
})

observer.observe(document.documentElement, {
  childList: true,
  characterData: true,
  subtree: true,
  attributes: true,
  attributeFilter: ['title', 'aria-label', 'placeholder', 'alt'],
})
