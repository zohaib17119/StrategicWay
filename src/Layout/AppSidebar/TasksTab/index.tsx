import React from 'react'
import Styles from './styles.module.scss'
import RenderAvatar from 'src/components/common/RenderAvatar'
import InfiniteScroll from 'react-infinite-scroll-component';
import moment from 'moment';
import TaskLoader from "src/components/SkeltonLoaders/TaskLoader";
import { useNavigate } from 'react-router-dom';
import { filterAssignee } from 'src/business/Task';

interface TasksTabProps {
  tasks: any[];
  hasMore: boolean;
  fetchTasks: () => void;
  isLoading: boolean;
  noTaskError: boolean;
  currentPage: number;
}

const TasksTab = ({ tasks, hasMore, fetchTasks, isLoading, noTaskError, currentPage }: TasksTabProps) => {
  const navigate = useNavigate();


  return (
    <div id="tasksContainer" className={Styles.tasksContainer}>
      <InfiniteScroll
        dataLength={currentPage * 20}
        next={fetchTasks}
        hasMore={hasMore}
        loader={<TaskLoader />}
        endMessage={
          <div className={Styles.loadingComMsg}>
            {noTaskError ? "No tasks found" : "No more tasks"}
          </div>
        }
        height="100%"
        scrollableTarget="tasksContainer"
      >
        {tasks.map((t, i) => {
          const assignee = filterAssignee(t?.participants);
          
          return (
            <div key={i} className={Styles.taskItem} onClick={() => navigate(`/tasks?id=${t._id}&preview=true`)}>
              <div className={Styles.taskTitleContainer}>
                <div className={Styles.taskTitle}>{t.title}</div>
                <div className={Styles.taskPercentage}>{t.percentage}%</div>
              </div>
              <div className={Styles.taskDueContainer}>
                <div className={Styles.taskDue}>Due {t.dueDate ? moment(t.dueDate).format('MM/DD/YYYY') : '08/01/2022'}</div>
                {assignee ? (
                  <RenderAvatar
                    image={assignee.profilePicUrl || "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Default-Avatar.png"}
                    name={assignee.firstName}
                    varaint="round"
                    size="xx-small"
                    customClass={Styles.assigneeAvatar}
                  />
                ) : (
                  <div className='c-black f14 graphik-semibold'>Not Assigned</div>
                )}
              </div>
            </div>
          );
        })}
      </InfiniteScroll>
    </div>
  );
}

export default TasksTab
