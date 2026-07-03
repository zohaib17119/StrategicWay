import React from 'react';
import Styles from './TaskItem.module.scss';

interface ITaskItemProps {
    task: {
        id: string;
        category: string;
        title: string;
        dueDate: string;
        progress: number;
        assignee: {
            name: string;
            image: string;
        };
        completed?: boolean;
    };
    onEditClick?: (taskId: string) => void;
}

const TaskItem: React.FC<ITaskItemProps> = ({ task, onEditClick }) => {
    return (
        <div className={Styles.taskItem}>
            <div className={Styles.taskHeader}>
                <div className={Styles.taskInfo}>
                    <div className={Styles.taskNumber}>
                        <span className={Styles.numberBadge}>{task.id}</span>
                    </div>
                    <div className={Styles.taskDetails}>
                        <div className={Styles.category}>{task.category}</div>
                        <div className={Styles.taskTitle}>
                           <span>Task:</span>  {task.title} {task.completed && <span className={Styles.checkmark}>✓</span>}
                        </div>
                        <div className={Styles.dueDate}>Due {task.dueDate}</div>
                    </div>
                </div>
                <div>
                      <div className={Styles.taskActions}>
                    <div className={Styles.progressBar}>
                        <div className={Styles.progressFill} style={{ width: `${task.progress}%` }}></div>
                    </div>
                    <div className={Styles.progressText}>{task.progress}%</div>
                    {onEditClick && (
                        <button className={Styles.editBtn} onClick={() => onEditClick(task.id)}>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M11.333 2.00004C11.5081 1.82494 11.716 1.68605 11.9447 1.59129C12.1735 1.49653 12.4187 1.44775 12.6663 1.44775C12.914 1.44775 13.1592 1.49653 13.3879 1.59129C13.6167 1.68605 13.8246 1.82494 13.9997 2.00004C14.1748 2.17513 14.3137 2.383 14.4084 2.61178C14.5032 2.84055 14.552 3.08575 14.552 3.33337C14.552 3.58099 14.5032 3.82619 14.4084 4.05497C14.3137 4.28374 14.1748 4.49161 13.9997 4.66671L5.33301 13.3334L1.33301 14.6667L2.66634 10.6667L11.333 2.00004Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    )}
                </div>
                    <div className={Styles.assignee}>
                        <span className={Styles.assignedLabel}>Assigned to:</span>
                        <div className={Styles.assigneeInfo}>
                            <img src={task.assignee.image} alt={task.assignee.name} className={Styles.assigneeAvatar} />
                        </div>
                    </div>
                </div>
              
            </div>

        </div>
    );
};

export default TaskItem;
