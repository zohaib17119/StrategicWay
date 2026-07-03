import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Col, Row, Table } from "react-bootstrap";
import { AppDispatch } from "src/store";
import { openJobsAction } from "src/store/apps/recruitment";
import Loading from "src/components/Loading";
import Heading from 'src/components/common/Heading';
import PaginationComponent from "src/components/Pagination";
import "./CareerSitePermission.css";
import { useCareerSite } from "src/hooks/form/useCareerSite";

const CareerSitePermission = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const store = useSelector((state: any) => state.recruitment);
  const { openJobs } = useSelector((state: any) => state.recruitment);
  const [currentPage, setCurrentPage] = useState(1);
  const pagePostsLimit = 10;
  const navigateAddJobApplication = (e) => {
    e?.preventDefault();
    navigate("/recruiting/addjobs");
  };
  useEffect(() => {
    dispatch(openJobsAction(currentPage));
  }, []);
  useEffect(() => {
    dispatch(openJobsAction(currentPage));
  }, [currentPage]);
  const { store: { careerSitePermission }, acceptPermissionOfCareerSite } = useCareerSite(null)
  const acceptPermission = async (data) => {
    acceptPermissionOfCareerSite(data)
  }
  return (
    <Loading
      loaded={store.status === "pending" ? false : true}
      loaderContainerClass=""
      loaderWrapperClass=""
    >
      <Row className="w-100 ps-3">
        <Col md={12} className="p-0">
          
            
          <Heading
            label="Permissions for edit your sites"
            variant="heading3"
            customClasses="graphik-reg"
          />
          <div className="jobs_table">
            <Table>
              <tr>
                <th>Site Name </th>
                <th>User</th>
                <th>Site permission </th>
                <th>Site domain </th>
                <th>Permission status </th>
                <th>Action</th>
              </tr>
              {careerSitePermission?.map((permssion, index) => {
                return (
                  <React.Fragment key={index + 1}>
                    <RenderPermissionInfo
                      permissionInfo={permssion}
                      acceptPermission={acceptPermission}
                    />
                  </React.Fragment>
                );
              })}
            </Table>
          </div>
          <div className="job_pagination mb-5">
            <PaginationComponent
              currentPage={currentPage}
              limit={pagePostsLimit}
              setCurrentPage={setCurrentPage}
              total={openJobs?.total || 10}
            />
          </div>
        </Col>
      </Row>
    </Loading>
  );
};

export default CareerSitePermission;

const RenderPermissionInfo = ({
  permissionInfo,
  acceptPermission
}) => {
  let siteName: string[]  = permissionInfo?.siteDomain.split('.')
  return (
    <tr>
      <td
        className="job_title cursor-pointer"
      >
        {siteName[0]}
      </td>
      <td
        className="job_title cursor-pointer"
      >
        {permissionInfo?.userId?.firstName} {permissionInfo?.userId?.lastName}
      </td>
      <td
        className="job_title cursor-pointer"
      >
        {permissionInfo?.permission}
      </td>
      <td
        className="job_title cursor-pointer"
      >
        {permissionInfo?.siteDomain}
      </td>
      <td
        className="job_title cursor-pointer"
      >
        {permissionInfo?.status}
      </td>
      <td
        className="job_title cursor-pointer"
      >
        <a className="permission_button" onClick={() => acceptPermission({
          permissionId: permissionInfo?._id,
          email: permissionInfo?.userId?.email,
          siteName: permissionInfo?.name,
          permissionStatus: permissionInfo?.status === 'VERIFIED' ? false: true
        })}>{permissionInfo?.status === 'VERIFIED' ? 'Deny' : "Accept"}</a>
      </td>
    </tr>
  );
};
