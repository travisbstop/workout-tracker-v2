import {
  Link,
  Outlet,
  createFileRoute,
  getRouteApi,
} from '@tanstack/react-router'
// import { useServerFn } from '@tanstack/react-start'
import { getServerExercises } from '@/data/queries'

export const Route = createFileRoute('/admin/exercises')({
  component: RouteComponent,
  loader: async () => await getServerExercises(),
  errorComponent: () => <div>oops</div>,
  pendingComponent: () => <div>loading</div>,
})

function RouteComponent() {
  // const getExercises = useServerFn(getServerExercises)

  const routeApi = getRouteApi('/admin/exercises')
  const data = routeApi.useLoaderData()

  // const [data, setData] = useState<any>(undefined)

  // useEffect(() => {
  //   getExercises().then((responseData) => setData(responseData))
  // }, [])

  return (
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
      <Outlet />
    </div>
  )
}
