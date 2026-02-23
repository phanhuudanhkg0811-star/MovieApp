import { Outlet } from "react-router-dom"
import NavBar from "../components/NavBar"
import { Suspense } from "react"
import Loading from "../components/Loading"

const RootLayout = () => {
  return (
    <div>
      <NavBar/>
      <Suspense fallback={<Loading/>}>
        <Outlet />
      </Suspense>
    </div>
  )
}
export default RootLayout