import { useEffect, useState } from "react";
import { Table } from "react-bootstrap";
import Styles from "./styles.module.scss";
import { IoAdd, IoPlayOutline, IoReaderOutline } from "react-icons/io5";
import Button from "src/components/common/Button";
import { useNavigate } from "react-router-dom";
import { RiErrorWarningLine } from "react-icons/ri";
import { useCrm } from "src/hooks/form/useCrm";
import { dateFormatQA, getTimeFromDate } from "src/utils/date";
import CreateCall from "./Components/CreateCall";
import { FaTrashAlt } from "react-icons/fa";
import CommonModal from "src/components/Modals/CommonModal";
import Heading from "src/components/common/Heading";
import { useAuth } from "src/hooks/useAuth";
const delImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/deleteModalIcon.png'

const CallsTab = ({ contactInfo }) => {
  const navigate = useNavigate();
  const { user } = useAuth()

  const [showCreateCall, setShowCreateCall] = useState(false);
  const [SelectedCallForModal, setSelectedCallForModal] = useState(null);

  const {
    getCrmCallListById,
    deleteCrmCallById,
    store: { crmCallList, status },
  } = useCrm(null);

  useEffect(() => {
    if (!contactInfo?._id) return
    getCrmCallListById(contactInfo?._id);
  }, [contactInfo?._id]);


  const onDeleteCrmCall = () => {
    if (!SelectedCallForModal) return
    deleteCrmCallById(SelectedCallForModal).then(({ payload }) => {
      if (payload?.statusCode === "10000") {
        setSelectedCallForModal(null)
        getCrmCallListById(contactInfo?._id);
      }
    })
  }

  return (
    <>
      <div>
        {showCreateCall ? (
          <div className="mt-4">
            <CreateCall
              check={showCreateCall}
              setCheck={setShowCreateCall}
              contactInfo={contactInfo}
            />
          </div>
        ) : (
          <>
            <div className="dflexCenter justify-content-between">
              <p className="f20 graphik-medium mt-4 py-4">Calls</p>
              <div
                className={`d-flex justify-content-end ${Styles.createCallBtn}`}
              >
                {user?.business?.phone?.number ? (
                  <Button
                    label="Create"
                    icon={<IoAdd />}
                    color="hoverYellowBorder"
                    variant="outlined"
                    onClick={() => setShowCreateCall(!showCreateCall)}
                  />
                ) : (
                  <p
                    className="c-primary f20 graphik-reg cursor-pointer"
                    onClick={() => navigate("/setting/account-sync")}
                  >
                    <RiErrorWarningLine />
                    Sync Your Phone Number
                  </p>
                )}
              </div>
            </div>
            <div className={`${Styles.ScollableDiv} w-100`}>
              <Table className={`${Styles.table}`}>
                <thead>
                  <tr>
                    <th className={`c-gray graphik-reg-i py-3 ${Styles.alignLeft}`}>Date</th>
                    <th className={`c-gray graphik-reg-i py-3 ${Styles.alignLeft}`}>Time</th>
                    <th className="c-gray graphik-reg-i py-3">Duration</th>
                    <th className="c-gray graphik-reg-i py-3">Recording</th>
                    <th className="c-gray graphik-reg-i py-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {crmCallList.length > 0 ? (
                    crmCallList?.map((item, index) => (
                      <tr key={index}>
                        <td className={`graphik-reg py-3 ${Styles.alignLeft}`}>
                          {dateFormatQA(item.datetime)}
                        </td>
                        <td className={`graphik-reg py-3 ${Styles.alignLeft}`}>
                          {getTimeFromDate(item?.datetime)}
                        </td>
                        <td className={`graphik-reg py-3 ${item?.duration == "pending" ? 'c-red' : item?.duration == "upcoming" ? 'c-primary' : 'c-black'}`}>
                          {item?.duration ? item?.duration : 'Not Available'}
                        </td>
                        <td className="graphik-reg py-3">
                          <div className="dflexCenter gap-4">
                            {item?.recording ?
                              (
                                <div className="dflexCenter gap-2 c-primary" onClick={() => navigate(`/call-center/${item?._id}?source=crm`)}>
                                  <span>
                                    <IoPlayOutline />
                                  </span>
                                  <span>Listen</span>
                                  {/* <span className="oneline-text">{item?.recording}</span> */}
                                </div>
                              )
                              :
                              (
                                <div className="dflexCenter gap-2 c-red">
                                  <span>
                                    <IoPlayOutline />
                                  </span>
                                  <span>Not Found</span>
                                </div>
                              )
                            }
                            {item?.recordingTranscript ?
                              (
                                <div className="dflexCenter gap-2 c-primary" onClick={() => navigate(`/call-center/${item?._id}?source=crm`)}>
                                  <span>
                                    <IoReaderOutline />
                                  </span>
                                  <span>Read</span>
                                  {/* <span className="oneline-text">{item?.recordingTranscript}</span> */}
                                </div>
                              )
                              :
                              (
                                <div className="dflexCenter gap-2 c-red">
                                  <span>
                                    <IoReaderOutline />
                                  </span>
                                  <span>Not Found</span>
                                </div>
                              )
                            }
                          </div>
                        </td>
                        <td className={`graphik-reg py-3 ${Styles.alignLeft}`}>
                          <span className="onhover-c-red" onClick={() => setSelectedCallForModal(item?._id)}><FaTrashAlt /></span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={3} className="text-center py-3 c-seconday">
                        No data found
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </div>
          </>
        )}
      </div>

      <CommonModal
        show={SelectedCallForModal?.length}
        setShow={(e) => setSelectedCallForModal(null)}
        Component={
          <>
            <div className='text-center'>
              <img fetchPriority="high" decoding="async"loading="lazy" src={delImg} alt="Delete Icon" />
              <br />
              <Heading label='Are you Sure?' variant='heading2' />
              <p className='f16 graphik-reg my-2'>You are deleting a Call</p>
              <p className={`f16 graphik-reg my-2 ${Styles.warning}`}>
                All data will be deleted and cannot be undone. Do you still want to continue?
              </p>
              <Button
                label='Delete Call'
                onClick={onDeleteCrmCall}
                variant='secondary' size='large' customClasses='mt-2'
                isLoading={status === "pending"}
                disable={status === "pending"}
              />
              <Button
                label='Cancel'
                onClick={() => setSelectedCallForModal(null)}
                variant='outlined' color='black' size='large' customClasses='mt-2'
                disable={status === "pending"}
              />
            </div>
          </>
        }
        backdrop="static"
      />
    </>
  );
};

export default CallsTab;