import { Tab, Tabs } from "react-bootstrap";
import BrandAssetsTabComp from "./Components/innerTabs/BrandAssetsTab";
import PerformanceOverview from "./Tabs/PerformanceOverview";
import ChannelStrategy from "./Tabs/ChannelStrategy";
import ContentCalendar from "./Tabs/ContentCalendar";
import { useState } from "react";

const Strategy = () => {
    const [activeTab, setActiveTab] = useState("PerformanceGoals");

    const handleTabChange = (tabKey) => {
        setActiveTab(tabKey);
    };

    const navigateToContentCalendar = () => {
        setActiveTab("ContentCalender");
    };

    return (
        <Tabs
            id="strategy-tabs"
            defaultActiveKey={"PerformanceGoals"}
            className={`social-strategy-Tab mt-3 mb-4`}
            activeKey={activeTab}
            onSelect={handleTabChange}
        >
             <Tab eventKey="PerformanceGoals" title="Performance Goals">
                <PerformanceOverview onNavigateToCalendar={navigateToContentCalendar} />
            </Tab>
            <Tab eventKey="ChannelStrategy" title="Channel Strategy" ><ChannelStrategy /></Tab>
            <Tab eventKey="ContentCalender" title="Content Calender" ><ContentCalendar /></Tab>
            <Tab eventKey="BrandAssets" title="Brand Assets" ><BrandAssetsTabComp /></Tab>
        </Tabs>
    )
}

export default Strategy;