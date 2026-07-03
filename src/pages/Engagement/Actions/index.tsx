import Styles from "./styles.module.scss"
import TaskCardAdmin from "src/components/TaskCardAdmin"
import { useRobiAi } from "src/hooks/useRobiAi"
import { useEffect, useState } from "react"
import { useEngagement } from "src/hooks/form/useEngagement"
import RecommendationLoader from "src/components/SkeltonLoaders/WorkspaceCommentsLoader"
import InfiniteScroll from "react-infinite-scroll-component"

const Actions = () => {
    const { selectedOrganization } = useRobiAi()
    const { store: { status }, getAllOrganizationTask } = useEngagement()
    const [currentPage, setCurrentPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [paginationTask, setPaginationTask] = useState([]);

    useEffect(() => {
        if (!selectedOrganization?.id) return
        fetchAdminRecommendation();
    }, [selectedOrganization])

    const fetchAdminRecommendation = async (fetchNew = false) => {
        if (fetchNew) {
            const { payload: { data: { tasks }, }, } = await getAllOrganizationTask({ id: selectedOrganization?.id, query: `page=1&limit=10` })
            if (!tasks.length) return setHasMore(false)
            return setPaginationTask(tasks)
        } else {
            const { payload: { data: { tasks }, }, } = await getAllOrganizationTask({ id: selectedOrganization?.id, query: `page=${currentPage}&limit=10` });
            if (!tasks.length) return setHasMore(false)
            setPaginationTask([...paginationTask, ...tasks])
            setCurrentPage(prevState => prevState + 1)
        }
    };

    return (
        <div className={Styles.ActionsMainWrapper}>
            <InfiniteScroll
                dataLength={currentPage * 8}
                next={fetchAdminRecommendation}
                hasMore={hasMore}
                height={"auto"}
                className={`${Styles.ActionsMainWrapperScroll}`}
                loader={<RecommendationLoader />}
            >

                {status === "pending" ? <div className={Styles.MessageText}>Loading...</div> : paginationTask?.length ? paginationTask?.map((el: any, index: number) => {
                    return (
                        <>
                            <TaskCardAdmin
                                key={index}
                                goal={"Goal Name"}
                                taskHeading={el?.title}
                                progress={el?.percentage}
                                dueDate={el?.dueDate}
                                assignee={{}}
                                onEdit={function (): void {
                                    throw new Error("Function not implemented.")
                                }} />
                        </>
                    )
                }) : <div className={Styles.MessageText}>No Task Found...</div>}
            </InfiniteScroll>
        </div>
    )
}

export default Actions