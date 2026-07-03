import Heading from "src/components/common/Heading";

const EmployerBrandAuditPdf = ({ answer }) => {

    return (
        <div className="audit-container">
            {answer.map((answers) => (
                <>
                    <Heading className=' mx-auto text-start mb-1' label={answers?.heading} variant="heading5" />
                    <div style={{ display: 'flex', justifyContent: 'space-around', flexDirection: 'column' }}>
                        <div className="options-left d-flex">
                            {answers?.options?.map((option) => {
                                return (
                                    <div key={option._id}>
                                        <p className='f9 mx-1 d-flex graphik-med'>{option?.subHeading}</p>
                                        {option.subOptions?.map((sub: any) => {
                                            if (!sub?.isChecked) return
                                            return (
                                                <ul className='mx-1 graphik-reg f9  d-flex' key={sub._id}>
                                                    <li style={{ listStyle: 'disc' }}> {sub.value}</li>
                                                </ul>
                                            )
                                        })}
                                    </div>
                                )
                            })}
                        </div>
                        <hr style={{ color: 'gray' }} />
                    </div>
                </>
            ))}
        </div >
    );
};

export default EmployerBrandAuditPdf;
