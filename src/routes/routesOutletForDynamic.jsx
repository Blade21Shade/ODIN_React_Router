import App from "../App";
import Profile from "../profiles/ProfileOutletForDynamic";
import ErrorPage from "../ErrorPage";

import DefaultProfile from "../profiles/DefaultProfile";
import ProfileConstructor from "../profiles/ProfileConstructor";

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />
  },
  {
    path: "profile",
    element: <Profile />,
    children: [
        {
            index: true,
            element: <DefaultProfile />
        },
        {
            path: ':name',
            element: <ProfileConstructor />
        }
    ]
  },
];

export default routes;
