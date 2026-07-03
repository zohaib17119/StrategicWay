// import { useEffect, useState } from 'react'
// import { Col, Row } from 'react-bootstrap';
// import { useNavigate, useSearchParams } from 'react-router-dom';
// import Heading from 'src/components/common/Heading';
// import PerformanceGoalGraph from 'src/components/Graphs/PerformanceGoalGraph';
// import { useGoals } from 'src/hooks/form/useGoals';
// import PerformanceCard from 'src/pages/User/Home/PerformanceCard';
// import { dateInputFormat, getOneMonthPrevDateForInput, getTodayDate, getTodayDateForInput } from 'src/utils/date';
// import Styles from "./styles.module.scss"
// import { useTask } from 'src/hooks/form/useTask';
// import { IUser } from 'src/types/auth';
// import TaskCardAdmin from 'src/components/TaskCardAdmin';
// import EditCanvas from 'src/components/TaskOffCanvas/EditCanvas';
// import moment from 'moment';

// const PerformanceReviewDashboard = () => {
//   const navigate = useNavigate()
//   const [param] = useSearchParams()
//   const isPreview = param.get("preview")
//   const { store: { stats: { graphStats }, }, getGoalStats } = useGoals(null);

//   const [activeSlideIndex, setActiveSlideIndex] = useState(null);
//   const [dateFilter, setDateFilter] = useState({
//     startDate: getOneMonthPrevDateForInput(),
//     endDate: getTodayDateForInput(),
//   });

//   const [ShowEditCanvas, setShowEditCanvas] = useState(false)
//   const [CanvasFormData, setCanvasFormData] = useState({
//     title: "",
//     taskdueDate: getTodayDate(),
//     percentage: 0,
//     comments: [],
//     history: []
//   })

//   const [GoalDetails, setGoalDetails] = useState({
//     businessGoal: { _id: "", value: "", label: "", title: "", description: "" },
//     dueDate: getTodayDate(),
//     steps: [""],
//     departments: [],
//     tasks: []
//   })

//   const [selectedParticipants, setSelectedParticipants] = useState<IUser[]>([])
//   const [selectedAssignee, setSelectedAssignee] = useState<IUser[] | []>([]);
//   const [selectedWorkspace, setSelectedWorkspace] = useState([]);
//   const [description, setDescription] = useState("")
//   const [comments, setComments] = useState([]);
//   const { store: { task } } = useTask()

//   const handleSelectTask = (item: any, index: any) => {
//     const obj = {
//       index: index,
//       title: item?.title,
//       taskdueDate: dateInputFormat(item?.dueDate),
//       percentage: item?.percentage,
//       comments: item?.comments,
//       history: item?.history,
//       robiMeta: item?.robiMeta,
//     }
//     setGoalDetails({ ...GoalDetails, "businessGoal": item?.businessGoal })
//     setDescription(item?.description ?? "")
//     setComments(item?.comments?.map((el) => {
//       return {
//         ...el,
//         isOld: true,
//         createdAt: moment(el?.createdAt).format("MM-DD-YYYY hh:mm a")
//       }
//     }) ?? [])
//     setShowEditCanvas(true);
//     setCanvasFormData(obj)
//     setSelectedWorkspace(item?.workspace ?? [])
//     setSelectedParticipants(item.participants ?? []);
//     setSelectedAssignee(item.assigneeDetails ?? []);
//   };

//   useEffect(() => {
//     getGoalStats({
//       startDate: dateFilter.startDate,
//       endDate: dateFilter.endDate,
//     });
//   }, [dateFilter.startDate, dateFilter.endDate]);

//   const handleGoalClick = (index) => {
//     setActiveSlideIndex(index);
//   };

//   return (
//     <>
//       <Row className="p-0 m-0 mt-2">
//         <Col md={12} lg={7} >
//           <PerformanceGoalGraph
//             dateFilter={dateFilter}
//             setDateFilter={setDateFilter}
//             graphStats={graphStats}
//             GraphHeading="My Goals"
//           />
//         </Col>
//         <Col md={12} lg={5} className={`${graphStats?.length > 0 ? 'MarginTopwhenIsResponsive' : 'd-flex justify-content-center align-items-center MarginTopwhenIsResponsive'} p-0`}>
//           {graphStats?.length > 0 ? graphStats?.slice(0, 3)?.map((element, index) => {
//             return (
//               <div className={Styles.goalCounterForSlider} onClick={() => handleGoalClick(index)} >
//                 <PerformanceCard
//                   key={`performance-card-${index}`}
//                   title={element?.title}
//                   tasksCount={element?.taskCount}
//                   percentage={element?.percentage}
//                   customClasses="mb-2"
//                 />
//               </div>
//             )
//           })
//             : <div className="d-flex flex-column justify-content-center align-items-center h200"><p>No Goals or Task Created</p><p><span className="f-20 c-primary cursor-pointer" onClick={() => navigate('/create-goal')}>Click Here </span>To Create a New Goal</p></div>}
//         </Col>
//       </Row>

//       {activeSlideIndex !== null && graphStats && graphStats.length > activeSlideIndex && (
//         <div className={Styles.marginLeftInTasksHeading}>
//           <Heading label="Tasks" variant="heading3" className="mt-4 mb-1" />
//         </div>
//       )}

//       <div className="mt-1 mb-3">
//         {activeSlideIndex !== null && graphStats?.slice(0, 3).map((element, index) => {
//           return (
//             <div key={`goal_${index}`}>
//               {graphStats[activeSlideIndex]?.tasks?.length ? graphStats[activeSlideIndex]?.tasks?.map((task) => {
//                 return (
//                   <TaskCardAdmin
//                     key={task._id}
//                     onEdit={() => handleSelectTask({ ...task, goalTitle: graphStats[activeSlideIndex]?.title, performanceGoalId: graphStats[activeSlideIndex]?.goalId }, index)}
//                     goal={graphStats[activeSlideIndex]?.title}
//                     taskHeading={task.title}
//                     dueDate={!task?.dueDate ? ": Not Assigned" : task?.dueDate}
//                     progress={task?.percentage ? task?.percentage : 0}
//                     assignee={task?.assigneeId !== null ? task?.assigneeDetails?.length && task?.assigneeDetails[0] : null}
//                     disabled={graphStats[activeSlideIndex]?.status == 'BLOCKED' ? true : false}
//                     customClass="AdminDashBoardTaskList"
//                   />
//                 );
//               })
//                 : <p className="text-center">No Tasks Present</p>}
//             </div>
//           );
//         })}
//         <EditCanvas
//           show={ShowEditCanvas}
//           setShow={setShowEditCanvas}
//           selectedParticipants={selectedParticipants}
//           setSelectedParticipants={setSelectedParticipants}
//           selectedAssignee={selectedAssignee}
//           setSelectedAssignee={setSelectedAssignee}
//           selectedWorkspace={selectedWorkspace}
//           setSelectedWorkspace={setSelectedWorkspace}
//           setCanvasFormData={setCanvasFormData}
//           CanvasFormData={CanvasFormData}
//           setGoalDetails={setGoalDetails}
//           GoalDetails={GoalDetails}
//           setDescription={setDescription}
//           description={description}
//           comments={comments}
//           setComments={setComments}
//           disable={true}
//         />
//       </div>
//     </>
//   )
// }

// export default PerformanceReviewDashboard

import PerformanceReviewDashboard from "./PerformanceReviewDashboard";
export default PerformanceReviewDashboard;