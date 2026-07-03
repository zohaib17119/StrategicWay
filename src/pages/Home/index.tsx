import AdminHome from "src/pages/Admin/AdminHome";
import UserHome from "../User/Home";
import { useAuth } from "src/hooks/useAuth";
import StudentHome from "../User/StudentHome";
// import BusinessExecutive from "../Admin/BusinessExecutive";

function Home() {
  const { permission } = useAuth();
  return (
    <>
      {permission['adminDashboardPermission'] ? <AdminHome />
        : permission['studentDashboard'] ? <StudentHome />
          : <UserHome />}
      {/* <BusinessExecutive />  */}
    </>
  );
}

export default Home;
