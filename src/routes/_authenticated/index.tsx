
import { createFileRoute } from '@tanstack/react-router'
import { MainBody } from '@/components/common/layout/main-body'
import { MainHeader } from '@/components/common/layout/main-header'
import { HugeiconsIcon } from '@hugeicons/react'
import { Loading02Icon, Loading03Icon } from '@hugeicons/core-free-icons'

export const Route = createFileRoute('/_authenticated/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex flex-col h-full">
    <MainHeader
        navigation={[
          { label: "Home", link: "/app" },
      

        ]} />
      <MainBody fluid className="flex-1 min-h-0 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-center p-6">

          {/* Loader */}  
          <HugeiconsIcon
            icon={Loading03Icon}
            strokeWidth={2}
            className="size-14 animate-spin text-primary"
          />

          {/* Text */}
          <h2 className="text-xl font-semibold">
            Dashboard Coming Soon
          </h2>

          <p className="text-sm text-muted-foreground max-w-md">
            We are working on analytics, reports, and insights for your ERP.
            Stay tuned for updates.
          </p>
        </div>
      </MainBody>
    </div>
  )
}