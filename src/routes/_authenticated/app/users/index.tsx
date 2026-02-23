import { useState, useMemo } from 'react'
import { MainBody } from '@/components/common/layout/main-body'
import { MainHeader } from '@/components/common/layout/main-header'
import { createFileRoute } from '@tanstack/react-router'
import { DataTable, type DataColumn } from '@/components/common/table/data-table'
import { useGetAllUsersInfinite, useUpdateUserStatus } from '@/hooks/api/user'
import PageTitle from '@/components/common/page-title'
import { CreateButton } from '@/components/common/create-button'
import { CountInfo } from '@/components/common/count-info'
import { AddUserSheet } from './add'
import { toast } from 'sonner'
import { useTableViews } from '@/hooks/api/use-table-views'
import { PageLoader } from '@/components/common/page-loader'
import { PageHeaderSkeleton } from '@/components/common/skelton/page-header-skeleton'
import { formatDate } from '@/lib/date-formatter'
import { Admin } from '@/types/admin'

export const Route = createFileRoute('/_authenticated/app/users/')({
  component: RouteComponent,
})

/**
 * Match backend response
 */
interface User {
  id: string
  full_name: string
  email: string
  phone: string
  status: "ACTIVE" | "INACTIVE"
  created_at: string
}

/**
 * Map backend views → DataTable columns
 */
function mapViewColumns(viewColumns: any[]): DataColumn<User>[] {
  return viewColumns
    .filter((c) => c.visible)
    .sort((a, b) => a.order - b.order)
    .map((c) => {
      if (c.id === 'status') {
        return {
          key: 'status',
          header: c.name,
          type: 'select',
          editable: true,
          selectOptions: [
            { label: 'Active', value: 'ACTIVE' },
            { label: 'Inactive', value: 'INACTIVE' },
          ],
          render: (value: any) => (
            <span
              className={
                value === 'ACTIVE'
                  ? 'text-green-600 font-medium'
                  : 'text-red-500 font-medium'
              }
            >
              {value}
            </span>
          ),
        } satisfies DataColumn<User>
      }

      if (c.type === "date") {
        return {  
          key: c.id as keyof User,
          header: c.name,
          type: "date",
          render: (value: any) => formatDate(value, "datetime"),
        } satisfies DataColumn<User>
      }
      return {
        key: c.id as keyof User,
        header: c.name,
        type: c.type,
        editable: false,
      } satisfies DataColumn<User>
    })
}

function RouteComponent() {
  const [openAddUser, setOpenAddUser] = useState(false)

  const {
    users,
    total,
    isLoading,
    isError,
    error,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useGetAllUsersInfinite()

  const { columns: viewColumns, isLoading: viewsLoading } =
    useTableViews("users")

  const { mutateAsync } = useUpdateUserStatus()

  /**
   * Create mapped columns safely
   */
  const mappedColumns = useMemo(() => {
    if (!viewColumns?.length) return []
    return mapViewColumns(viewColumns)
  }, [viewColumns])

  /**
   * Update status inline
   */
  const handleUpdateCell = async (
    rowId: string,
    columnKey: keyof User,
    newValue: any
  ) => {
    if (columnKey !== 'status') return

    try {
      await mutateAsync({
        user_id: rowId,
        status: newValue,
      })
      toast.success('User status updated')
    } catch (err: any) {
      toast.error(err?.response?.data?.message ?? 'Failed to update status')
    }
  }

  return (
    <div className="flex flex-col h-full">
    <MainHeader
        navigation={[
          { label: "Home", link: "/app" },
          { label: "Users" },

        ]} />
      <MainBody fluid className="flex-1 min-h-0 flex flex-col gap-4">
        <div className="flex flex-col gap-1 p-4 flex-1 min-h-0">

          {/* Header */}
          {isLoading ? (
            <PageHeaderSkeleton />
          ) : (
            <div className="flex justify-between">
              <PageTitle
                title="Users"
                description="List of all logged-in users"
                total={total}
              />

              <CreateButton
                label="Create new User"
                onClick={() => setOpenAddUser(true)}
              />
            </div>
          )}

          {/* Error */}
          {isError && (
            <div className="text-sm text-red-500">
              Failed to load users. {(error as any)?.message ?? ''}
            </div>
          )}

          {/* Count */}
          <CountInfo
            isLoading={isLoading}
            current={users.length}
            total={total}
          />

          {/* Table */}
          {!isError && (
            <>
              {/* Loading with no data */}
              {isLoading && users.length === 0 ? (
                <PageLoader text="Loading users..." />
              ) : users.length > 0 ? (
                <DataTable<User>
                  data={users}
                  columns={mappedColumns}
                  onUpdateCell={handleUpdateCell}
                  isLoading={isLoading || viewsLoading}
                  skeletonRows={10}
                  visibleRows={10}
                  onLoadMore={fetchNextPage}
                  hasMore={hasNextPage}
                  isFetchingMore={isFetchingNextPage}
                  total={total}
                  allowEdit={true}
                />
              ) : (
                <PageLoader text="No users found" />
              )}
            </>
          )}
        </div>
      </MainBody>

      <AddUserSheet
        open={openAddUser}
        onOpenChange={setOpenAddUser}
      />
    </div>
  )
}