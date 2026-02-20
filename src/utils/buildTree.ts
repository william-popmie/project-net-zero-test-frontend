import type { GraphData, GraphNode } from '../types/graph'

export interface TreeNode extends GraphNode {
  treeChildren: TreeNode[]
}

export function buildTree(data: GraphData): TreeNode {
  const nodeMap = new Map(
    data.nodes.map(n => [n.id, { ...n, treeChildren: [] as TreeNode[] }])
  )

  const root = [...nodeMap.values()].find(n => n.depended_by.length === 0)!

  function attach(node: TreeNode) {
    node.treeChildren = node.depends_on
      .map(id => nodeMap.get(id)!)
      .map(child => {
        attach(child)
        return child
      })
  }

  attach(root)
  return root
}
