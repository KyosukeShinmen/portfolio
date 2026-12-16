// Obsidian は画像リンクのスペースなどを %20 にエンコードして書き出す
// (例: ![](../assets/Pasted%20image%2020261216.png))。
// gatsby-remark-images はエンコードされたパスのままだとファイルを見つけられないため、
// その前に相対パスの画像URLをデコードしておく。
const visit = (node, fn) => {
  fn(node)
  if (node.children) node.children.forEach((child) => visit(child, fn))
}

module.exports = ({ markdownAST }) => {
  visit(markdownAST, (node) => {
    if ((node.type === 'image' || node.type === 'link') && node.url && !/^[a-z]+:|^\/|^#/i.test(node.url)) {
      try {
        node.url = decodeURI(node.url)
      } catch {
        // 不正なエンコードはそのままにする
      }
    }
  })
  return markdownAST
}
