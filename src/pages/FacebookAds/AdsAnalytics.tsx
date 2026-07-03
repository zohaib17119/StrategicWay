import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { getAdAccounts, getAdAccountInsights, getAdCampaigns } from 'src/utils/FacebookAdsFunc';
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button';
import CreateCampaign from './CreateCampaign';
import CampaignManager from './CampaignManager';
import './AdsAnalytics.css';

type TabType = 'insights' | 'strategy' | 'execution';

const AdsAnalytics: React.FC = () => {
    const [activeTab, setActiveTab] = useState<TabType>('insights');
    const [adAccounts, setAdAccounts] = useState<any[]>([]);
    const [selectedAccount, setSelectedAccount] = useState<any>(null);
    const [insights, setInsights] = useState<any>(null);
    const [campaigns, setCampaigns] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [view, setView] = useState<'list' | 'create' | 'manage'>('list');
    const [managedCampaignId, setManagedCampaignId] = useState<string | null>(null);
    const [pendingCampaignData, setPendingCampaignData] = useState<any>(null);

    useEffect(() => {
        fetchAdAccounts();
    }, []);

    const fetchAdAccounts = async () => {
        setLoading(true);
        try {
            const accounts = await getAdAccounts();
            console.log("accounts", accounts);
            setAdAccounts(accounts);
            if (accounts.length > 0) {
                const activeAccount = accounts.find((acc: any) => acc.account_status === 1) || accounts[0];
                handleAccountSelect(activeAccount);
            }
        } catch (error) {
            toast.error("Failed to fetch Ad Accounts");
        } finally {
            setLoading(false);
        }
    };

    const handleAccountSelect = async (account: any) => {
        setSelectedAccount(account);
        setInsights(null);
        setCampaigns([]);
        
        try {
            const insightsData = await getAdAccountInsights(account.id);
            console.log("insightsData", insightsData);
            if (insightsData && insightsData.length > 0) {
                setInsights(insightsData[0]);
            }

            const campaignsData = await getAdCampaigns(account.id);
            console.log("campaignsData", campaignsData);
            setCampaigns(campaignsData);

        } catch (error) {
            toast.error("Failed to fetch account details");
        }
    };

    const handleCampaignCreated = (campaignId: string) => {
        toast.success('Campaign created successfully!');
        setManagedCampaignId(campaignId);
        setPendingCampaignData(null);
        setView('manage');
        // Refresh campaigns list in background
        if (selectedAccount) {
            getAdCampaigns(selectedAccount.id).then(setCampaigns);
        }
    };

    const handleNextStep = (campaignData: any) => {
        setPendingCampaignData(campaignData);
        setManagedCampaignId(null); // No ID yet
        setView('manage');
    };

    return (
        <div className="ads-container">
            {/* Header */}
            <div className="ads-header">
                <Heading label="Social Strategy Engine" variant="heading1" className="ads-title" />
                <div className="ads-controls">
                    {adAccounts.length > 0 && selectedAccount && (
                         <div className="account-selector-wrapper">
                            <span className="account-label">Account:</span>
                            <select 
                                className="account-select"
                                value={selectedAccount.id}
                                onChange={(e) => {
                                    const acc = adAccounts.find(a => a.id === e.target.value);
                                    if(acc) handleAccountSelect(acc);
                                }}
                            >
                                {adAccounts.map(acc => (
                                    <option key={acc.id} value={acc.id}>{acc.name}</option>
                                ))}
                            </select>
                         </div>
                    )}
                    <Button label="Sync Data" onClick={fetchAdAccounts} size="small" variant="outline" />
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="ads-tabs-container">
                <div className="ads-tabs-wrapper">
                    <TabButton 
                        label="Insights" 
                        isActive={activeTab === 'insights'} 
                        onClick={() => {
                            setActiveTab('insights');
                            setView('list');
                        }} 
                    />
                    <TabButton 
                        label="Strategy" 
                        isActive={activeTab === 'strategy'} 
                        onClick={() => {
                            setActiveTab('strategy');
                            setView('list');
                        }} 
                    />
                    <TabButton 
                        label="Execution" 
                        isActive={activeTab === 'execution'} 
                        onClick={() => {
                            setActiveTab('execution');
                            setView('list');
                        }} 
                    />
                </div>
            </div>

            {loading ? (
                <div className="loading-state">Loading data...</div>
            ) : !selectedAccount ? (
                <div className="loading-state">No active ad account selected.</div>
            ) : (
                <div>
                    {activeTab === 'insights' && (
                        <>
                            {/* Performance Overview */}
                            <div className="ads-section">
                                <h3 className="section-title">Performance Overview</h3>
                                <div className="metrics-grid">
                                    <MetricCard 
                                        label="Impressions" 
                                        value={insights?.impressions || 0} 
                                    />
                                    <MetricCard 
                                        label="Reach" 
                                        value={insights?.reach || 0} 
                                    />
                                    <MetricCard 
                                        label="Clicks" 
                                        value={insights?.clicks || 0} 
                                    />
                                    <MetricCard 
                                        label="Total Spend" 
                                        value={insights?.spend || 0} 
                                        prefix={selectedAccount.currency === 'USD' ? '$' : selectedAccount.currency + ' '}
                                    />
                                </div>
                            </div>
                            
                            {/* Charts */}
                            <div className="charts-grid">
                                <div className="chart-card">
                                     <h4 className="chart-title">Traffic Sources</h4>
                                     <div className="donut-placeholder">
                                         <div className="donut-center-text">
                                             <div className="donut-value">{Number(insights?.clicks || 0).toLocaleString()}</div>
                                             <div className="donut-label">Clicks</div>
                                         </div>
                                     </div>
                                </div>
                                <div className="chart-card">
                                     <h4 className="chart-title">Engagement by Platform</h4>
                                     <div style={{ color: '#ccc', fontSize: '14px' }}>
                                         Chart Visualization Placeholder
                                     </div>
                                </div>
                            </div>
                        </>
                    )}

                    {activeTab === 'execution' && (
                        <div>
                            {view === 'create' ? (
                                <CreateCampaign 
                                    adAccountId={selectedAccount.id}
                                    onCancel={() => setView('list')}
                                    onNext={handleNextStep}
                                    onSuccess={handleCampaignCreated}
                                />
                            ) : view === 'manage' ? (
                                <CampaignManager 
                                    campaignId={managedCampaignId || ''}
                                    initialCampaignData={pendingCampaignData}
                                    adAccountId={selectedAccount.id}
                                    onBack={() => setView('list')}
                                />
                            ) : (
                                <>
                                    <div className="ads-header">
                                        <h3 className="section-title">Campaigns</h3>
                                        <button 
                                            className="create-btn"
                                            onClick={() => setView('create')}
                                        >
                                            + Create New
                                        </button>
                                    </div>
                                    
                                    <div className="campaigns-container">
                                        <table className="campaigns-table">
                                            <thead>
                                                <tr>
                                                    <th>Campaign Name</th>
                                                    <th>Status</th>
                                                    <th>Objective</th>
                                                    <th>Buying Type</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {campaigns.map(campaign => (
                                                    <tr key={campaign.id} onClick={() => {
                                                        setManagedCampaignId(campaign.id);
                                                        setView('manage');
                                                    }} style={{ cursor: 'pointer' }}>
                                                        <td>{campaign.name}</td>
                                                        <td>
                                                            <StatusBadge status={campaign.status} />
                                                        </td>
                                                        <td>{campaign.objective}</td>
                                                        <td>{campaign.buying_type}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                        {campaigns.length === 0 && (
                                            <div className="loading-state">
                                                No campaigns found. Start creating one!
                                            </div>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    )}

                    {activeTab === 'strategy' && (
                        <div className="chart-card" style={{ borderStyle: 'dashed', backgroundColor: '#f9fafb' }}>
                             <h3 className="section-title" style={{ color: '#9ca3af' }}>Strategy Planner</h3>
                             <p style={{ color: '#9ca3af' }}>Coming soon in Phase 3</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

const TabButton = ({ label, isActive, onClick }: { label: string, isActive: boolean, onClick: () => void }) => (
    <button 
        onClick={onClick}
        className={`tab-button ${isActive ? 'active' : ''}`}
    >
        {label}
    </button>
);

const MetricCard = ({ label, value, prefix = '' }: { label: string, value: string | number, prefix?: string }) => (
    <div className="metric-card">
        <div className="metric-label">{label}</div>
        <div className="metric-value">
             {prefix}{Number(value).toLocaleString()}
        </div>
    </div>
);

const StatusBadge = ({ status }: { status: string }) => {
    let className = 'status-badge status-archived';
    if (status === 'ACTIVE') className = 'status-badge status-active';
    if (status === 'PAUSED') className = 'status-badge status-paused';
    
    return (
        <span className={className}>
            {status}
        </span>
    );
};

export default AdsAnalytics;
