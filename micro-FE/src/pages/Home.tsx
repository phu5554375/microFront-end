import { Outlet, Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <h1>Home Page</h1>
            <Link to="/remote-a">tact</Link>

      <Outlet />
    </div>
  );
};

export default Home;