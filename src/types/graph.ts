export interface GraphNode {
  id: string
  name: string
  depth: number
  depends_on: string[]
  depended_by: string[]
  original_code: string
  optimized_code: string
  is_optimized: boolean
}

export interface GraphData {
  metadata: { created_at: string; version: string; language: string }
  is_optimized: boolean
  statistics: {
    total_functions: number
    total_dependencies: number
    max_depth: number
    has_circular_dependencies: boolean
    leaf_functions: string[]
  }
  nodes: GraphNode[]
  edges: { from: string; to: string; type: string }[]
  execution_order: string[]
  dependencies: Record<string, string[]>
}
