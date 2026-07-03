import Styles from "./styles.module.scss"
import { useEffect, memo } from 'react';
import { useWorkspace } from 'src/hooks/form/useWorkspace';
import WorkspaceRecentTabLoader from 'src/components/SkeltonLoaders/WorkspaceRecentTabLoader';
import WorkspaceFileCard from 'src/components/WorkspaceFileCard';
import { RootState, useAppSelector } from "src/store";

const RecentlyUpdated = ({ workspaceId, searchText }: { workspaceId: string, searchText: string }) => {
    const { GetRecentUpdatedWorkspace } = useWorkspace();
    const recentTabStatus = useAppSelector((state : RootState) => state.Workspace.recentTabStatus);
    const recentUpdatedFiles = useAppSelector((state : RootState) => state.Workspace.recentUpdatedFiles);

    useEffect(() => {
        if (!workspaceId) return;
        const delay = setTimeout(() => {
            GetRecentUpdatedWorkspace({ workspaceId, searchText })
        }, 1200);

        return () => clearTimeout(delay);
    }, [workspaceId, searchText])
    
    return (
        <div style={{ height: '45vh' }} className={`${Styles.RecentUpdateMain} scrollbar-none overflow-y-auto mt-2`}>
            {recentTabStatus === "pending" ? <WorkspaceRecentTabLoader />
                : recentUpdatedFiles?.length > 0 ? recentUpdatedFiles?.map((file) => {
                    return <WorkspaceFileCard file={file} variant="small" workspaceId={workspaceId} />
                }) : <div className={Styles.NotFound}>{!searchText ? 'No files have been updated recently.' : "No search result found."}</div>
            }
        </div>
    )
}

export default memo(RecentlyUpdated)