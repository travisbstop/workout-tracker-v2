import { createFileRoute } from '@tanstack/react-router'
import { getServerExercise } from '@/data/queries'

export const Route = createFileRoute('/admin/exercises_/$exerciseId/edit')({
  component: RouteComponent,
  loader: async ({ params }) => {
    return getServerExercise({ data: { exerciseId: params.exerciseId } })
  },
})

function RouteComponent() {
  return <div>Hello "/admin/exercises_/$exerciseId/edit"!</div>
}
