import { useEffect } from "react";
import Certificate from "./Certificate";
import { toast } from 'react-toastify';
import { Row, Col } from "react-bootstrap";
import { useCertificates } from "src/hooks/form/useCertificate";
import { useNavigate } from "react-router-dom";

import Styles from './styles.module.scss'
import Heading from 'src/components/common/Heading';
import SkeletonLoading from "src/components/SkeletonLoading";
import PageHeader from "src/components/PageHeader";
import { headersUser } from "src/config/navigation";

const Certifications = () => {
    const navigate = useNavigate();

    const { getCertificatesOfUser, store: { certificates, status } } = useCertificates(null);

    useEffect(() => {
        getCertificatesOfUser()
    }, [])

    const onCertificateClick = (certificate: any) => {
        if (certificate?.certificateQuizAnswer !== false && certificate?.certificateQuizAnswer[0]?.status !== "PASS") {
            toast.error("Attempt Quiz to get certificate", { theme: "dark", position: 'top-center', autoClose: 1000, delay: 100 });
            return;
        }
        navigate(`/certificate-detail/${certificate?._id}`)
    }

    return (
        <>
            <div>
                <Row>
                    <Col md={12}>
                        <PageHeader headers={headersUser} />
                    </Col>
                    {/* <Col md={6} className="d-flex">
                        <WorkspaceParticipants />
                    </Col> */}
                </Row>
                <Row >
                    <SkeletonLoading loaded={status === "pending" ? false : true} loader={<div className="dflexCenter  flex-column pt-5"> <h3>Loading...</h3></div>}>
                        {
                            certificates?.length ?
                                certificates?.map((certificate) => {
                                    return (
                                        <Col md={4} key={certificate._id}>
                                            <div className={`my-2 ${Styles.allCertificatesMain}`} >
                                                <Certificate data={certificate} onClick={() => onCertificateClick(certificate)} />
                                            </div>
                                        </Col>
                                    )
                                })
                                :
                                <Heading label="No Data Found" variant="heading3" />
                        }
                    </SkeletonLoading>
                </Row>
            </div>

        </>
    );
};

export default Certifications;
