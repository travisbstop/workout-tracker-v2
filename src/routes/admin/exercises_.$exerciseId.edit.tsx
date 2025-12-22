import { createFileRoute, getRouteApi } from '@tanstack/react-router'
import { useServerFn } from '@tanstack/react-start'
import { useForm } from '@tanstack/react-form'
import { getServerExercise, updateServerExercise } from '@/data/queries'

export const Route = createFileRoute('/admin/exercises_/$exerciseId/edit')({
  component: RouteComponent,
  loader: async ({ params }) => {
    return getServerExercise({ data: { exerciseId: params.exerciseId } })
  },
})

function RouteComponent() {
  const routeApi = getRouteApi('/admin/exercises_/$exerciseId/edit')
  const data = routeApi.useLoaderData()
  const exercise = data[0]

  const updateExercise = useServerFn(updateServerExercise)

  const form = useForm({
    defaultValues: {
      exerciseName: exercise.exercise_name,
      exerciseDescription: exercise.exercise_description,
      isBodyWeight: exercise.is_body_weight,
    },
    onSubmit: ({ value }) => {
      updateExercise({ data: { ...value, exerciseId: exercise.exercise_id } })
    },
  })

  return (
    <div className="p-10">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}
      >
        <div className="flex flex-col">
          <div>
            <form.Field
              name="exerciseName"
              children={(field) => {
                return (
                  <>
                    <label htmlFor={field.name}>Exercise Name: </label>
                    <input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                  </>
                )
              }}
            />
          </div>
          <div>
            <form.Field
              name="exerciseDescription"
              children={(field) => {
                return (
                  <>
                    <label htmlFor={field.name}>Exercise Description: </label>
                    <input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      type="text"
                    />
                  </>
                )
              }}
            />
          </div>
          <div>
            <form.Field
              name="isBodyWeight"
              children={(field) => {
                return (
                  <>
                    <label htmlFor={field.name}>Body Weight Exercise: </label>
                    <input
                      id={field.name}
                      name={field.name}
                      checked={field.state.value}
                      onChange={(e) => field.handleChange(e.target.checked)}
                      type="checkbox"
                    />
                  </>
                )
              }}
            />
          </div>

          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => {
              return (
                <button type="submit" disabled={!canSubmit}>
                  {isSubmitting ? '...' : 'Submit'}
                </button>
              )
            }}
          />
        </div>
      </form>
    </div>
  )
}
