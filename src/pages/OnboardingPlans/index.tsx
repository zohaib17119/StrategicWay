import { useEffect, useState } from 'react';
import { Tabs, Tab, Row } from 'react-bootstrap';
import StanderdPlans from './Components/StanderdPlans/StanderdPlans';
import RobiPlans from './Components/RobiPlans/RobiPlans';
import TopModules from './Components/TopModules/TopModules';
import Styles from './Components/styles.module.scss';
import Heading from 'src/components/common/Heading';
import { monthlyPackages, annualPackages } from 'src/constants/OnboardingPlans/OnboardingPlans'
import { useBusiness } from 'src/hooks/form/useBusiness';
import Button from 'src/components/common/Button';
import { domainConfig } from 'src/hooks/useDomainConfig';

const PlansContainer = () => {
  const { getAllUserAddons,store: { userAddons, status } } = useBusiness(null);
  
  useEffect(() => {
    getAllUserAddons();
  }, []);
  
  const [key, setKey] = useState('monthly');
  const BuyPackage = () =>{ window.open('https://www.stretegic.ai/', '_blank', 'noopener,noreferrer'); }

  return (
    <div className='container-fluid px-5'>
      <div className="row px-5">
        <div className='px-4 py-3 rounded-lg align-items-center	mt-4 d-flex justify-content-between' style={{backgroundColor:"var(--Light-blue-bg)",borderRadius:"10px"}}> 
          <div className='w-75'>
            <p className='graphik-reg f16'>Empower Your Teams with Robi by upgrading to drive strategies, strengthen engagement, and boost revenue—bringing alignment, efficiency, and growth at the speed of voice.</p>
          </div>
          <div>
              <Button
                type="button"
                variant="filled"
                label="Upgrade Plan"
                className="f14 graphik-medium"
                customClasses="c-white"
                onClick = {()=>{BuyPackage()}}
              />
          </div>
        </div>
        <div className={`${Styles.mainHeading} my-5`}>
          <div className="row justify-content-center">
            <div className="col-md-6 ">
              <div className={Styles.firstHeading}>
                <Heading
                  label={`${domainConfig.brandName} Core Platform Access Plans`}
                  variant="heading1"
                  className="f40 graphik-reg text-center" />
              </div>
              <div className={Styles.secondHeading}>
                <Heading
                  label="Transform Robi’s Insights into Action with Our Core Platform"
                  variant="heading4"
                  className="f22 graphik-reg text-center" />
              </div>
            </div>
            <div className="col-md-9">
              <div className={Styles.thirdHeading}>
                <Heading
                  label={`Robi’s insights are only the beginning—${domainConfig.brandName}’s Core Platform enables you to turn Robi’s strategic recommendations into actionable, measurable results across your organization.`}
                  variant="heading4"
                  className="f22  graphik-reg text-center" />
              </div>
            </div>
          </div>



        </div>
        <div className="planMain">
          <Tabs
            id="controlled-tab-example"
            activeKey={key}
            onSelect={(k) => setKey(k)}
            className="toggle-tabs"
          >
            <Tab eventKey="monthly" title="Monthly">
              <Row className='mt-4'>
                <StanderdPlans data={monthlyPackages?.[0]} />

              </Row>
              <Row>
                <TopModules data={userAddons} status={status} />
              </Row>
              <Row className='d-flex align-items-center mt-4 mb-5 '>
                <RobiPlans data={monthlyPackages?.[1]} />
              </Row>

            </Tab>
            <Tab eventKey="annual" title="Annual">
              <Row className='mt-4'>
                <StanderdPlans data={annualPackages?.[0]} />
              </Row>
              <Row>
                <TopModules data={userAddons} status={status} />
              </Row>
              <Row className='d-flex align-items-center mt-4 mb-5'>
                <RobiPlans data={annualPackages?.[1]} />
              </Row>
            </Tab>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default PlansContainer;