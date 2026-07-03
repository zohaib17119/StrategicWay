import { useEffect, useState } from 'react'
import { Tab, Tabs } from 'react-bootstrap'
import Heading from 'src/components/common/Heading'
import Overview from './Overview'
import Insights from './Insights'
import Employees from './Employees'
import Actions from './Actions'
import { useLocation, useSearchParams } from 'react-router-dom'
import { useRobiAi } from 'src/hooks/useRobiAi'
import { capitalizeUppercaseSentence } from 'src/utils/text'
import Loading from "src/components/Loading";

const Engagement = () => {
    const location = useLocation();
    const [params] = useSearchParams();
    const domain = params.get("domain");
    const [defaultActiveKey, setDefaultActiveKey] = useState("overview");
    const { selectedOrganization, SelectedOrganizationLoading, FetchSingleOrganizationDetail, } = useRobiAi()

    useEffect(() => {
        if (location?.state) {
            setDefaultActiveKey(location?.state)
        }
    }, [location?.state])

    const handleMoreOption = (key) => {
        setDefaultActiveKey(key);
    };

    useEffect(() => {
        if (!domain?.length) return
        FetchSingleOrganizationDetail(domain)
    }, [domain])
    return (
        <>
            <Loading
                loaded={!SelectedOrganizationLoading}
                loaderContainerClass="loaderContainerStyle"
                loaderWrapperClass=""
            >

                <div>
                    <div className="my-5">
                        <Heading
                            label={"Engagement"}
                            variant="heading1"
                            className="graphik-medium" />
                    </div>
                    {Object.keys(selectedOrganization).length ?
                        <>
                            <div>
                                <Heading
                                    label={capitalizeUppercaseSentence(selectedOrganization?.name)}
                                    variant="heading1"
                                    className="graphik-medium f28"
                                    color='secondary' />
                            </div>
                            <div className='mt-5'>
                                <Tabs
                                    defaultActiveKey={defaultActiveKey}
                                    transition={false}
                                    activeKey={defaultActiveKey}
                                    id="noanim-tab-example"
                                    className="engagement-Navigation-Tab"
                                    onSelect={(key) => handleMoreOption(key)}
                                >
                                    <Tab eventKey="overview" title="Overview">
                                        <Overview organization={selectedOrganization} />
                                    </Tab>
                                    <Tab eventKey="insights" title="Insights">
                                        <Insights organization={selectedOrganization} />
                                    </Tab>
                                    <Tab eventKey="employees" title="Employees">
                                        <Employees />
                                    </Tab>
                                    <Tab eventKey="actions" title="Actions">
                                        <Actions />
                                    </Tab>
                                </Tabs>
                            </div>
                        </>
                        : <div className='d-flex justify-content-center align-items-center' style={{ height: "calc(100vh - 400px)" }}>No Organization Has Been Selected Yet. Please Select An Organization First.</div>}
                </div>
            </Loading>

        </>
    )
}
export default Engagement