import Styles from "./styles.module.scss";
import moment from "moment";
import { useState } from "react";
import { MdExpandLess, MdExpandMore } from "react-icons/md";
import Heading from "src/components/common/Heading";
import { Dropdown } from "react-bootstrap";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import ConnectSocialCampaignsModal from "../Modals/ConnectSocialCampaignsModal";
import { useNavigate } from "react-router-dom";

interface IOkRProgressCardProps {
    data: any;
    onCampaignsConnect?: (okrId: string, campaigns: any[]) => Promise<void>;
}

function OKRProgressCard({ data, onCampaignsConnect }: IOkRProgressCardProps) {
    const [expandedOKR, setExpandedOKR] = useState(false);
    const [showConnectModal, setShowConnectModal] = useState(false);
    const navigate = useNavigate();
    
    // Function to get color based on percentage
    const getProgressColor = (percentage: number): string => {
        if(percentage <= 0) return "#DBDBDB"; // Gray for 0% or invalid values
        if (percentage <= 25) return "#BF161F"; // Red
        if (percentage <= 50) return "#F5A41D"; // Orange/Yellow
        if (percentage <= 75) return "#1E70A0"; // Blue
        if (percentage <= 100) return "#2394AE"; // Teal
        return "#DBDBDB";
    };

    const getProgressStatus = (percentage: number): string => {
        if (percentage <= 0) return "Not Started";
        if (percentage <= 25) return "Started";
        if (percentage <= 50) return "In Progress";
        if (percentage < 100) return "Almost Done";
        return "Completed";
    };

    // Calculate main progress percentage
    const mainProgressPercentage =
        data?.progress ??
        (data?.tasks?.length > 0
            ? Number(
                (
                    data.tasks.reduce(
                        (sum: number, task: any) => sum + (task.percentage || 0),
                        0
                    ) / data.tasks.length
                ).toFixed(2)
            )
            : 0);

    // ✅ Get status dynamically
    const progressStatus = getProgressStatus(mainProgressPercentage);


    const handleConnectCampaigns = async (selectedCampaigns: any[]) => {
        try {
            if (onCampaignsConnect && data?._id) {
                await onCampaignsConnect(data._id, selectedCampaigns);
            }
        } catch (error) {
            console.error('Error connecting campaigns:', error);
        }
    };
    const NoDataState = () => (
            <div className={Styles.NoDataWrapper}>
                <div className={Styles.NoDataContent}>
                    <div className={Styles.NoDataIcon}>📊</div>
                    <h4 className={Styles.NoDataTitle}>No Performance Goals Found</h4>
                    <p className={Styles.NoDataText}>
                        You haven't set up any performance goals yet. Create your first goal to start tracking your progress and measuring success.
                    </p>
                </div>
            </div>
        );
        const hasData = data && Object.keys(data).length > 0;
    return (
        <>
            {!hasData ? (
                <NoDataState />
            ) : (
                <div className={Styles.OKRCardMainWrapper}>

                    <div className="d-flex justify-content-between">
                        <div className={Styles.Status}>{data?.status}</div>
                        <div className={`${Styles.RightdropDowns}`}>
                            <div className="mb-2">
                                <Dropdown className={`${Styles.dots}`} onClick={(e) => e.stopPropagation()}>
                                    <Dropdown.Toggle className={Styles.dotIcon}>
                                        <HiOutlineDotsHorizontal />
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu className={Styles.dropdownMenu}>
                                        <Dropdown.Item onClick={() => navigate(`/goaldetails?id=${data._id}`)}>
                                            View
                                        </Dropdown.Item>
                                        <Dropdown.Item onClick={() => navigate(`/goaldetails?id=${data._id}`)}>
                                            Edit
                                        </Dropdown.Item>
                                        {/* <Dropdown.Item>
                                            Block
                                        </Dropdown.Item> */}
                                    </Dropdown.Menu>
                                </Dropdown>
                            </div>
                        </div>
                    </div>
                    <Heading className={Styles.Title} label={data?.title} />
                    <div className={Styles.dueDateRow}>
                        <div className={Styles.DueDate}>Due {moment(data?.dueDate)?.format("MMM D, YYYY")}</div>
                        <div className={Styles.TaskProgress}>{mainProgressPercentage}% <span>{progressStatus}</span></div>
                    </div>
                    <div className={`d-flex align-items-center mb-2 ${Styles.taskProgressMain}`}>
                        <div className={`${Styles.taskProgressbar}`}>
                            <div className={Styles.ProgressBar}>
                                <div 
                                    className={Styles.ProgressBarDone} 
                                    style={{
                                        backgroundColor: getProgressColor(mainProgressPercentage),
                                        width: `${mainProgressPercentage}%`
                                    }}
                                ></div>
                            </div>
                        </div>
                    </div>
                    <div className="d-flex justify-content-center">
                        <div className="f30 c-primary cursor-pointer" onClick={() => setExpandedOKR(!expandedOKR)}>
                            {expandedOKR ? <MdExpandLess /> : <MdExpandMore />}
                        </div>
                    </div>

                    {expandedOKR && <hr className="c-gray mb-3 mt-2" />}

                    {
                        expandedOKR && <div className="my-1">
                            <div className={Styles.metricsBlock}>
                                <Heading className="mb-2" variant="heading4" label="Key Results:" />

                                {data?.tasks?.map((kr: any, idx: number) => (
                                    <div key={idx} className={Styles.krRow}>
                                        <div className="d-flex align-items-start gap-2">
                                            <span
                                                className={Styles.krDot}
                                                style={{ backgroundColor: getProgressColor(kr.percentage || 0) }}
                                            />
                                            <span className={Styles.krLabel}>{kr.title}</span>
                                        </div>

                                        <div className="d-flex align-items-center gap-2">
                                            <span className={Styles.krPct}>{kr.percentage || 0}%</span>
                                            <div className={Styles.krBarWrap}>
                                                <div
                                                    className={Styles.krBarFill}
                                                    style={{ 
                                                        width: `${kr.percentage || 0}%`, 
                                                        backgroundColor: getProgressColor(kr.percentage || 0) 
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                <h6 className="graphik-medium mt-3 mb-2">Connected Social Campaigns:</h6>
                                <div className="d-flex flex-wrap gap-0">
                                    {data?.campaigns?.map((c, i) => (
                                        <button key={i} className={Styles.campaignPill}>
                                            {c?.name}
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        className={'c-primary f14 graphik-reg'}
                                        onClick={() => setShowConnectModal(true)}
                                    >
                                        + Connect Campaign
                                    </button>
                                </div>
                            </div>
                        </div>
                    }
                </div >
            )}

            {/* Connect Campaigns Modal */}
            <ConnectSocialCampaignsModal
                opendia={showConnectModal}
                handleClosedia={() => setShowConnectModal(false)}
                onConnect={handleConnectCampaigns}
                alreadyConnectedCampaigns={data?.campaigns || []}
                okrId={data?._id}
            />
        </>
    );
}

export default OKRProgressCard;