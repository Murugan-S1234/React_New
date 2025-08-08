import {
  createBrowserRouter,
  RouterProvider,
  Route,
  createRoutesFromElements,
} from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Activity from "./pages/Activity";
import Activity1 from "./components/activity1";
import Activity2 from "./components/activity2";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />}>
      <Route index element={<Dashboard />} />
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="projects" element={<Projects />} />
      <Route path="activity" element={<Activity />}>
        <Route path="activity1" element={<Activity1 />} />
        <Route path="activity2" element={<Activity2 />} />
      </Route>
    </Route>
  )
);

function App() {
  return <RouterProvider router={router} />;
}

export default App;