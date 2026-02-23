import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/app/organizations/edit')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_authenticated/app/organizations/edit"!</div>
}
