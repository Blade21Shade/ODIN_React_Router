import App from "./App";
import Profile from "./Profile";

const routes = [
  {
    path: "/",
    element: <App />,
  },
  {
    path: "profile",
    element: <Profile />,
  },
];

export default routes;
