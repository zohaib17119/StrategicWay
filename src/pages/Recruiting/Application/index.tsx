import { useState } from "react";
import "./Application.css";
import Paper from "@mui/material/Paper";
import InputBase from "@mui/material/InputBase";
import Divider from "@mui/material/Divider";
import { Link } from "react-router-dom";
import { Pagination } from "react-pagination-bar"
import { MdSearch } from "react-icons/md"; // Material Design (filled look)

const image = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/campaign/p-1.png'
const index = () => {
  const Application_data = [
    {
      sort_name: "AS",
      name: "Annable Summers",
      job_title: "Software Devloper",
      date_submited: "08-08-2022",
      Status: "Interviewed",
    },
    {
      sort_name: "AS",
      name: "Annable Summers",
      job_title: "Software Devloper",
      date_submited: "08-08-2022",
      Status: "Interviewed",
    },
    {
      sort_name: "AS",
      name: "Annable Summers",
      job_title: "Software Devloper",
      date_submited: "08-08-2022",
      Status: "Interviewed",
    },
    {
      sort_name: "AS",
      name: "Annable Summers",
      job_title: "Software Devloper",
      date_submited: "08-08-2022",
      Status: "Interviewed",
    },
    {
      sort_name: "AS",
      name: "Annable Summers",
      job_title: "Software Devloper",
      date_submited: "08-08-2022",
      Status: "Applied",
    },
    {
      sort_name: "AS",
      name: "Annable Summers",
      job_title: "Software Devloper",
      date_submited: "08-08-2022",
      Status: "Applied",
    },
    {
      sort_name: "AS",
      name: "Annable Summers",
      job_title: "Software Devloper",
      date_submited: "08-08-2022",
      Status: "Hired",
    },
    {
      sort_name: "AS",
      name: "Annable Summers",
      job_title: "Software Devloper",
      date_submited: "08-08-2022",
      Status: "Rejected",
    },
    {
      sort_name: "HS",
      name: "Annable Summers",
      job_title: "Software Devloper",
      date_submited: "08-08-2022",
      Status: "Interviewed",
    },
    {
      sort_name: "AS",
      name: "Annable Summers",
      job_title: "Software Devloper",
      date_submited: "08-08-2022",
      Status: "Interviewed",
    },
    {
      sort_name: "AS",
      name: "Annable Summers",
      job_title: "Software Devloper",
      date_submited: "08-08-2022",
      Status: "Interviewed",
    },
    {
      sort_name: "AS",
      name: "Annable Summers",
      job_title: "Software Devloper",
      date_submited: "08-08-2022",
      Status: "Interviewed",
    },
    {
      sort_name: "AS",
      name: "Annable Summers",
      job_title: "Software Devloper",
      date_submited: "08-08-2022",
      Status: "Applied",
    },
    {
      sort_name: "AS",
      name: "Annable Summers",
      job_title: "Software Devloper",
      date_submited: "08-08-2022",
      Status: "Applied",
    },
    {
      sort_name: "AS",
      name: "Annable Summers",
      job_title: "Software Devloper",
      date_submited: "08-08-2022",
      Status: "Hired",
    },
    {
      sort_name: "AS",
      name: "Annable Summers",
      job_title: "Software Devloper",
      date_submited: "08-08-2022",
      Status: "Rejected",
    },
  ];

  const Devloper_data = [
    {
      fild: "softwere devloper",
      image: "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/user2",
      name: "Steve Harris",
    },
    {
      fild: "softwere devloper",
      image: "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/user2.jpg",
      name: "Steve Harris",
    },
    {
      fild: "softwere devloper",
      image: "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/user2.jpg",
      name: "Steve Harris",
    },
    {
      fild: "softwere devloper",
      image: "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/user2.jpg",
      name: "Steve Harris",
    },
    {
      fild: "softwere devloper",
      image: "../https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/user2.jpg",
      name: "Steve Harris",
    },
  ];
  const [currentPage, setCurrentPage] = useState(1);
  const pagePostsLimit = 8;
  return (
    <>
      <div className="application_main_wrapper">
        <div className="application_inner_wrapper">
          <div className="job_Applications">
            <div className="add_application_btn">
              <Link to="/recruiting/addapplication">
                <button>Add Application +</button>
              </Link>
            </div>
            <div className="application_header">
              <h5>Job Applications</h5>
            </div>
            {/* ===================================Jobs_table css include in jobs.css============================================================================= */}
            <div className="jobs_table">
              <table>
                <tr>
                  <th></th>
                  <th>Name</th>
                  <th>Job Title</th>
                  <th>Date Submitted</th>
                  <th>Status</th>
                </tr>

                {Application_data.slice((currentPage - 1) * pagePostsLimit, currentPage * pagePostsLimit).map((e) => {
                  return (
                    <>
                      <tr>
                        <td>
                          <div className="Application_div">
                            {e.sort_name}
                          </div>
                        </td>
                        <td className="job_title">
                          <Link to="/recruiting/applicationdetail">
                            {e.name}
                          </Link>
                        </td>
                        <td className="j_ob">{e.job_title}</td>
                        <td className="j_ob">{e.date_submited}</td>
                        {e.Status == "Interviewed" ? (
                          <td className="application_status">
                            <div
                              className="app_status_div"
                              style={{ backgroundColor: "#f5a41d" }}
                            ></div>
                            {e.Status}
                          </td>
                        ) : null}
                        {e.Status == "Applied" ? (
                          <td className="application_status">
                            <div
                              className="app_status_div"
                              style={{ backgroundColor: "black" }}
                            ></div>
                            {e.Status}
                          </td>
                        ) : null}
                        {e.Status == "Hired" ? (
                          <td className="application_status">
                            <div
                              className="app_status_div"
                              style={{ backgroundColor: "#2394ae" }}
                            ></div>
                            {e.Status}
                          </td>
                        ) : null}
                        {e.Status == "Rejected" ? (
                          <td className="application_status">
                            <div
                              className="app_status_div"
                              style={{ backgroundColor: "#c01922" }}
                            ></div>
                            {e.Status}
                          </td>
                        ) : null}
                      </tr>
                    </>
                  );
                })}
              </table>

              <div className="job_pagination">
                <Pagination
                  currentPage={currentPage}
                  itemsPerPage={pagePostsLimit}
                  onPageChange={(pageNumber) => setCurrentPage(pageNumber)}
                  totalItems={Application_data.length}
                  pageNeighbours={0}
                  prevLabel='Page'
                  nextLabel={`of ${(Application_data.length / pagePostsLimit).toFixed()}`}
                  startLabel="<"
                  endLabel=">"
                />
              </div>
            </div>
          </div>
          <div className="recommended_candidates">
            <div className="recommended_inner_wrapper">
              <div className="recommended_header">
                <div className="recommrnded_search">
                  <Paper
                    component="form"
                    sx={{
                      p: "2px 4px",
                      display: "flex",
                      alignItems: "center",
                      width: "100%",
                      height: "40px",
                    }}
                  >
                    <InputBase
                      sx={{ ml: 1, flex: 1 }}
                      placeholder="Search current employees"
                      inputProps={{ "aria-label": "Search a Campaigns" }}
                    />
                    {/* <IconButton
                  type="button"
                  sx={{ p: "8px" }}
                  aria-label="search"
                > */}
                    <MdSearch />
                    {/* </IconButton> */}
                    <Divider
                      sx={{ height: 28, m: 0.5 }}
                      orientation="vertical"
                    />
                  </Paper>
                </div>
                <div className="recommended_title">
                  <h4>Recommended Candidates</h4>
                </div>
                <div className="filter_sort">
                  <select>
                    <option value="">Filter</option>
                  </select>
                  <select>
                    <option value="">Sort</option>
                  </select>
                </div>
              </div>

              <div className="recommended_card_container">
                {Devloper_data.map((e) => {
                  return (
                    <div className="recommended_card">
                      <div className="r_card_header">
                        <p>{e.fild}</p>
                      </div>
                      <div className="recommended_user">
                        <div className="devloper_image">
                          <img fetchPriority="high" decoding="async"loading="lazy" src={image} alt="" />
                        </div>
                        <div className="devloper_name">
                          <h4>

                            {e.name}
                          </h4>
                          <span>View Profile</span>
                        </div>
                        <div className="devloper_apply">
                          <button>Invite to Apply</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>


            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default index
