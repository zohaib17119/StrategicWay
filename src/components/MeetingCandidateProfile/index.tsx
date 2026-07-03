import React from "react";
import moment from "moment";
import Styles from "./styles.module.scss";
import RenderAvatar from "../common/RenderAvatar";

const index = ({ candidateInfo }) => {
  const startTime = new Date(candidateInfo?.fromTime)?.getTime();
  const endTime = new Date(candidateInfo?.toTime)?.getTime();
  const convertedFromTime = new Date(startTime - 5 * 60 * 60 * 1000);
  const convertedToTime = new Date(endTime - 5 * 60 * 60 * 1000);
  return (
    <div className={`${Styles.Profile_main} my-3`}>
              <React.Fragment>
              <div className={`${Styles.profile_header} gap-3 d-flex mb-3`}>
                    <div className="profile_user_image">
                    <RenderAvatar
                        varaint="round"
                        size="small"
                        name={candidateInfo?.data?.name}
                        backgroundColor={"gray"}
                    />
                </div>
                <div className={`${Styles.profile_user}`}>
                    <h3>{candidateInfo?.data?.name}</h3>
                    <span>{candidateInfo?.data?.email}</span>                               
                </div>
                </div>
                <div className={`${Styles.profile_inner}`}>
                  <div className="profile_lable">
                    <span>Company</span>
                  </div>
                  <div className={`${Styles.profile_description}`}>
                    <span>{candidateInfo?.data?.name}</span>
                  </div>
                </div>
                <div className={`${Styles.profile_inner}`}>
                  <div className={`${Styles.profile_lable}`}>
                    <span>Meeting Date</span>
                  </div>
                  <div className={`${Styles.profile_description}`}>
                    <span>{moment(candidateInfo?.fromTime).format("MM-DD-YYYY")}</span>
                  </div>
                </div>
                <div className={`${Styles.profile_inner}`}>
                  <div className={`${Styles.profile_lable}`}>
                    <span>Meeting Time</span>
                  </div>
                  <div className={`${Styles.profile_description}`}>
                    <span>{moment(convertedFromTime).format("h:mm a")}{" "}to{" "}{moment(convertedToTime).format("h:mm a")}</span>
                  </div>
                </div>
                <div className={`${Styles.profile_inner}`}>
                  <div className={`${Styles.profile_lable}`}>
                    <span>Email</span>
                  </div>
                  <div className={`${Styles.profile_description}`}>
                    <span>{candidateInfo?.data?.email}</span>
                  </div>
                </div>
                <div className={`${Styles.profile_inner}`}>
                  <div className={`${Styles.profile_lable}`}>
                    <span>Phone-Number</span>
                  </div>
                  <div className={`${Styles.profile_description}`}>
                    <span>{candidateInfo?.data?.phoneNumber}</span>
                  </div>
                </div>
                  {
                    candidateInfo?.data?.products?.length > 0 ? (
                      <div className={`${Styles.profile_inner} ${Styles.products}`}>
                        <div className={`${Styles.profile_lable}`}>
                          <span>Product</span>
                        </div>
                        <div className={Styles.profile_description}>
                          <span>
                              {candidateInfo?.data?.products?.map((product) => {
                              return(
                                      <p> {product?.name}</p>
                                  )
                              })
                          }</span>
                        </div>
                      </div>
                    ) : null
                  }
                
              </React.Fragment>
    </div>
  );
};

export default index;
