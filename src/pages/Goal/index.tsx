import { useAuth } from 'src/hooks/useAuth';
import GoalAdmin from 'src/pages/Admin/GoalAdmin';
import GoalUser from 'src/pages/User/GoalUser';


const Goal = () => {
const { permission, user } = useAuth();
    return (
        <>
            {permission['tasksAdmin'] ? <GoalAdmin /> : <GoalUser />}
        </>
    )
}

export default Goal