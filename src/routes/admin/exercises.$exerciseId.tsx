import { createFileRoute, getRouteApi } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/exercises/$exerciseId')({
  component: RouteComponent,
  loader: ({ params }) => params.exerciseId,
})

function RouteComponent() {
  const routeApi = getRouteApi('/admin/exercises/$exerciseId')
  const data = routeApi.useLoaderData()
  return <div>Hello "/admin/exercises/$exerciseId"! {data}</div>
}
