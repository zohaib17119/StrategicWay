import Heading from "src/components/common/Heading"
import Styles from "./styles.module.scss"
import ReconciliationByServiceGraph from "src/components/Graphs/ReconciliationByServiceCard"
const sampleData = [
    { name: "X-Ray", count: 7000, count1: 2500 },
    { name: "CTA", count: 7500, count1: 2000 },
    { name: "PET", count: 7200, count1: 2300 },
    { name: "Mammography", count: 7600, count1: 2100 },
    { name: "Tomography", count: 7300, count1: 2400 },
    { name: "CT", count: 7700, count1: 2200 },
    { name: "MR", count: 7400, count1: 2500 },
    { name: "Nuclear", count: 7800, count1: 2300 },
    { name: "Screening", count: 7500, count1: 2400 },
    { name: "CT", count: 7900, count1: 2200 },
    { name: "US", count: 7600, count1: 2500 },
    { name: "Ultrasound", count: 8000, count1: 2300 },
    { name: "Diagnostics", count: 7700, count1: 2400 },
];
const ReconciliationServiceGraph = () => {

    return (
        <>
            <div className="MarginTopwhenIsResponsive d-flex flex-column gap-2 bg-transparent h-100">
                <div className={Styles.scorecardGraphBox}>
                    <div className={`dflexCenter w-100 ${Styles.addPadding}`}>

                        <div className={Styles.scorecardContent}>
                            <div className="dflexCenter gap-2 py-2 px-3 justify-content-between">
                                <Heading label="Reconciliation Status by Service Type" variant="heading3" />
                                <div >

                                    <div style={{ display: 'flex', alignItems: 'center' }}>
                                        <div style={{ width: '10px', height: '10px', backgroundColor: '#2394AE', borderRadius: '50%' }}></div>
                                        <span style={{ marginLeft: '5px' }}>Completed</span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', marginRight: '15px' }}>
                                        <div style={{ width: '10px', height: '10px', backgroundColor: '#F5A41D', borderRadius: '50%' }}></div>
                                        <span style={{ marginLeft: '5px' }}>Pending</span>
                                    </div>
                                </div>
                            </div>
                            <ReconciliationByServiceGraph height={350} data={sampleData} />
                            {/* </SkeletonLoading> */}
                        </div>
                    </div>
                </div>
            </div>

        </>

    )
}

export default ReconciliationServiceGraph