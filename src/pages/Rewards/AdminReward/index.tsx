//@ts-nocheck
import { Col, Row } from "react-bootstrap";
import { useState, useEffect, lazy } from "react";
import BalanceCard from "src/components/common/BalanceCard";
import Button from 'src/components/common/Button'
import RecentTransaction from "src/components/common/RecentTransaction";
import Styles from "./styles.module.scss";
import TextFieldQa from "src/components/common/TextFieldQa";
import global from "src/global.module.scss";
import Search from "src/components/common/Search";
import { AiOutlineInfoCircle } from "react-icons/ai";
import AddRecipientModal from "src/components/AddRecipientModal";
const cardImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/video8.png";
import { BsPersonPlus } from "react-icons/bs";
import SuccessfulTransactionModal from "src/components/SuccessfulTransactionPopup";
import RewardInfoModal from "src/components/RewardInfoModal";
const ControlledRadioGroup = lazy(() => import("src/components/common/Form/ControlledRadioGroup"));
import { useExample } from "src/hooks/form/useExample";
import Can from "src/components/Can";
import PageHeader from "src/components/PageHeader";
import WorkspaceParticipants from "src/components/WorkspaceParticipants";
import { roles } from "src/constants/roles";
import { headersAdmin } from "src/config/navigation";
import RewardsServices from "src/Services/rewards.service";
import SearchAndSelectUserInput from "src/components/SearchAndSelectUserInput";
import TransactionServices from "src/Services/transaction.service";
import { toast } from "react-toastify";
import RewardCardFilter from "src/components/RewardCardFilter";
import RewardCardList from "src/components/RewardCardList";
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));;
import { HiMiniXMark } from "react-icons/hi2";
import { overflow } from "html2canvas/dist/types/css/property-descriptors/overflow";
import globalStyles from "src/global.module.scss";
import { GoMoveToTop } from "react-icons/go";
import { useRef } from "react";
import { HiOutlineUserAdd } from "react-icons/hi";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { useAuth } from "src/hooks/useAuth";
import { useSelector } from "react-redux";
import Heading from 'src/components/common/Heading';
import set from "lodash/set";
import Loading from "src/components/Loading";
import SkeletonLoading from "src/components/SkeletonLoading";
import WorkspaceAvatarsLoader from "src/components/SkeltonLoaders/WorkspaceUsersLoader";
import RewardSendSkeletonLoader from "src/components/SkeltonLoaders/RewardSendSkeletonLoader";
import { useSearch } from "src/hooks/form/useSearch";
import { useAppSelector } from "src/store";

const AdminReward = () => {
  const {
    form: { control },
  } = useExample(null);

  const { resetSearchResult } = useSearch()


  const [allUsers, setAllUsers] = useState([]);
  const [SelectedForInviteUsers, setSelectedForInviteUsers] = useState([]);
  const [invitedUserRole, setInvitedUserRole] = useState("");
  const { inviteWorkspaceMember, } = useWorkspace();
  const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);
  const [ShowInviteOption, setShowInviteOption] = useState(false);
  const userList = useAppSelector((state) => state.auth.userList);

  const [ShowAddRecipientModal, setAddRecipientModal] = useState(false);
  const [ShowSuccessfulTransactionModal, setSuccessfulTransactionModal] =
    useState(false);
  const [ShowRewardInfoModal, setRewardInfoModal] = useState(false);
  const [giftCards, setGiftCards] = useState();
  const [brands, setBrands] = useState();
  const [pointsToSend, setPointsToSend] = useState(0);
  const [message, setMessage] = useState("");
  const [searchText, setSearchText] = useState("");
  const [filteredBrands, setFilteredBrands] = useState([]);
  const [status, setStatus] = useState("pending");

  const getData = async () => {
    try {
      const { data } = await RewardsServices.getRewards();
      setGiftCards(data.data);
      setBrands(data?.data?.giftCards?.brands);
      setStatus("loaded");
    } catch (error) {
      console.log(error);
      setStatus("error");
    }
  };

  const [pointSendType, setPointSendType] = useState("");
  const handlePointSendType = (e) => {
    setPointSendType(e.target.value);
  };
  useEffect(() => {
    getData();
  }, []);

  const [selectedUsers, setSelectedUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showLoader, setShowLoader] = useState(false);

  const rewardWapperRef = useRef(null);

  const handleSuccessfulTransactionModalClick = async () => {
    if (pointsToSend <= 0 || pointSendType == "" || selectedUsers.length == 0) {
      return toast.error("Please enter valid points/type/Recipient")
    }
    setLoading(true)
    try {
      const response = await TransactionServices.sendPoints(pointsToSend, pointSendType, selectedUsers.map(user => user._id), message)
      if (response.data.statusCode == "10000") {
        setLoading(false)
        setSuccessfulTransactionModal(!ShowSuccessfulTransactionModal);
        setPointSendType("toReedem");
        setPointsToSend(0);
        setSelectedUsers([]);
        resetSearchResult()

        setMessage("");
        toast.success(response.data.message)
        getData()
      } else {
        setLoading(false)
        toast.error(response.data.message)
      }
    } catch (error) {
      setLoading(false)
      toast.error(error?.response?.data?.message)
    }
  };

  const handleRewardInfoModalClick = () => {
    setRewardInfoModal(!ShowRewardInfoModal);
  };

  const options = [
    { value: "1", label: "All" },
    { value: "2", label: "Low to High" },
    { value: "3", label: "High to Low" },
  ];

  const handleBackToTopClick = () => {
    if (rewardWapperRef.current) {
      rewardWapperRef.current.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  // Update the filtered data when the search text changes
  const [optionSelected, setOptionSelected] = useState(options[0]);

  useEffect(() => { }, []);

  useEffect(() => {
    if (brands) {
      const filteredBrands = brands.filter((elements) =>
        elements.items.some((item) => {
          const cardTitle = item.faceValue
            ? `${item.faceValue * 100} pts`
            : "10000 pts";
          const combinedText = `${cardTitle} ${item.rewardName}`.toLowerCase();
          return combinedText.includes(searchText.toLowerCase());
        })
      );
      setFilteredBrands(filteredBrands);
    }
    setTimeout(setOptionSelected(options[0]), 3000);
  }, [brands, searchText]);
  const setSelection = (value) => {
    setOptionSelected(value);
  };
  const removeUser = (user) => {
    const filteredUsers = selectedUsers?.filter((selUser) => selUser !== user);
    setSelectedUsers([...filteredUsers]);
  };

  const [workspaceData, setworkspaceData] = useState({
    workGoalId: "",
  });



  const handleInviteSelect = (id) => {
    const index = SelectedForInviteUsers.indexOf(id);
    if (index !== -1) {
      let removeUser = selectedUsers.filter((invite) => invite?._id !== id);
      setSelectedUsers(removeUser);
      return;
    }
    if (selectedUsers?.includes(id)) return;
    setSelectedUsers([...selectedUsers, id]);
  };

  const getUsersNotPartipants = (usersList) => {
    const filteredUsers = usersList.filter(
      (user) =>
        !workspace?.workspacesession?.participants.some(
          (participant) => participant._id === user._id
        )
    );
    let addUserIcon = filteredUsers.map((user) => {
      return {
        ...user,
        profilePicUrl: !user.profilePicUrl
          ? `/usericons/UserIcon${Math.floor(Math.random() * 7) + 1}.png`
          : user.profilePicUrl,
      };
    });
    setAllUsers(addUserIcon);
  };

  const handleInvite = async (data) => {
    setShowInviteOption(false)
    onSubmit(data, SelectedForInviteUsers);
  };

  const dropdownRef = useRef(null);

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setShowInviteOption(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!userList) return;
    getUsersNotPartipants(userList);
  }, [userList]);

  return (
    <>
      <Row>
        <Col md={12}>
          <Can allowedRoles={[roles.ADMIN]}>
            <PageHeader headers={headersAdmin} />
          </Can>
        </Col>
      </Row>

      <Row className={Styles.MainRewardWapper}>
        <Col md={12} className={Styles.rewardWapper} ref={rewardWapperRef}>
          <Row>
            <Col md={12} lg={12} xl={6}>
              <BalanceCard
                title="Balance"
                balance={giftCards?.points?.points}
              />
            </Col>

            <Col md={12} lg={12} xl={6}>
              <RecentTransaction transaction={giftCards?.transaction} />
            </Col>
          </Row>

          <Row>
            <Col md={12}>
              {loading ?
                <SkeletonLoading
                  loader={<RewardSendSkeletonLoader />}
                  loaded={false}
                >
                </SkeletonLoading>
                : <div
                  className={`${Styles.transactionsForm} ${global.cardboxshadowqa}`}
                >
                  <Row className="d-flex justify-content-between">
                    <Col md={6}>
                      <div className={`${Styles.formHeading}`}>
                        <span>Send Points</span>
                      </div>
                    </Col>

                    <Col md={6}>
                      <div className={`${Styles.PointsWrap}`}>
                        <label className="m-2">
                          <input
                            onChange={handlePointSendType}
                            value="toReedem"
                            name="forOption"
                            type="radio"
                          />
                          &nbsp;To Reedem
                        </label>
                        <label className="m-2">
                          <input
                            onChange={handlePointSendType}
                            value="toSend"
                            name="forOption"
                            type="radio"
                          />
                          &nbsp;To Send
                        </label>
                        <span
                          className={`${Styles.RewardInfoIcon}ml-2 cursor-pointer`}
                          onClick={handleRewardInfoModalClick}
                        >
                          <AiOutlineInfoCircle />
                        </span>
                      </div>
                    </Col>
                  </Row>

                  <Row>
                    <Col md={12} lg={6} xl={7} className={`${Styles.recipient}`}>
                      <SearchAndSelectUserInput
                        searchField="firstName , lastName"
                        resultArray={selectedUsers}
                        setResultArray={setSelectedUsers}
                        endPoint="/user/user-profile/search"
                        label="Recipients"
                        placeholder="Add Recipients"
                        layoutType="normal"
                        disable={true}
                      />
                      <div className={`cursor-pointer ${Styles.workspaceUserMain}`} ref={dropdownRef} >
                        <div
                          className={`${Styles.userAvatarMain} ${Styles.addPeopleMain} d-flex align-items-center justify-content-center`}
                          onClick={() => setShowInviteOption(!ShowInviteOption)}
                        >
                          <HiOutlineUserAdd className={Styles.addPeopleIcon} />
                        </div>
                        <div
                          className={`${globalStyles.cardboxshadowqa} ${Styles.userControlsDropdown
                            } ${Styles.userAddDropdown} 
                        ${ShowInviteOption ? Styles.show : ""}`}
                        >
                          <Row className="py-3">
                            <Col md={6}>
                              <Heading label="Select Recipients" variant="heading4" />
                            </Col>
                            <Col md={6} className={Styles.searchBar}>
                              <SearchAndSelectUserInput
                                searchField="firstName , lastName"
                                resultArray={selectedUsers}
                                setResultArray={setSelectedUsers}
                                endPoint="/user/user-profile/search"
                                label=""
                                placeholder="Search Users"
                                layoutType="normal"
                              />
                            </Col>
                          </Row>
                          <div
                            className={`${Styles.inviteUsersList} dflexCenter`}
                          >

                            {allUsers?.length ? (
                              allUsers?.map((user, index) => {
                                return (
                                  <div
                                    key={`user_${index}`}
                                    className={Styles.inviteUserImgName}
                                    onClick={() => handleInviteSelect(user)}
                                  >
                                    <div
                                      className={`${Styles.userAvatarMain} ${SelectedForInviteUsers.includes(user?._id)
                                        ? Styles.selectedUser
                                        : ""
                                        }`}
                                    >
                                      <img fetchPriority="high" decoding="async"loading="lazy" src={user.profilePicUrl} alt="user" />
                                    </div>
                                    <p className="text-center my-1 f14">
                                      {user?.firstName}
                                    </p>
                                  </div>
                                );
                              })
                            ) : (
                              <h6 className="text-center w-100 py-5">
                                No One To Select!
                              </h6>
                            )}
                          </div>
                          <div className={`dflexCenter justify-content-end py-2`}>
                            <Button
                              label="Select"
                              onClick={handleInvite}
                            />
                          </div>
                        </div>
                      </div>
                    </Col>

                    <Col
                      md={12}
                      lg={6}
                      xl={5}
                      className={`${Styles.pointsTosend}`}
                    >
                      <TextFieldQa
                        label="Points to send"
                        placeholder="Enter Points"
                        action="Points"
                        variant="bordered"
                        onChange={(e) => setPointsToSend(e.target.value)}
                        value={pointsToSend}
                      />
                    </Col>

                    <Col xl={12}>
                      <TextFieldQa
                        label="Message"
                        placeholder="Recognize the recipients great work with a quick message"
                        variant="bordered"
                        onChange={(e) => setMessage(e.target.value)}
                        value={message}
                      />
                    </Col>

                    <Col sm={12} className={Styles.sendBtn}>
                      <Button
                        label="Send "
                        color="primary"
                        size="medium"
                        onClick={handleSuccessfulTransactionModalClick}
                      />
                    </Col>
                    <Col>
                      {selectedUsers?.length ? (
                        <div className="dflexCenter gap-3 mt-3">
                          {selectedUsers.map((user: IUser) => (
                            <div
                              key={user._id}
                              className={`${Styles.selectedUser_avatarMain} dflexCenter gap-2`}
                            >
                              <RenderAvatar
                                image={user?.profilePicUrl}
                                name={`${user?.firstName} ${user?.lastName}`}
                                varaint="round"
                                size="x-small"
                              />
                              <p className="f16 text-center oneline-text">
                                {user?.firstName} {user?.lastName}
                              </p>
                              <span
                                onClick={() => removeUser(user)}
                                className="cursor-pointer"
                              >
                                <HiMiniXMark />
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        ""
                      )}
                    </Col>
                  </Row>
                  {/* </Loading> */}
                </div>}
            </Col>
          </Row>

          <Row>
            <Col sm={12} md={6}>
              <RewardCardFilter
                onchangedValue={setSelection}
                defaultValue="0"
                fiterOptions={options}
              />
            </Col>
            <Col sm={12} md={6} className="mt-3">
              <Search
                placeholder="Search"
                icon={true}
                variant="search1"
                iconColor="primary"
                onChange={(e) => setSearchText(e.target.value)}
              />
            </Col>
          </Row>

          <Row>
            <Col
              md="12"
              className={`${global.dflexCenter} ${global.scrollbarNone} ${Styles.cards} overflow-y-auto mt-4`}
            >
              <RewardCardList
                selectedOption={optionSelected}
                status={status}
                filteredBrands={filteredBrands}
                giftCards={giftCards}
                searchText={searchText}
              />
            </Col>
          </Row>
        </Col>
        <Col>
          <div className={Styles.backToTop} onClick={handleBackToTopClick}>
            <GoMoveToTop />
          </div>
        </Col>
      </Row>
      {/* <AddRecipientModal
        show={ShowAddRecipientModal}
        setShow={setAddRecipientModal}
      /> */}
      <SuccessfulTransactionModal
        show={ShowSuccessfulTransactionModal}
        setShow={setSuccessfulTransactionModal}
      />
      <RewardInfoModal
        show={ShowRewardInfoModal}
        setShow={setRewardInfoModal}
      />
    </>
  );
};

export default AdminReward;
