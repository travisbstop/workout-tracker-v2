import { Link, createFileRoute, getRouteApi } from '@tanstack/react-router'
import { getServerExercise } from '@/data/queries'

export const Route = createFileRoute('/admin/exercises/$exerciseId')({
  component: RouteComponent,
  loader: async ({ params }) => {
    return getServerExercise({ data: { exerciseId: params.exerciseId } })
  },
})

function RouteComponent() {
  const routeApi = getRouteApi('/admin/exercises/$exerciseId')
  const data = routeApi.useLoaderData()
  const exercise = data[0]
  return (
    <div className="flex flex-col">
      <div className="flex items-center">
        <p className="font-bold">Name:</p>
        <p className="ml-1">{exercise.exercise_name}</p>
      </div>
      <div className="flex items-center">
        <p className="font-bold">Description:</p>
        <p className="ml-1">{exercise.exercise_description}</p>
      </div>
      <div className="flex items-center">
        <p className="font-bold">Body Weight Exercise:</p>
        <p className="ml-1">{exercise.is_body_weight ? 'Yes' : 'No'}</p>
      </div>
      <Link
        to="/admin/exercises/$exerciseId/edit"
        params={{ exerciseId: exercise.exercise_id }}
      >
        Edit Exercise
      </Link>
    </div>
  )
}
