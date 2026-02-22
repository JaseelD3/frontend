import apiClient from "@/api/client"

export interface ViewColumn {
  id: string
  name: string
  type: "text" | "date" | "select"
  visible: boolean
  order: number
}

export interface TableViewsResponse {
  message: string
  data: {
    columns: ViewColumn[]
  }
}

export async function getTableViews(table_name: string) {
  const { data } = await apiClient.get<TableViewsResponse>(
    "/admin/views",
    { params: { table_name } }
  )

  return data.data.columns
}