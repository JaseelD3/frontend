import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/app/organizations/add')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_authenticated/app/organizations/add"!</div>
}
