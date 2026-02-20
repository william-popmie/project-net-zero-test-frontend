import { useState } from 'react'
import type { TreeNode } from '../utils/buildTree'

interface Props {
  node: TreeNode
  depth: number
  selectedId: string | null
  onSelect: (node: TreeNode) => void
}

export function TreeNodeRow({ node, depth, selectedId, onSelect }: Props) {
  const [expanded, setExpanded] = useState(true)
  const hasChildren = node.treeChildren.length > 0

  return (
    <div>
      <div
        className={`tree-node-row${selectedId === node.id ? ' selected' : ''}`}
        style={{ paddingLeft: `${depth * 20 + 8}px` }}
      >
        <span
          className="tree-toggle"
          onClick={() => hasChildren && setExpanded(e => !e)}
          style={{ visibility: hasChildren ? 'visible' : 'hidden' }}
        >
          {expanded ? '▼' : '▶'}
        </span>
        <span className="tree-node-name" onClick={() => onSelect(node)}>
          {node.name}
        </span>
      </div>
      {expanded &&
        node.treeChildren.map(child => (
          <TreeNodeRow
            key={child.id}
            node={child}
            depth={depth + 1}
            selectedId={selectedId}
            onSelect={onSelect}
          />
        ))}
    </div>
  )
}
