import React from 'react';
import styles from './styles.module.scss';
import moment from 'moment';
import { useSocialStrategy } from 'src/hooks/form/useSocialStrategy';
import SkeletonLoading from '../SkeletonLoading';
import ContentThemeCalendarSkeleton from '../SkeltonLoaders/ContentThemeCalendarSkeleton';
import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';

interface UnmatchedDataRow {
    updatedAt: string;
    name: string;
    prompt: string;
    socialAccounts: string[];
}

interface ContentThemeCalenderProps {
    data: UnmatchedDataRow[];
}

const ContentThemeCalendar: React.FC<ContentThemeCalenderProps> = ({ data }) => {

    const hasCampaigns = data.length > 0;
    const navigate = useNavigate();
    const { store: { status } } = useSocialStrategy(null);

    const navigateToCreateCampaign = () => {
        navigate('/social-strategy-engine/execution')
    }

    const EmptyState = ({ onCreateCampaign }) => (
        <div className="text-center py-5">
            <h5 className="text-muted mb-3">No campaigns found</h5>
            <p className="text-muted mb-4">Create your first campaign to see it on the calendar</p>
            <Button
                label="Create Campaign"
                variant="filled"
                color="primary"
                size="medium"
                onClick={onCreateCampaign}
            />
        </div>
    );
    
    return (
        <div className={styles.DataMatchingTable}>
        {!hasCampaigns ? (

            <EmptyState onCreateCampaign={navigateToCreateCampaign} />

        ) : (

            <SkeletonLoading loaded={status !== 'pending'} loader={<ContentThemeCalendarSkeleton rows={5}/>}>
                <table className={`w-full`}>
                    <thead>
                        <tr>
                            <th>Week</th>
                            <th>Theme</th>
                            <th>Primary Objective</th>
                            <th>Channel</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, index) => (
                            <tr key={index}>
                                <td>{moment(row.updatedAt)?.format("MMM D, YYYY")}</td>
                                <td>{row.name}</td>
                                <td className={styles.oneLineText}>{row.prompt}</td>
                                <td className='capitalize-first-letter'>{row.socialAccounts.join(', ')}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </SkeletonLoading>

        )}    
        </div>
    );
};

export default ContentThemeCalendar;