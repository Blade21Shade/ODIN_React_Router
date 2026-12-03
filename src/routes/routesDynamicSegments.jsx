import App from "../App";
import Profile from "../profiles/ProfileDynamicSegments";
import ErrorPage from "../ErrorPage";

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />
  },
  {
    path: "profile/:name",
    element: <Profile />,
  },
];

export default routes;
