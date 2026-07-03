import { useAuth } from 'src/hooks/useAuth';
import TaskAdmin from 'src/pages/Admin/TaskAdmin';
import TaskUser from 'src/pages/User/TaskUser';

const Tasks = () => {

  const { permission, } = useAuth();

    return (
        <>
            {permission['tasksAdmin'] ? <TaskAdmin /> : <TaskUser />}


        </>
    )
}

export default Tasks