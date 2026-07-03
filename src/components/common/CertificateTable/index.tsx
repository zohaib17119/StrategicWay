import { Row, Col, Table } from "react-bootstrap";
import Styles from "./styles.module.scss";
import { HiOutlineSortDescending } from "react-icons/hi";
import { useCertificates } from "src/hooks/form/useCertificate";
import Button from 'src/components/common/Button'
import { dateFormat } from "src/utils/date";
import Heading from "../Heading";

const CertificateTable = ({ certificates }: any) => {
  const { sendCertificate } = useCertificates(null);

  const sendCertficate = (id: string) => {
    sendCertificate(id, { sent: true })
  }
  
  return (
    <>
      <Row>
        <Col md={12}>
          <div className={Styles.scrollableTable}>
            {certificates && certificates.length > 0 ? (
              <Table className={Styles.tableBox}>
                <thead>
                  <tr>
                    <th>
                      Name <HiOutlineSortDescending />
                    </th>
                    <th>
                      Course Title <HiOutlineSortDescending />
                    </th>
                    <th>
                      Start Date <HiOutlineSortDescending />
                    </th>
                    <th>
                      End Date <HiOutlineSortDescending />
                    </th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {certificates.map((certificate) => (
                    <tr key={certificate._id}>
                      <td>{certificate?.user?.firstName} {certificate?.user?.lastName}</td>
                      <td>{certificate?.course?.title}</td>
                      <td>{dateFormat(certificate?.startDate)}</td>
                      <td>{certificate?.endDate ? dateFormat(certificate?.endDate) : 'N/A'}</td>
                      <td className={`${Styles.status} ${certificate.status === 'COMPLETE' ? 'c-primary' : 'c-yellow'}`}>{certificate.status}</td>
                      <td>
                        <Button
                          label={`${certificate?.sent ? 'Certificate Sent' : 'Send Certificate'}`}
                          onClick={() => sendCertficate(certificate._id)}
                          disable={certificate.sent ? true : false}
                          color={`${certificate.sent ? 'gray' : 'primary'}`}
                          variant={`${certificate.sent ?  "outlined" : ''}`}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            ) : (
              <Heading label="No Data Found" variant="heading3"  />
            )}
          </div>
        </Col>
      </Row>
    </>
  );
};

export default CertificateTable;
