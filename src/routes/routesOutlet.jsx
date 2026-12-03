import App from "../App";
import Profile from "../profiles/ProfileOutlet";
import ErrorPage from "../ErrorPage";

import DefaultProfile from "../profiles/DefaultProfile";
import Jimmy from "../profiles/Jimmy";
import Donny from "../profiles/Donny";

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
            path: 'jimmy',
            element: <Jimmy />
        },
        {
            path: 'donny',
            element: <Donny />
        }
    ]
  },
];

export default routes;
