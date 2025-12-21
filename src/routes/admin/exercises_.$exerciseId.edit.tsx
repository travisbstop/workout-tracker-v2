import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/exercises_/$exerciseId/edit')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/admin/exercises_/$exerciseId/edit"!</div>
}
