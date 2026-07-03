import { useAuth } from 'src/hooks/useAuth';
import AdminAllGoal from '../Admin/AdminAllGoals';
import UserAllGoal from '../User/AllGoals';


const AllGoals = () => {
    const { permission } = useAuth();

    return (
        <>
            {permission['tasksAdmin'] ? <AdminAllGoal /> : <UserAllGoal />}
        </>
    )
}

export default AllGoals;