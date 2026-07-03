import { Modal } from 'react-bootstrap'
import Styles from './styles.module.scss'
import Heading from 'src/components/common/Heading';
import { useState, useEffect } from 'react';
import Button from 'src/components/common/Button';
import { useSocialStrategy } from 'src/hooks/form/useSocialStrategy';
import moment from 'moment';
import SkeletonLoading from 'src/components/SkeletonLoading';
import SocialMediaCampaignCardSkeleton from 'src/components/SkeltonLoaders/SocialMediaCampaignCardSkeleton';
import { IoMdAdd } from 'react-icons/io';

interface ConnectSocialCampaignsModalProps {
    opendia: boolean;
    handleClosedia: () => void;
    onConnect?: (selectedCampaigns: any[]) => void;
    alreadyConnectedCampaigns?: any[];
    okrId?: string;
}

const ConnectSocialCampaignsModal = ({ 
    opendia, 
    handleClosedia, 
    onConnect,
    alreadyConnectedCampaigns = [],
    okrId
}: ConnectSocialCampaignsModalProps) => {
    const {getAllPerformanceGoals, updateSocialCampaignDetail, store: { socialCampagins, status } } = useSocialStrategy(null);
    const [selectedCampaigns, setSelectedCampaigns] = useState<any[]>([]);
    const [isConnecting, setIsConnecting] = useState(false);

    // Filter out already connected campaigns and only show executed campaigns
    const availableCampaigns = socialCampagins?.filter((campaign: any) => 
        campaign.isExecuted && 
        !alreadyConnectedCampaigns.some((connected: any) => connected._id === campaign._id)
    ) || [];

    useEffect(() => {
        if (!opendia) {
            setSelectedCampaigns([]);
        }
    }, [opendia]);

    const handleCampaignSelect = (campaign: any) => {
        setSelectedCampaigns(prev => {
            const isAlreadySelected = prev.some(selected => selected._id === campaign._id);
            if (isAlreadySelected) {
                return prev.filter(selected => selected._id !== campaign._id);
            } else {
                return [...prev, campaign];
            }
        });
    };

    const handleConnect = async () => {
        if (selectedCampaigns.length === 0) return;
        const body = {
            name: selectedCampaigns[0]?.name,
            performanceGoalId: okrId,
            images: selectedCampaigns[0]?.images,
            videos: selectedCampaigns[0]?.videos,
            documents: selectedCampaigns[0]?.documents,
            gmb: selectedCampaigns[0]?.gmb
        }

        try {
            setIsConnecting(true);
            if (onConnect) {
                await updateSocialCampaignDetail(selectedCampaigns[0]._id,body);
            }
            getAllPerformanceGoals({ page: 1, limit: 40 });
            handleClose();
        } catch (error) {
            console.error('Error connecting campaigns:', error);
        } finally {
            setIsConnecting(false);
        }
    };

    const handleClose = () => {
        setSelectedCampaigns([]);
        handleClosedia();
    };

    const isCampaignSelected = (campaign: any) => {
        return selectedCampaigns.some(selected => selected._id === campaign._id);
    };

    return (
        <Modal
            centered
            show={opendia}
            onHide={handleClose}
            dialogClassName={Styles.responsiveModal}
        >
            <Modal.Header className={`pb-0`} closeButton>
                <Heading label="Connect Social Campaigns" variant="heading3" className={Styles.modalTitle} />
            </Modal.Header>
            <Modal.Body className={`${Styles.modalBody} px-4`} style={{ maxHeight: '500px', overflowY: 'auto' }}>
                <SkeletonLoading 
                    loaded={status !== "pending"} 
                    loader={<SocialMediaCampaignCardSkeleton count={2} />}
                >
                    {availableCampaigns.length > 0 ? (
                        <div className="d-flex flex-column gap-3">
                            {availableCampaigns.map((campaign: any) => (
                                <div 
                                    key={campaign._id} 
                                    className={`${Styles.alignTheDiv} p-3 border rounded ${
                                        isCampaignSelected(campaign) ? 'border-gray bg-light' : 'border-light'
                                    }`}
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => handleCampaignSelect(campaign)}
                                >
                                    <div className="d-flex flex-column">
                                        <div className="d-flex align-items-center gap-2 mb-1">
                                            <span className="c-primary graphik-reg">
                                                {campaign.status || 'ACTIVE'}
                                            </span>
                                        </div>
                                        <h6 className="mb-1 fw-medium">
                                            {campaign.name || "Untitled Campaign"}
                                        </h6>
                                        <small className="text-muted graphik-reg">
                                            {campaign.createdAt ? 
                                                moment(campaign.createdAt).format("MMM DD, YYYY [at] h:mm A") : 
                                                "No date available"
                                            }
                                        </small>
                                    </div>
                                    
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="d-flex gap-3 text-center">
                                            <div>
                                                <span className="fw-medium">-- imp</span>
                                            </div>
                                            <div>
                                                <span className="fw-medium">-- users</span>
                                            </div>
                                            <div>
                                                <span className="fw-medium">-- clicks</span>
                                            </div>
                                        </div>
                                        
                                        <Button
                                            label={isCampaignSelected(campaign) ? "Selected" : "Connect Campaign"}
                                            variant={isCampaignSelected(campaign) ? "primary" : "outlined"}
                                            customClasses='connectCampaignButton'
                                            icon={<IoMdAdd />}
                                            iconLocation='before'
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleCampaignSelect(campaign);
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-5">
                            <p className="text-muted mb-0">
                                {status === "pending" ? "Loading campaigns..." : "No available campaigns to connect"}
                            </p>
                            {status !== "pending" && (
                                <small className="text-muted">
                                    Only executed campaigns that aren't already connected can be selected.
                                </small>
                            )}
                        </div>
                    )}
                </SkeletonLoading>
            </Modal.Body>
            
            {selectedCampaigns.length > 0 && (
                <div className="px-4 py-2 bg-light border-top">
                    <small className="text-muted">
                        {selectedCampaigns.length} campaign{selectedCampaigns.length !== 1 ? 's' : ''} selected
                    </small>
                </div>
            )}
            
            <Modal.Footer className={Styles.modalFooter}>
                <Button 
                    label="Cancel"
                    variant="outlined" 
                    onClick={handleClose}
                    disabled={isConnecting}
                />
                <Button  
                    onClick={handleConnect}
                    disabled={selectedCampaigns.length === 0 || isConnecting}
                    label={isConnecting ? 'Connecting...' : `Connect ${selectedCampaigns.length > 0 ? `(${selectedCampaigns.length})` : ''}`}
                />
            </Modal.Footer>
        </Modal>
    )
}

export default ConnectSocialCampaignsModal;