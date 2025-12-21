import {
  Link,
  Outlet,
  createFileRoute,
  getRouteApi,
} from '@tanstack/react-router'
import { getServerExercises } from '@/data/queries'

export const Route = createFileRoute('/admin/exercises')({
  component: RouteComponent,
  loader: async () => await getServerExercises(),
  errorComponent: () => <div>oops</div>,
  pendingComponent: () => <div>loading</div>,
})

function RouteComponent() {
  const routeApi = getRouteApi('/admin/exercises')
  const data = routeApi.useLoaderData()

  return (
    <div className="flex p-10">
      <div>
        {data.map((row: any) => (
          <div key={`${row.exercise_id}`}>
            <Link
              to="/admin/exercises/$exerciseId"
              params={{ exerciseId: row.exercise_id }}
            >
              {`${row.exercise_id}, ${row.exercise_name}`}
            </Link>
          </div>
        ))}
      </div>
      <div className="ml-auto">
        <Outlet />
      </div>
    </div>
  )
}
