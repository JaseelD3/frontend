/**
 * Admins List Page
 * Uses dynamic columns + ERP Loader
 */

import { useMemo, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"

import { MainBody } from "@/components/common/layout/main-body"
import { MainHeader } from "@/components/common/layout/main-header"
import PageTitle from "@/components/common/page-title"
import { CreateButton } from "@/components/common/create-button"
import { CountInfo } from "@/components/common/count-info"
import { DataTable, type DataColumn } from "@/components/common/table/data-table"
import { PageLoader } from "@/components/common/page-loader"

import { useGetAllAdminsInfinite } from "@/hooks/api/use-admin"
import { useTableViews } from "@/hooks/api/use-table-views"
import type { Admin } from "@/types/admin"
import { formatDate } from "@/lib/date-formatter"
import { PageHeaderSkeleton } from "@/components/common/skelton/page-header-skeleton"
import { AddAdminSheet } from "./add"

export const Route = createFileRoute("/_authenticated/app/admins/")({
  component: RouteComponent,
})

function mapViewColumns(viewColumns: any[]): DataColumn<Admin>[] {
  return viewColumns
    .filter((c) => c.visible)
    .sort((a, b) => a.order - b.order)
    .map((c) => {
      if (c.id === "status") {
        return {
          key: "status",
          header: c.name,
          render: (value: any) => (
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
        } satisfies DataColumn<Admin>
      }

      if (c.type === "date") {
        return {
          key: c.id as keyof Admin,
          header: c.name,
          type: "date",
          render: (value: any) => formatDate(value, "datetime"),
        } satisfies DataColumn<Admin>
      }

      return {
        key: c.id as keyof Admin,
        header: c.name,
        type: c.type,
      } satisfies DataColumn<Admin>
    })
}

function RouteComponent() {
  const {
    admins,
    total,
    isLoading,
    isError,
    error,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useGetAllAdminsInfinite()
  const [openAddAdmin, setOpenAddAdmin] = useState(false)

  const { columns: viewColumns, isLoading: viewsLoading } =
    useTableViews("admins")

  const safeAdmins = useMemo(
    () => admins.filter((a) => a && a.id),
    [admins]
  )

  const mappedColumns = useMemo(() => {
    if (!viewColumns?.length) return []
    return mapViewColumns(viewColumns)
  }, [viewColumns])

  return (
    <div className="flex flex-col h-full">
<MainHeader
  navigation={[
    { label: "Home", link: "/" },
    { label: "Admin", },

  ]}
/>
      <MainBody fluid className="flex-1 min-h-0 flex flex-col gap-4">
        <div className="flex flex-col gap-1 p-4 flex-1 min-h-0">

          {isLoading ? (
            <PageHeaderSkeleton />
          ) : (<div className="flex justify-between">
            <PageTitle
              title="Admins"
              description="List of all admin users"
              total={total}
              isLoading={isLoading}
            />
            <CreateButton
              label="Create new Admin"
              onClick={() => setOpenAddAdmin(true)}
            />          </div>
          )}
          {/* Error */}
          {isError && (
            <div className="text-sm text-red-500">
              Failed to load admins. {(error as any)?.message ?? ""}
            </div>
          )}

          {/* Count */}
          <CountInfo
            isLoading={isLoading}
            current={safeAdmins.length}
            total={total}
          />

          {/* Loader / Table / Empty */}
          {!isError && (
            <>
              {isLoading && safeAdmins.length === 0 ? (
                <PageLoader text="Loading admins..." />
              ) : safeAdmins.length > 0 ? (
                <DataTable<Admin>
                  data={safeAdmins}
                  columns={mappedColumns}
                  isLoading={isLoading || viewsLoading}
                  skeletonRows={10}
                  visibleRows={10}
                  onLoadMore={fetchNextPage}
                  hasMore={hasNextPage}
                  isFetchingMore={isFetchingNextPage}
                  total={total}
                />
              ) : (
                <PageLoader text="No admins found" />
              )}
            </>
          )}
        </div>
      </MainBody>
      <AddAdminSheet
        open={openAddAdmin}
        onOpenChange={setOpenAddAdmin}
      />    </div>
  )
}