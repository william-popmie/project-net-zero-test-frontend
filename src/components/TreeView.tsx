import { useState } from 'react'
import type { GraphData } from '../types/graph'
import { buildTree } from '../utils/buildTree'
import type { TreeNode } from '../utils/buildTree'
import { TreeNodeRow } from './TreeNodeRow'
import { DetailPanel } from './DetailPanel'
import './TreeView.css'

interface Props {
  data: GraphData
}

export function TreeView({ data }: Props) {
  const root = buildTree(data)
  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null)

  return (
    <div className="tree-view">
      <div className="tree-pane">
        <div className="tree-pane-header">Functions</div>
        <TreeNodeRow
          node={root}
          depth={0}
          selectedId={selectedNode?.id ?? null}
          onSelect={setSelectedNode}
        />
      </div>
      <DetailPanel node={selectedNode} />
    </div>
  )
}
