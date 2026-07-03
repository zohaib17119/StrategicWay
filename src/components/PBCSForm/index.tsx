import { useEffect, useRef, useState } from "react";
import Styles from "./styles.module.scss";
import global from "src/global.module.scss";
import { Col, Row, Spinner } from "react-bootstrap";
import WorkspaceCard from 'src/components/common/WorkspaceCard';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { MdContentCopy } from 'react-icons/md';
import { BiSend } from 'react-icons/bi';
import { useSelector } from "react-redux";
import { BcsMakePDF, BcsMakeWord } from "src/business/Auth";
import { RootState, useAppSelector } from "src/store";
import SearchAndSelectUserInput from "../SearchAndSelectUserInput";
import RenderAvatar from "../common/RenderAvatar";
import { HiMiniXMark } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import { capitalizeUppercaseSentence } from "src/utils/text";
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { useAuth } from "src/hooks/useAuth";
import { useGetCategoriesQuery } from "src/Services/RTK/CategoriesService";
import Button from 'src/components/common/Button'
import Heading from 'src/components/common/Heading';

interface IBCSFORMTYPES {
  onHide: Function
  loading?: any
}

const Index = ({ onHide = () => { }, loading }: IBCSFORMTYPES) => {

  const { folderStatus } = useAppSelector((state) => state.inboxChat);

  const navigate = useNavigate();
  const { user, permission } = useAuth()
  const linkText = `${window.location.origin}/shared/survey?user=${user._id}`
  const ViewRef = useRef()
  const DownloadRef = useRef()
  const textareaRef = useRef(null);
  const workspaces = useAppSelector((state: RootState) => state.Workspace.workspaces);
  const status = useAppSelector((state: RootState) => state.Workspace.status);
  const { data: categories = [] } = useGetCategoriesQuery({ isAdmin: !!permission?.BCSAdmin },{ refetchOnMountOrArgChange: false });
  const { business_goals } = useSelector((state: RootState) => state.global);
  const [slider, setSlider] = useState(false);
  const [count, setCount] = useState('1');
  const [uploadedMessage, setUploadedMessage] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedInviteUsers, setSelectedInviteUsers] = useState([]);
  const [key, setKey] = useState('link');
  const [overflowElements, setOverflowElements] = useState([]);
  const [nonOverflowElements, setNonOverflowElements] = useState([]);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [directMessage, setDirectMessage] = useState("");
  const [disableFormIfSubmit, setDisableFormIfSubmit] = useState(false);
  const [selectedWorkspace, setSelectedWorkspace] = useState(null);
  const [workspaceDocuments, setWorkspaceDocuments] = useState(null);
  const [selectedWorkspaceFolders, setSelectedWorkspaceFolders] = useState([]);
  const [pdfDownloadLoading, setPdfDownloadLoading] = useState(false)
  const [wordDownloadLoading, setWordDownloadLoading] = useState(false)
  const [goals, setGoals] = useState([])
  const [professionalSkills, setProfessionalSkills] = useState([])
  const [lifeExperience, setLifeExperience] = useState([])
  const [cultureGroup, setCultureGroup] = useState([])

  useEffect(() => {
    if (!categories[0]?.subCategories) return
    if (!business_goals) return
    const newGoalsArray = [];
    categories?.[0]?.subCategories[1]?.questions?.answers?.answer?.forEach((selected_goals: any) => {
      business_goals?.forEach((goals: any) => {
        if (goals?._id === selected_goals) {
          newGoalsArray?.push(goals?.title)
        }
      });
    });
    setGoals(newGoalsArray);
  }, [categories, business_goals]);

  useEffect(() => {
    if (!categories[0]?.subCategories) return
    setProfessionalSkills(categories[0]?.subCategories[0]?.questions?.answers?.answer)
    setLifeExperience(categories[1]?.subCategories[0]?.questions?.answers?.answer)
    setCultureGroup(categories[2]?.subCategories[0]?.questions?.answers?.answer)
  }, [categories]);

  useEffect(() => {
    if (goals.length === 0) return
    if (professionalSkills.length === 0) return
    if (lifeExperience.length === 0) return
    if (cultureGroup.length === 0) return
    const handleResize = () => {
      // @ts-ignore
      const currentHeight = ViewRef?.current?.clientHeight;
      // @ts-ignore
      const divChildren = ViewRef?.current?.children;
      const overflowElementsArray = [];
      const nonOverflowElementsArray = [];
      let remainingHeight = 550;
      for (let i = 0; i < divChildren?.length; i++) {
        const child = divChildren[i];
        const childHeight = child?.getBoundingClientRect()?.height;
        if (remainingHeight - childHeight >= 0) {
          nonOverflowElementsArray?.push(child);
          remainingHeight -= childHeight;
        } else {
          overflowElementsArray?.push(child);
        }
      }
      setOverflowElements(overflowElementsArray);
      setNonOverflowElements(nonOverflowElementsArray);
      setIsOverflowing(overflowElementsArray?.length > 0);
    };
    handleResize();
    window?.addEventListener('resize', handleResize);
  }, [goals, professionalSkills, lifeExperience, cultureGroup]);

  useEffect(() => {
    autoResize();
  });

  const autoResize = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      const newHeight = textarea.scrollHeight - 15;
      textarea.style.height = newHeight + 'px';
    }
  };

  const handleBack = () => {
    setSlider(false)
    setCount('1')
  }

  const handleNext = () => {
    setSlider(true)
    setCount('2')
  }
  return (
    <Row>
      <Col md={5}>
        <div className={Styles.leftBoxesMain}>
          {loading ?
            <div ref={ViewRef} className={`${Styles.Loader} `}>
              Generating PDF...
            </div>
            :
            !isOverflowing ?
              <div ref={ViewRef} className={`${Styles.brandCultureModalBox} `}>
                <Heading label="Personal Brand Culture Strategy" variant="heading5" />
                <div className={`${Styles.headingCirclPoint} ${Styles.filledCircle} ${Styles.secondary}`}>
                  <Heading label={categories[0]?.title} variant="heading6" />
                </div>
                <div className={`${Styles.headingCirclPoint} `}>
                  <Heading label="Professional Skills" variant="heading7" />
                  <ul className="f8 c-black mt-1">
                    {professionalSkills?.map((skills: any, index: number) => {
                      return <li key={index}> {capitalizeUppercaseSentence(skills?.title)} </li>;
                    })}
                  </ul>
                </div>
                <div className={`${Styles.headingCirclPoint} `}>
                  <Heading label="Goals" variant="heading7" />
                  <ul className="f8 c-black mt-1">
                    {goals?.map((goals: string, index: number) => {
                      return <li key={index}> {goals} </li>;
                    })}
                  </ul>
                </div>
                <div className={`${Styles.headingCirclPoint} ${Styles.filledCircle} ${Styles.primary}`}>
                  <Heading label="Life" variant="heading6" />
                </div>
                <div className={`${Styles.headingCirclPoint}  ${Styles.primary}`}>
                  <Heading label="Life Experiences" variant="heading7" />
                  <ul className="f8 c-black mt-1">
                    {lifeExperience?.map((skills: any, index: number) => {
                      return <li key={index}> {capitalizeUppercaseSentence(skills?.title)} </li>;
                    })}
                  </ul>
                </div>

                <div className={`${Styles.headingCirclPoint} ${Styles.filledCircle} ${Styles.yellow}`}>
                  <Heading label="Culture" variant="heading6" />
                </div>

                <div className={`${Styles.headingCirclPoint} ${Styles.yellow}`}>
                  <Heading label="Culture Groups" variant="heading7" />
                  <ul className="f8 c-black mt-1">
                    {cultureGroup?.map((skills: any, index: number) => {
                      return <li key={index}> {capitalizeUppercaseSentence(skills?.title)} </li>;
                    })}
                  </ul>
                </div>
              </div>
              :
              <>
                <div ref={ViewRef}>
                  <div className={`${Styles?.brandCultureModalBox}  ${slider ? "d-none" : "d-block"}`}>
                    {nonOverflowElements?.map((element, index) => (
                      <div
                        key={index}
                        dangerouslySetInnerHTML={{ __html: element?.outerHTML }}
                      />
                    ))}
                  </div>
                  <div className={`${Styles?.brandCultureModalBox}  ${slider ? "d-block" : "d-none"} `}>
                    {overflowElements?.map((element, index) => (
                      <div
                        key={index}
                        dangerouslySetInnerHTML={{ __html: element?.outerHTML }}
                      />
                    ))}
                  </div>
                </div>
              </>
          }
          {isOverflowing ?
            <p className={`${Styles.slidesCount} ${"f12 c-gray mt-3"}`}>
              <FaChevronLeft onClick={() => handleBack()} />
              <span> {count}/2 </span>
              <FaChevronLeft onClick={() => handleNext()} />
            </p> :
            <p className={`${Styles.slidesCount} ${"f12 c-gray mt-3"}`}>
              <FaChevronRight />
              <span> {count}/1</span>
              <FaChevronRight />
            </p>
          }
        </div>
      </Col>

      <Col md={7}>
        <div className="modal-tabs">
          <Tabs id="controlled-tab-example" activeKey={key} onSelect={(k) => setKey(k)}>
            <Tab eventKey="link" title="Link">
              <div className={`${Styles.modalContent}`}>
                <Heading label="Copy Link" variant="heading2" />
                <div className={`${Styles.copyLinkInnerText} ${global.dflexCenter} `}>
                  <p className={`${global.oneLineText} ${"graphik-semibold f16"}`}> {linkText} </p>
                  <button >
                    <MdContentCopy />
                    <span className={`${"graphik-reg f14"} ${copied ? Styles.showcopied : ""} `}>copied! </span>
                  </button>
                </div>
              </div>
            </Tab>

            <Tab eventKey="direct_message" title="Direct Message">
              <div className={`${Styles.modalContent}`}>
                <Heading label="Direct Message" variant="heading2" />
                <SearchAndSelectUserInput
                  searchField={`firstName,lastName`}
                  resultArray={selectedInviteUsers}
                  setResultArray={setSelectedInviteUsers}
                  endPoint="/user/user-profile/search"
                  label=""
                  varaint={"directMessage"}
                  placeholder="Search People"
                  layoutType="normal"
                />
                <div className={Styles.SelectedUserContainer}>
                  {selectedInviteUsers?.map((user) => {
                    return (
                      <>
                        <div key={user._id} className={Styles.SelectedUserBox}>
                          <RenderAvatar image={user?.profilePicUrl} name={`${user?.firstName} ${user?.lastName}`} varaint="round" size="x-small-2" />
                          <p className="f20 graphik-reg"> {user?.firstName} {user?.lastName} </p>
                          <span className="cursor-pointer"> <HiMiniXMark /> </span>
                        </div>
                      </>
                    )
                  })}

                </div>
                <div className={`${Styles.modalInp} ${Styles.dflexCenter}`}>
                  <textarea id="textarea" ref={textareaRef} placeholder="Add a message..." value={directMessage} onChange={(e) => setDirectMessage(e?.target?.value)} />
                  {disableFormIfSubmit ? <Spinner size="sm" color={'#2394ae'} /> : <BiSend className="c-secondary f22 cursor-pointer" />}
                </div>
              </div>
            </Tab>

            <Tab eventKey="save_as_file" title="Save As File">
              <div className={`${Styles.modalContent}`}>
                <Heading label="Save As File" variant="heading2" />
                <div>
                  <Button label="PDF" size="smallBtn" onClick={() => BcsMakePDF(DownloadRef, setPdfDownloadLoading)} isLoading={pdfDownloadLoading} />
                  <Button label="Microsoft Word" size="smallBtn" onClick={() => BcsMakeWord(DownloadRef, setWordDownloadLoading)} isLoading={wordDownloadLoading} variant="secondary" />
                </div>
              </div>
            </Tab>

            <Tab eventKey="add_to_workspace" title="Add to Workspace">
              <div className={`${Styles.modalContent}`}>
                <Heading label="Upload to Workspace" variant="heading2" />

                <div className={`${Styles.WorkSpacesContainer} ${"gap-20 my-3"}`}>
                  {workspaces?.map((el: any, index: number) => {
                    return (
                      <WorkspaceCard title={el?.name} users_img={el?.participants} more_imgs_count={el?.participants?.length - 2} description={el?.description} createdAt={el?.createdAt} _id={el?._id} selectedWorkspace={selectedWorkspace} setSelectedWorkspace={setSelectedWorkspace} workspaceImage={el?.photoUri} />
                    )
                  })}
                </div>

                <div className={`${Styles.WorkSpacesContainer} ${"gap-20 mb-3"}`}>
                  <Heading label="Select a Folder" variant="heading4" />
                </div>
                <Row>
                  {workspaceDocuments?.length > 0 ? workspaceDocuments?.map((workSpaceDocument, index) => {
                    return (
                      <Col md={3} key={index + 1}>
                        <p className={selectedWorkspaceFolders?.filter((folder) => folder?._id == workSpaceDocument?._id)?.length > 0 ? 'f12 onhover-c-primary graphik-semibold cursor-pointer c-primary' : 'f12 onhover-c-primary graphik-semibold cursor-pointer'} >{workSpaceDocument?.name}</p>
                      </Col>
                    )
                  }) : workspaceDocuments?.length == 0 && folderStatus == 'pending' ? <Col md={12} className="text-center"><Spinner size={'sm'} color={`#2394ae`} /></Col> : <Col md={12} className="text-center"><p className={'f12 graphik-semibold'}>No folder found</p></Col>
                  }
                </Row>
                {selectedWorkspaceFolders?.length > 0 && !uploadedMessage ? <Button label="Upload" variant="blackBtn" size="smallBtn" isLoading={status == 'pending'} /> : null}
                {uploadedMessage ? (
                  <p className="graphik-reg f14 mt-2 mx-2">
                    Uploaded Successfully! <span className="graphik-semibold c-primary f12 cursor-pointer" onClick={() => { onHide(); setTimeout(() => { navigate(`/workspacesfile/workspacefiles?id=${selectedWorkspace?._id}`); }, 550); }}> View in Workspace</span>{" "}
                  </p>
                ) : null}
              </div>
            </Tab>

          </Tabs>
          <div className={Styles.doneBtn}>
            <Button label="Done" variant="blackBtn" size="smallBtn" onClick={() => onHide()} />
          </div >
        </div >
      </Col >
    </Row >
  );
};


export default Index;