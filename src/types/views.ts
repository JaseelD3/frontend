/**
 * View / Dynamic Table Columns Types
 */

export type ColumnType = "text" | "select" | "date"

export interface ViewColumn {
  id: string
  name: string
  type: ColumnType
  visible: boolean
  order: number
}

export interface ViewResponse {
  message: string
  data: {
    columns: ViewColumn[]
  }
}