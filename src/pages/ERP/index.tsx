import { useState } from 'react';
import Heading from 'src/components/common/Heading';
import RobiDataAnalyze from '../Admin/AdminHome/Components/RobiAnalyze';
import ExportBtn from './Components/ExportBtn';
import ReportWidgets from './Components/ReportWidgets';
import PaygapTable from './Components/PaygapTable';
import Styles from './style.module.scss';
import OverViewCard from './Components/ScoreCard/OverViewCard';
import SalesChart from './Components/SalesChart';
import CallAttributionSource from './Components/CallAttributionSourcePieChart';
import global from "src/global.module.scss";
import AverageWorksHrGraph from './Components/AverageWorksHrGraph';

const widgetsData = [
    { title: 'Annual Revenue', value: '$1.2B' },
    { title: 'Gross Margin', value: '25.3%' },
    { title: 'Performance', value: '90.8%' },
    { title: 'Productivity', value: '78.9%' },
    { title: 'Turnover Rate', value: '14.7%' },
];

const AnalyticsData = [
    { title: 'Potential Pay Gap', value: '$11k' },
    { title: 'Average Male Pay', value: '$84.3k' },
    { title: 'Average Female Pay', value: '$81.3k' },
    { title: 'New Hire Salary', value: '$55.5k' },
    { title: 'New Hires', value: '6' },
];

const paygapData = [
    { name: 'John Doe', gender: 'Male', hours: 40, actualSalary: '$80k', potentialPayGap: '$5k' },
    { name: 'Jane Smith', gender: 'Female', hours: 38, actualSalary: '$75k', potentialPayGap: '$4k' },
    { name: 'Alice Johnson', gender: 'Female', hours: 40, actualSalary: '$85k', potentialPayGap: '$6k' },
    { name: 'Bob Brown', gender: 'Male', hours: 42, actualSalary: '$90k', potentialPayGap: '$7k' },
    { name: 'Charlie Davis', gender: 'Male', hours: 36, actualSalary: '$70k', potentialPayGap: '$3k' },
    { name: 'Diana Evans', gender: 'Female', hours: 40, actualSalary: '$78k', potentialPayGap: '$4k' },
    { name: 'Ethan Foster', gender: 'Male', hours: 38, actualSalary: '$82k', potentialPayGap: '$5k' },
    { name: 'Fiona Green', gender: 'Female', hours: 40, actualSalary: '$76k', potentialPayGap: '$3k' },
    { name: 'George Harris', gender: 'Male', hours: 40, actualSalary: '$88k', potentialPayGap: '$6k' },
    { name: 'Hannah White', gender: 'Female', hours: 37, actualSalary: '$74k', potentialPayGap: '$3k' },
];

const grossSalesData = {
    labels: ['Product 1', 'Product 2', 'Product 3', 'Product 4', 'Product 5', 'Product 6'],
    data: [8500, 4000, 9000, 7000, 5000, 6000],
    backgroundColor: '#2394AE',
    yAxisTitle: 'Money in thousand dollars',
    minValue: 2000,
    maxValue: 10000,
    stepSize: 2000,
};

const annualSalaryData = {
    labels: ['Group 1', 'Group 2', 'Group 3', 'Group 4', 'Group 5', 'Group 6'],
    data: [40000, 20000, 60000, 120000, 80000, 100000],
    backgroundColors: ['#213748', '#1E70A0', '#2394AE', '#213748', '#2394AE', '#1E70A0'],
    yAxisTitle: 'Annual Salary in dollars',
    minValue: 0,
    maxValue: 120000,
    stepSize: 20000,
};
const productStatistics = {
    data: {
      pieChart: {
        product1: {
          name: "Product 1",
          count: 40
        },
        product2: {
          name: "Product 2",
          count: 60
        },
      }
    }
  };

const ErpDashboard = () => {
    const [show, setShow] = useState(false);
    
    return (
        <>
            <div className="row">
                <Heading label='Enterprise Resource Planning' variant='heading2' customClasses='mt-4' />
                <div className={`my-2`}>
                    <div className="row justify-content-end">
                        <div className="col-3">
                            <ExportBtn />
                        </div>
                    </div>
                    <RobiDataAnalyze />
                </div>
            </div>
            <div className={`${Styles.flexWrap} row my-4`}>
                <ReportWidgets widgets={widgetsData} />
            </div>
            <div className="row">
                <div className={Styles.chartBox}>
                    <h3>Gross Sales</h3>
                    <div className="d-flex justify-content-center">
                        <SalesChart
                            labels={grossSalesData.labels}
                            data={grossSalesData.data}
                            backgroundColor={grossSalesData.backgroundColor}
                            yAxisTitle={grossSalesData.yAxisTitle}
                            minValue={grossSalesData.minValue}
                            maxValue={grossSalesData.maxValue}
                            stepSize={grossSalesData.stepSize}
                        />
                    </div>
                </div>
            </div>
            <div className={`row p-0 m-0 mt-4`}>
                <div className={`${global.cardboxshadowqa} col-md-6`}>
                    <CallAttributionSource
                    productStatistics={productStatistics}
                    tittle = "Revenue by Product"
                />
                </div>
                <div className={`col-md-6`} >
                    <AverageWorksHrGraph show={show} setShow={setShow} />
                </div>
            </div>

            <div className={`${Styles.flexWrap} row my-4`}>
                <ReportWidgets widgets={AnalyticsData} />
            </div>
            <div className="row my-4">
                <PaygapTable data={paygapData} />
            </div>
            <div className="row">
                <div className={Styles.chartBox}>
                    <h3>Annual Salary</h3>
                    <div className="d-flex justify-content-center">
                        <SalesChart
                            labels={annualSalaryData.labels}
                            data={annualSalaryData.data}
                            backgroundColor={annualSalaryData.backgroundColors}
                            yAxisTitle={annualSalaryData.yAxisTitle}
                            minValue={annualSalaryData.minValue}
                            maxValue={annualSalaryData.maxValue}
                            stepSize={annualSalaryData.stepSize}
                        />
                    </div>
                </div>
            </div>
            <div className="row">
                <OverViewCard show={show} setShow={setShow} />
            </div>
        </>
    );
};

export default ErpDashboard;