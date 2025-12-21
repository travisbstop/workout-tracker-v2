import { createServerOnlyFn } from '@tanstack/react-start'
import type postgres from 'postgres'

type RowList = postgres.RowList<Array<postgres.Row>>

interface SuccessResult {
  results: RowList
  error: null
}

interface FailResult {
  results: null
  error: unknown
}

type Results = SuccessResult | FailResult

export const handleDbError = createServerOnlyFn(
  async (dbPromise: Promise<RowList>): Promise<Results> => {
    try {
      return { results: await dbPromise, error: null }
    } catch (e) {
      return {
        results: null,
        error: new Error('error when querying database'),
      }
    }
  },
)
