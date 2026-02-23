/**
 * Org Users Tab
 * Shows users under an organization in DataTable
 *
 * Architecture:
 * Parent Page → OrgUsersTab → Hook → Service → Backend → Hook → DataTable
 */

import { useMemo } from "react"
import { DataTable, type DataColumn } from "@/components/common/table/data-table"
import { CountInfo } from "@/components/common/count-info"
import { useGetOrganizationUsersInfinite } from "@/hooks/api/use-organization"
import type { OrganizationUser } from "@/types/organization"
import { Skeleton } from "@/components/ui/skeleton"

interface OrgUsersTabProps {
  orgId: string
}

/**
 * Map columns similar to Users page style
 */
function getColumns(): DataColumn<OrganizationUser>[] {
  return [
    {
      key: "full_name",
      header: "Name",
      type: "text",
    },
    {
      key: "email",
      header: "Email",
      type: "text",
    },
    {
      key: "phone",
      header: "Phone",
      type: "text",
    },
    {
      key: "role_name",
      header: "Role",
      type: "text",
    },
    {
      key: "status",
      header: "Status",
      type: "text",
      render: (value) => (
        <span
          className={
            value === "ACTIVE"
              ? "text-green-600 font-medium"
              : "text-red-500 font-medium"
          }
        >
          {value}
        </span>
      ),
    },
    {
      key: "is_owner",
      header: "Owner",
      type: "text",
      render: (value) => (
        <span className="font-medium">
          {value ? "Yes" : "No"}
        </span>
      ),
    },
  ]
}

export function OrgUsersTab({ orgId }: OrgUsersTabProps) {
  const {
    users,
    total,
    isLoading,
    isError,
    error,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useGetOrganizationUsersInfinite(orgId)

  const columns = useMemo(() => getColumns(), [])

  /**
   * Loading skeleton (same UX as other ERP pages)
   */
//   if (isLoading && users.length === 1) {
//     return (
//       <div className="p-4 space-y-2">
//         {Array.from({ length: 8 }).map((_, i) => (
//           <Skeleton key={i} className="h-10 w-full" />
//         ))}
//       </div>
//     )
//   }

  return (
    <div className="flex flex-col gap-3 p-4 h-full min-h-0">

      {/* Error */}
      {isError && (
        <div className="text-sm text-red-500">
          Failed to load organization users. {(error as any)?.message ?? ""}
        </div>
      )}

      {/* Count */}
      <CountInfo
        isLoading={isLoading}
        current={users.length}
        total={total}
      />

      {/* Table */}
      {!isError && (isLoading || users.length > 0) && (
        <DataTable<OrganizationUser>
          data={users}
          columns={columns}
          isLoading={isLoading}
          skeletonRows={10}
          visibleRows={10}
          onLoadMore={fetchNextPage}
          hasMore={hasNextPage}
          isFetchingMore={isFetchingNextPage}
          total={total}
          allowEdit={false}
        />
      )}

      {!isLoading && users.length === 0 && (
        <div className="text-sm text-muted-foreground">
          No users found for this organization.
        </div>
      )}
    </div>
  )
}