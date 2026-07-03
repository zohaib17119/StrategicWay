import React from 'react';
import SelectCustom from 'src/components/common/Form/SelectCustom';
import Styles from './TaskFilters.module.scss';

interface ITaskFiltersProps {
  assignedTo: any;
  onAssignedToChange: (value: any) => void;
  goal: any;
  onGoalChange: (value: any) => void;
  progress: any;
  onProgressChange: (value: any) => void;
  taskType: any;
  onTaskTypeChange: (value: any) => void;
  qaStatus: any;
  onQAStatusChange: (value: any) => void;
  assignedToOptions: any[];
  goalOptions: any[];
  progressOptions: any[];
  taskTypeOptions: any[];
  qaStatusOptions: any[];
}

const TaskFilters: React.FC<ITaskFiltersProps> = ({
  assignedTo,
  onAssignedToChange,
  goal,
  onGoalChange,
  progress,
  onProgressChange,
  taskType,
  onTaskTypeChange,
  qaStatus,
  onQAStatusChange,
  assignedToOptions,
  goalOptions,
  progressOptions,
  taskTypeOptions,
  qaStatusOptions,
}) => {
  return (
    <div className={Styles.taskFilters}>
      <div className={Styles.filterItem}>
        <SelectCustom
          options={assignedToOptions}
          value={assignedTo}
          onChange={onAssignedToChange}
          placeholder="Assigned To"
          customClass={Styles.select}
        />
      </div>
      <div className={Styles.filterItem}>
        <SelectCustom
          options={goalOptions}
          value={goal}
          onChange={onGoalChange}
          placeholder="Filter by Goal"
          customClass={Styles.select}
        />
      </div>
      <div className={Styles.filterItem}>
        <SelectCustom
          options={progressOptions}
          value={progress}
          onChange={onProgressChange}
          placeholder="Filter by Progress"
          customClass={Styles.select}
        />
      </div>
      <div className={Styles.filterItem}>
        <SelectCustom
          options={taskTypeOptions}
          value={taskType}
          onChange={onTaskTypeChange}
          placeholder="All Tasks"
          customClass={Styles.select}
        />
      </div>
      <div className={Styles.filterItem}>
        <SelectCustom
          options={qaStatusOptions}
          value={qaStatus}
          onChange={onQAStatusChange}
          placeholder="QA Status"
          customClass={Styles.select}
        />
      </div>
    </div>
  );
};

export default TaskFilters;
