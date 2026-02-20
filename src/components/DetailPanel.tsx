import type { TreeNode } from '../utils/buildTree'

interface Props {
  node: TreeNode | null
}

export function DetailPanel({ node }: Props) {
  if (!node) {
    return (
      <div className="detail-panel detail-empty">
        <p>Select a node to see details</p>
      </div>
    )
  }

  return (
    <div className="detail-panel">
      <div className="detail-header">
        <h2>{node.name}</h2>
        {node.is_optimized && <span className="badge badge-optimized">optimized</span>}
      </div>

      <div className="detail-meta">
        <div className="meta-row">
          <span className="meta-label">Depth</span>
          <span>{node.depth}</span>
        </div>
        <div className="meta-row">
          <span className="meta-label">Depends on</span>
          <span>{node.depends_on.length > 0 ? node.depends_on.join(', ') : '—'}</span>
        </div>
        <div className="meta-row">
          <span className="meta-label">Depended by</span>
          <span>{node.depended_by.length > 0 ? node.depended_by.join(', ') : '—'}</span>
        </div>
      </div>

      <div className="code-section">
        <h3>Original Code</h3>
        <pre><code>{node.original_code}</code></pre>
      </div>

      <div className="code-section">
        <h3>Optimized Code</h3>
        <pre><code>{node.optimized_code}</code></pre>
      </div>
    </div>
  )
}
