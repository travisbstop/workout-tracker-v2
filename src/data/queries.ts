import { createServerFn } from '@tanstack/react-start'
import getDbConnection from './postgres-config'

export const getServerExercises = createServerFn({ method: 'GET' }).handler(
  () => {
    const sql = getDbConnection()
    return sql`SELECT * FROM exercises`
  },
)

interface GetExercisePayload {
  exerciseId: string
}

export const getServerExercise = createServerFn({ method: 'GET' })
  .inputValidator((data: GetExercisePayload) => data)
  .handler(({ data }) => {
    const sql = getDbConnection()
    return sql`SELECT * FROM exercises WHERE exercise_id = ${data.exerciseId}`
  })

interface UpdateServerExercisePayload {
  name: string
  description: string
  isBodyWeight: boolean
}
