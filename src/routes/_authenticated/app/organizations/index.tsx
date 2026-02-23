import { useState, useMemo } from "react"
import { createFileRoute, useNavigate } from "@tanstack/react-router"

import { MainBody } from "@/components/common/layout/main-body"
import { MainHeader } from "@/components/common/layout/main-header"
import { DataTable, type DataColumn } from "@/components/common/table/data-table"
import PageTitle from "@/components/common/page-title"
import { CreateButton } from "@/components/common/create-button"
import { CountInfo } from "@/components/common/count-info"

import { useGetOrganizationInfinite } from "@/hooks/api/use-organization"
import { useTableViews } from "@/hooks/api/use-table-views"
import { AddOrganizationSheet } from "./add"
import { PageLoader } from "@/components/common/page-loader"
import { PageHeaderSkeleton } from "@/components/common/skelton/page-header-skeleton"
import { formatDate } from "@/lib/date-formatter"
import { Route as OrgDetailsRoute } from "./$orgId"
import { OrganizationSheet } from "./components/org-form-sheet"

/**
 * TanStack File Route
 */
export const Route = createFileRoute("/_authenticated/app/organizations/")({
  component: RouteComponent,
})

/**
 * Match backend organization response
 */
interface Organization {
  id: string
  name: string
  slug: string
  status: string
  logo_url: string | null
  industry: string | null
  country: string | null
  currency: string | null
  language: string | null
  website_url: string | null
  created_at: string
  updated_at: string
}

/**
 * Map backend view columns → DataTable columns
 */
function mapViewColumns(viewColumns: any[]): DataColumn<Organization>[] {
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
        } satisfies DataColumn<Organization>
      }

      if (c.type === "date") {
        return {
          key: c.id as keyof Organization,
          header: c.name,
          type: "date",
          render: (value: any) => formatDate(value, "datetime"),
        } satisfies DataColumn<Organization>
      }
      return {
        key: c.id as keyof Organization,
        header: c.name,
        type: c.type,
      } satisfies DataColumn<Organization>
    })
}

function RouteComponent() {
  const [openAdd, setOpenAdd] = useState(false)
  const [open, setOpen] = useState(false)


  /**
   * Organizations infinite query
   */
  const {
    organizations,
    total,
    isLoading,
    isError,
    error,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useGetOrganizationInfinite()
  const navigate = useNavigate()



  const handleRowClick = (row: Organization) => {
    console.log("clicked", row.id)

    navigate({
      to: OrgDetailsRoute.to,
      params: { orgId: row.id },
    })
  }
  /**
   * Table views from backend
   */
  const { columns: viewColumns, isLoading: viewsLoading } =
    useTableViews("organizations")

  /**
   * Safe data to prevent DataTable crash
   */
  const safeOrganizations = useMemo(
    () => organizations.filter((o) => o && o.id),
    [organizations]
  )

  /**
   * Map dynamic columns
   */
  const mappedColumns = useMemo(() => {
    if (!viewColumns?.length) return []
    return mapViewColumns(viewColumns)
  }, [viewColumns])

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <MainHeader
        navigation={[
          { label: "Home", link: "/app" },
          { label: "Organizations" },

        ]} />
      <MainBody fluid className="flex-1 min-h-0 flex flex-col gap-4">
        <div className="flex flex-col gap-1 p-4 flex-1 min-h-0 overflow-hidden">

          {/* Header */}
          {isLoading ? (
            <PageHeaderSkeleton />
          ) : (
            <div className="flex justify-between">
              <PageTitle
                title="Organization's details"
                description="List of all organizations"
                total={total}
              />

              <CreateButton
                label="Create Organization"
                // onClick={() => setOpenAdd(true)}
                onClick={() => setOpen(true)}
              />
            </div>
          )}
          {/* Error */}
          {isError && (
            <div className="text-sm text-red-500">
              Failed to load organizations. {(error as any)?.message ?? ""}
            </div>
          )}

          {/* Count */}
          <CountInfo
            isLoading={isLoading}
            current={safeOrganizations.length}
            total={total}
          />

          {/* Table */}
          {!isError && (
            <>
              {isLoading && safeOrganizations.length === 0 ? (
                <PageLoader text="Loading organizations..." />
              ) : safeOrganizations.length > 0 ? (
                <DataTable<Organization>
                  data={safeOrganizations}
                  columns={mappedColumns}
                  isLoading={isLoading || viewsLoading}
                  skeletonRows={10}
                  visibleRows={10}
                  onLoadMore={fetchNextPage}
                  hasMore={hasNextPage}
                  isFetchingMore={isFetchingNextPage}
                  onRowClick={handleRowClick}
                  total={total}
                  allowEdit={false}
                />
              ) : (
                <PageLoader text="No organizations found" />
              )}
            </>
          )}
        </div>
      </MainBody>

      {/* <AddOrganizationSheet open={openAdd} onOpenChange={setOpenAdd} /> */}
      <OrganizationSheet
        open={open}
        onOpenChange={setOpen}
      />
    </div>
  )
}