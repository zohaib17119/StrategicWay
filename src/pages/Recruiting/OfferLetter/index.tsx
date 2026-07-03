import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Col, Row, Spinner, Table } from "react-bootstrap";
import PaginationComponent from "src/components/Pagination";
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'
import { userAllOfferLetter } from "src/store/apps/recruitment";
import { AppDispatch } from "src/store";
import "./offerletter.css";
import { useAuth } from "src/hooks/useAuth";
import SearchComponent from "src/components/SearchComponent";

const OfferLetter = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { offerLetters } = useSelector((state: any) => state.recruitment);
  const [currentPage, setCurrentPage] = useState(1);
  const pagePostsLimit = 10;
  const handleAddjob = (e) => {
    e?.preventDefault();
    navigate("/recruiting/offer-letter-new");
  };
  const navigateOfferDetail = (e, offerLetterId) => {
    e?.preventDefault();
    navigate(`/recruiting/offer-letter-detail/${offerLetterId}`);
  };
  useEffect(() => {
    dispatch(userAllOfferLetter(currentPage));
  }, []);
  useEffect(() => {
    dispatch(userAllOfferLetter(currentPage));
  }, [currentPage]);
  const { permission, user } = useAuth();

  return (
    <Row className="w-100 px-3">
      <Col md={5} lg={3} className="my-3 addJobBtn">
        {permission['recruitmentAdmin'] ? (
          <Button
            variant="filled"
            label="Add Offer Letter +"
            color="primary"
            size="medium"
            type="button"
            customClasses="addCustomHeightAndWidth"
            onClick={handleAddjob}
          />) : null}
      </Col>
      <Col md={12}>
        <Row>
          <Col md={4} className="my-3 d-flex SearchComponent">
            <Heading
              label="Files"
              variant="heading3"
              customClasses="f28 graphik-medium"
            />
          </Col>
          <Col md={8} className="wc_search">
            <div className="AdjustTheWidthOfSearchOfferLetter" >
              <SearchComponent
                placeholder="Search Files"
                icon={true}
                variant="search1"
                endPoint="/recruitment/offerletter/search"
                searchField="applicant"
                redirectUrl="/recruiting/offerletter-detail"
                customClasses="searchForAddAJob"
              />
            </div>
          </Col>
        </Row>
        <div className="offerLetterTable">
          <Table>
            <thead>
              <tr>
                <th>Jobs</th>
                <th>Applicant</th>
                <th>Job Type</th>
              </tr>
            </thead>
            {offerLetters ? (
              <tbody>
                {offerLetters?.offerLetters?.length > 0 ? (
                  offerLetters?.offerLetters?.map((offerLetterInfo, index) => {
                    return (
                      <tr key={index + 1}>
                        <td
                          className="OfferLetter_Applicant_Name cursor-pointer"
                          onClick={(e) =>
                            navigateOfferDetail(e, offerLetterInfo?._id)
                          }
                        >
                          {offerLetterInfo?.jobId?.jobTitle}
                        </td>
                        <td
                          className="OfferLetter_Entities cursor-pointer"
                          onClick={(e) =>
                            navigateOfferDetail(e, offerLetterInfo?._id)
                          }
                        >
                          {offerLetterInfo?.applicantId?.applicantName}
                        </td>
                        <td
                          className="OfferLetter_Entities cursor-pointer"
                          onClick={(e) =>
                            navigateOfferDetail(e, offerLetterInfo?._id)
                          }
                        >
                          {offerLetterInfo?.jobId?.jobType}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <th colSpan={5} className="text-center c-gray">
                      No Data Found
                    </th>
                  </tr>
                )}
              </tbody>
            ) : (
              <td colSpan={6} className="text-center JobsFindLoader">
                <Spinner animation="border" role="status" variant="secondary">
                  <span className="visually-hidden">Loading...</span>
                </Spinner>
              </td>
            )}
          </Table>
        </div>
        <div className="job_pagination mb-5">
          <PaginationComponent
            currentPage={currentPage}
            limit={pagePostsLimit}
            setCurrentPage={setCurrentPage}
            total={offerLetters?.total || 10}
          />
        </div>
      </Col>
    </Row>
  );
};
export default OfferLetter;
