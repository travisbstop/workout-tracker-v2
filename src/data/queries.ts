import { createServerFn } from '@tanstack/react-start'
import getDbConnection from './postgres-config'

export const getServerExercises = createServerFn({ method: 'GET' }).handler(
  () => {
    const sql = getDbConnection()
    return sql`SELECT * FROM exercises`
  },
)
