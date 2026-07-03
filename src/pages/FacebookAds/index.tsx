import React, { useEffect } from 'react';
import { useSocialStrategy } from "src/hooks/form/useSocialStrategy";
import AdsAnalytics from './AdsAnalytics';

const FacebookAdsPage: React.FC = () => {
    // Access the social connection state to check if Facebook is connected
    const { fetchConnectedSocialAccounts, store: { socialAccountConnections } } = useSocialStrategy(null);
    
    useEffect(() => {
        fetchConnectedSocialAccounts();
    }, []);

    // Check if Facebook is connected (backend now handles the token via SocialStrategy)
    const isFacebookConnected = !!socialAccountConnections?.facebook?.access_token;

    if (!isFacebookConnected) {
        return (
            <div className="flex flex-col items-center justify-center h-64 bg-white rounded shadow p-6 text-center">
                <h2 className="text-xl font-bold mb-2 text-gray-800">Facebook Account Not Connected</h2>
                <p className="text-gray-600 mb-4">Please connect your Facebook account in Account Settings to view Ads.</p>
                {/* Could add a link to Account Sync here */}
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <AdsAnalytics />
        </div>
    );
};

export default FacebookAdsPage;
