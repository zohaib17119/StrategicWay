import { Col, Row } from "react-bootstrap";
import ChannelStrategyCard from "src/components/ChannelStrategyCard";
import Styles from "./styles.module.scss"
import { useSocialStrategy } from "src/hooks/form/useSocialStrategy";
import { useEffect } from "react";
import ChannelStrategyCardSkeleton from "src/components/SkeltonLoaders/ChannelStrategyCardSkeleton";

const ChannelStrategy = () => {
    const { fetchConnectedSocialAccounts, store: { socialAccountConnections, status } } = useSocialStrategy(null);

    useEffect(() => {
        fetchConnectedSocialAccounts();
    }, [])

    // Function to get connected platforms from the socialAccountConnections object
    const getConnectedPlatforms = () => {
        if (!socialAccountConnections) return [];
        
        const platforms = ['facebook', 'instagram', 'linkedin', 'tiktok', 'youtube', 'threads', 'twitter', 'pinterest'];
        const connectedPlatforms = [];

        platforms.forEach(platform => {
            const platformData = socialAccountConnections[platform];
            // Check if platform is connected (has access_token)
            if (platformData) {
                connectedPlatforms.push({
                    platform: platform,
                    ...platformData,
                    // Map platform names for display
                    displayName: platform === 'linkedin' ? 'LinkedIn' : 
                               platform === 'facebook' ? 'Facebook' :
                               platform === 'instagram' ? 'Instagram' :
                               platform === 'tiktok' ? 'TikTok' :
                               platform === 'youtube' ? 'YouTube' :
                               platform === 'threads' ? 'Threads' :
                               platform === 'twitter' ? 'X' :
                               platform === 'pinterest' ? 'Pinterest' :
                               platform.charAt(0).toUpperCase() + platform.slice(1)
                });
            }
        });

        return connectedPlatforms;
    };

    const connectedPlatforms = getConnectedPlatforms();

    return (
        <div>
            <div className={Styles.MainHeading}>Channel Strategy</div>
            <Row className="my-2">
                {status === 'pending' ? (
                    <ChannelStrategyCardSkeleton count={6} />
                ) : connectedPlatforms.length > 0 ? (
                        <div className={`d-flex flex-wrap gap-3 w-100`}>
                            {
                                connectedPlatforms.map((platformData) => (
                                    <div key={platformData.platform} className={`${Styles.channelCardBoxMain}`}>
                                        <ChannelStrategyCard data={platformData} />
                                    </div>
                                ))
                            }
                        </div>
                ) : (
                    <Col sm="12">
                        <div className="text-center py-4">
                            <p className="text-muted">No connected social accounts found</p>
                        </div>
                    </Col>
                )}
            </Row>
        </div>
    )
}

export default ChannelStrategy;