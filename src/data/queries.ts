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
  exerciseId: string
  exerciseName: string
  exerciseDescription: string
  isBodyWeight: boolean
}

export const updateServerExercise = createServerFn({ method: 'POST' })
  .inputValidator((data: UpdateServerExercisePayload) => data)
  .handler(({ data }) => {
    const sql = getDbConnection()
    return sql`UPDATE exercises
    SET exercise_name=${data.exerciseName}, exercise_description=${data.exerciseDescription}, is_body_weight=${data.isBodyWeight}
    WHERE exercise_id=${data.exerciseId}`
  })
