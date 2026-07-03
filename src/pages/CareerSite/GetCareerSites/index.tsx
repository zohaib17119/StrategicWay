import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Col, Row, Table } from "react-bootstrap";
import { AppDispatch } from "src/store";
import { openJobsAction } from "src/store/apps/recruitment";
import Loading from "src/components/Loading";
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'
import PaginationComponent from "src/components/Pagination";
import "./Jobs.css";
import { useCareerSite } from "src/hooks/form/useCareerSite";
import { useAuth } from "src/hooks/useAuth";
import { toast } from "react-toastify";
import { AiOutlineCopy } from "react-icons/ai";

const GetCareerSites = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { store: { careerSites } } = useCareerSite(null)
  const store = useSelector((state: any) => state.recruitment);
  const { openJobs } = useSelector((state: any) => state.recruitment);
  const [currentPage, setCurrentPage] = useState(1);
  const pagePostsLimit = 10;
  useEffect(() => {
    dispatch(openJobsAction(currentPage));
  }, []);
  useEffect(() => {
    dispatch(openJobsAction(currentPage));
  }, [currentPage]);
    const { user } = useAuth();


  return (
    // @ts-ignore
    <Loading loaded={store.status === "pending" ? false : true}>
      <Row className="w-100 px-3">
        <Col md={12}>
          <div>
            <Heading
              label="Created Sites"
              variant="heading3"
              customClasses="graphik-reg"
            />
            {/* @ts-ignore */}
            {user?.roleId && user?.roleId?.code == 'ADMIN' ? <Button label="Create New Site" onClick={() => navigate("/career/careersite/templates-list")} /> : null}
          </div>

          <div className="jobs_table">
            <Table>
              <tr>
                <th>Sites </th>
                <th>Sites URL</th>
                <th>Action</th>
                <th>Status</th>
                {/* @ts-ignore */}
                {user?.roleId && user?.roleId?.code != 'ADMIN' ? <th>Permission Request</th> : null}
              </tr>
              {careerSites.length > 0 ? careerSites?.map((site, index) => {
                
                return (
                  <React.Fragment key={index + 1}>
                    <RenderJobsInfo
                      site={site}
                      // @ts-ignore
                      isAdmin={user?.roleId && user?.roleId?.code != 'ADMIN' ? true : false}
                    />
                  </React.Fragment>
                );
              }) : (
                <tr>
                  <td colSpan={3}>
                    <div style={{ width: '100%', textAlign: 'center' }}>
                      You Have No Sites.
                    </div>
                  </td>
                </tr>
              )}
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

export default GetCareerSites;

const RenderJobsInfo = ({
  site,
  isAdmin
}) => {
  const { addPermission, getSSOLinkHook } = useCareerSite(null)
  const [loading, setLoading] = useState(false)
  const onSubmitPermissionRequest = async () => {
    if (!site.sendRequest) {
      setLoading(true)
      await addPermission({
        siteName: site.site_name,
        templateId: String(site.template_id),
        siteDomain: String(site.site_domain),
        domainPrefix: String(site.site_business_info.business_name)
      })
      setLoading(false)
    } else {
      alert('Request Sended Before.')
    }
  }

  const [editButtonLoader, setEditButtonLoader] = useState(false)

  const onEditHandler = async () => {
    if (!editButtonLoader) {
      setEditButtonLoader(true)
      await getSSOLinkHook({ siteName: site.site_name })
      setEditButtonLoader(false)
    }
  }

  const copyJobUrl = async (e, jobUrl) => {
    e?.preventDefault();
    try {
      await navigator.clipboard.writeText(jobUrl);
      toast.success("Career site link copied to clipboard");
    } catch (err) {
      toast.error("Failed to copy");
    }
  };

  return (
    <tr>
      <td
        className="job_title cursor-pointer "
      >
        <div className="image-container">
          <img fetchPriority="high" decoding="async"loading="lazy" src={site.thumbnail_url} className="site_image" />
          <div>
            <p>{site.site_domain ?? site?.site_business_info?.business_name}</p>
            <p style={{ color: 'grey', fontSize: '70%' }}>{site.publish_status != 'PUBLISHED' ? 'Site Not Published' : ' Site Published'}</p>
          </div>
        </div>
      </td>
      <td
        className="job_other cursor-pointer c-primary"
        onClick={(e) =>
          copyJobUrl(
            e,
            site.site_domain ?? site?.canonical_url
          )
        }
      >
        {`${window.location.origin?.slice(0, 3)}......`}
        <span>
          <AiOutlineCopy />
        </span>
      </td>
      <td className="job_other">
        <div className="site_action">
          {site.havePermission ? (<a target="_blank" style={{cursor: 'pointer'}}onClick={onEditHandler}>Edit {editButtonLoader ? 'getting...' : ''}</a>) : <span style={{ color: 'grey' }}>No permission to edit</span>}
          <a href={site.overview_site_url} target="_blank">Overview</a>
          <a href={site.preview_site_url} target="_blank">Preview</a>
        </div>
      </td>
      <td className="job_other">
        {site.havePermission ? (
          <a className="site_status_button">{site.publish_status != 'PUBLISHED' ? 'Unpublished' : 'Published'}</a>
        ) : (
          <a className="site_status_button">{site.publish_status != 'PUBLISHED' ? 'Unpublished (No Permission)' : 'Published (No Permission)'}</a>
        )}
      </td>
      {isAdmin ? (
        <td>
          {site.havePermission ? (
            <a className="site_status_button" >Permission Granted</a>
          ) : (
            <a className="permission_button" onClick={onSubmitPermissionRequest}>{site.sendRequest ? 'Request Sent' : `Send Request ${loading ? "LOADING..." : ""}`}</a>
          )}
        </td>
      ) : null}
    </tr >
  );
};
