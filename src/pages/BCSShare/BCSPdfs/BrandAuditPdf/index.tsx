import Heading from "src/components/common/Heading";

const BrandAuditPdf = ({ answer }) => {

    return (
        <div className="audit-container">
            {/* <Heading label={"Brand Audit"} variant="heading7" /> */}

            {answer?.map((answers) => (
                <>
                    <Heading className=' mx-auto text-start mb-1' label={answers?.heading} variant="heading5" />
                    <div style={{ display: 'flex', justifyContent: 'space-around', flexDirection: 'column' }}>
                        <div className="options-left d-flex">
                            <div key={answers._id}>
                                <p className='f14 mx-1 d-flex graphik-med'>{answers?.description?.text}</p>
                                <p className='f14 mx-1 d-flex graphik-med'>{answers?.description?.answer}</p>
                            </div>
                        </div>
                        <hr style={{ color: 'gray' }} />
                    </div>
                </>
            ))}
        </div>
    );
};

export default BrandAuditPdf;
