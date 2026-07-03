import Styles from "./styles.module.scss"
import { useWorkspace } from 'src/hooks/form/useWorkspace';
import { useEffect, memo } from 'react';
import WorkspaceRecentTabLoader from 'src/components/SkeltonLoaders/WorkspaceRecentTabLoader';
import WorkspaceFileCard from 'src/components/WorkspaceFileCard';
import { RootState, useAppSelector } from "src/store";

const RecentlyViewed = ({ workspaceId, searchText }: { workspaceId: string, searchText: string }) => {
    const { GetRecentViewedWorkspace } = useWorkspace();
    const recentViewedFiles = useAppSelector((state : RootState) => state.Workspace.recentViewedFiles);
    const recentTabStatus = useAppSelector((state : RootState) => state.Workspace.recentTabStatus);
    useEffect(() => {
        if (!workspaceId) return;
        const delay = setTimeout(() => {
            GetRecentViewedWorkspace({ workspaceId, searchText })
        }, 1200);

        return () => clearTimeout(delay);
    }, [workspaceId, searchText])


      
    return (
        <div style={{ height: '45vh' }} className={`${Styles.RecentViewedMain} scrollbar-none overflow-y-auto mt-2`}>
            {recentTabStatus === "pending" ? <WorkspaceRecentTabLoader />
                : recentViewedFiles?.length > 0 ? recentViewedFiles?.map((file) => {
                    return <WorkspaceFileCard file={file} variant="small" workspaceId={workspaceId} /> 
                }) : <div className={Styles.NotFound}>{!searchText ? 'No files have been viewed recently.' : "No search result found."}</div>
            }
        </div>
    )
}

export default memo(RecentlyViewed)