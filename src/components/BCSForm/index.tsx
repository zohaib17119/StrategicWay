import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Styles from "./styles.module.scss";
import { Col, Dropdown, Row, Spinner } from "react-bootstrap";
import { FaChevronLeft, FaChevronRight, FaSpinner } from 'react-icons/fa';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { MdContentCopy } from 'react-icons/md';
import { BiSend } from 'react-icons/bi';
import { useWorkspace } from "src/hooks/form/useWorkspace";
import RenderAvatar from "../common/RenderAvatar";
import jsPDF from "jspdf";
import { toast } from "react-toastify";
import html2canvas from 'html2canvas';
import { IoIosArrowDown } from "react-icons/io";
import { CiSearch } from "react-icons/ci";
import html2pdf from "html2pdf.js";
import PdfHtmlForPreview from "./BCSPdfs/PdfHtmlForPreview";
import { Document, Page, } from "react-pdf"
import { saveAs } from "file-saver";
import Search from "../common/Search";
import { useSearch } from "src/hooks/form/useSearch";
import { useMessages } from "src/hooks/form/useMessages";
import { RxCross2 } from "react-icons/rx";
import { FileStorage } from "src/Services/FileStorage.service";
import { RootState, useAppSelector } from "src/store";
import { useAuth } from "src/hooks/useAuth";
import Button from 'src/components/common/Button'
import Heading from 'src/components/common/Heading';

interface IBCSFORMTYPES {
  onHide: Function
  loading?: boolean;
  facing?: any
}

const Index = ({ onHide = () => { }, facing }: IBCSFORMTYPES) => {
  const navigate = useNavigate();
  const refForConvertAndDownload = useRef<HTMLDivElement | null>(null);

  const { getWorkspaces, uploadWorkspaceFile } = useWorkspace()
  const workspaces = useAppSelector((state: RootState) => state.Workspace.workspaces);
  const { searchInTypesense } = useSearch();
  const { user } = useAuth()
  const [uploadedMessage, setUploadedMessage] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedWorkspace, setSelectedWorkspace] = useState(null);
  const [workspaceDocuments, setWorkspaceDocuments] = useState(null);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [workspaceUploadLoading, setWorkspaceUploadLoading] = useState(false)
  const [Loading, setLoading] = useState(true);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [pdfInstance, setPdfInstance] = useState(null)
  const [searchQuery, setSearchQuery] = useState('');
  const [delay, setDelay] = useState<NodeJS.Timeout | null>(null);
  const [searchedUserList, setSearchedUserList] = useState([]);
  const [ChatLoading, setChatLoading] = useState(false);
  const [searchedUser, setSearchedUser] = useState([]);
  const [directMessage, setDirectMessage] = useState("");
  const [UserDropdown, setUserDropdown] = useState(false)
  const [SelectedUser, setSelectedUser] = useState([])

  const linkText = `${window.location.host}/shared/survey?user=${user._id}&business=${user.businessId}&facing=${facing}`

  const SearchUserByText = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.length > 2) {
      if (delay) clearTimeout(delay);
      const newDelay = setTimeout(async () => {
        setChatLoading(true)
        setUserDropdown(true)
        const endPoint = '/user/user-profile/search';
        const body = {
          query,
          query_by: 'firstName,lastName',
          filtered_by: `businessId:${user?.businessId}`,
        };
        let response = await searchInTypesense({ endPoint, body });
        setSearchedUser(response?.payload?.data)
        setChatLoading(false)
      }, 1200);
      setDelay(newDelay);
    } else {
      setUserDropdown(false)
      setChatLoading(false)
      setSearchedUserList([]);
    }
  };
  const copyTextToClipBoard = () => {
    navigator.clipboard.writeText(linkText)
    setCopied(true)
  }

 
  const fetchDocumentsOfWorkspace = async (id) => {
  };

  const createPdfFile = async (htmlContent, fileName) => {
    return new Promise((resolve, reject) => {
      html2canvas(htmlContent.current, {
        allowTaint: true,
        useCORS: true,
        scale: 3,
      }).then((canvas) => {
        try {
          const imgData = canvas.toDataURL('image/png', 0.8);
          const pdf = new jsPDF('p', 'mm', 'a4');
          const imgWidth = 180;
          const pageHeight = 297;
          const imgHeight = (canvas.height * imgWidth) / canvas.width;
          let heightLeft = imgHeight;
          let position = 0;
          pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
          heightLeft -= pageHeight;
          while (heightLeft >= 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
          }
          let blob = pdf.output('blob');
          const file = new File([blob], fileName, { type: 'application/pdf' });
          resolve(file);
        } catch (error) {
          reject(error);
        }
      }).catch(error => {
        reject(error);
      });
    });
  };

  const sendPdfToWorkspaceFolders = async () => {
    setWorkspaceUploadLoading(true);
    try {
      const file = await createPdfFile(refForConvertAndDownload, "Brand Culture Strategy.pdf");
      await uploadWorkspaceFile({
        workspace_name: selectedWorkspace?.title,
        workspace_id: selectedWorkspace?._id,
        folder_name: selectedFolder?.name,
        // @ts-ignore
        file: file,
        folderId: selectedFolder?._id,
        type: null,
        isNavigate: false
      });
      toast.success('File sent successfully');
      setWorkspaceUploadLoading(false);
    } catch (error) {
      setWorkspaceUploadLoading(false);
      toast.error('Failed to send');
      setUploadedMessage(false)
    } finally {
      setUploadedMessage(true)
      setWorkspaceUploadLoading(false);
    }
  }

  const generatePdf = async () => {
    setLoading(true);
    try {
      const options = {
        margin: 10,
        padding: 20,
        filename: "BrandCultureStrategy.pdf",
        image: { type: "png", quality: 1 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          backgroundColor: null,
        },
        jsPDF: {
          unit: "pt",
          format: "a5",
          orientation: "portrait",
        },
      };

      const worker = html2pdf()
        .from(refForConvertAndDownload.current)
        .set(options)
        .toPdf();

      worker.get("pdf").then((pdfObj) => {
        const pdfBlob = pdfObj.output("blob");
        const pdfBlobUrl = URL.createObjectURL(pdfBlob);
        setPdfUrl(pdfBlobUrl);
        setPdfInstance(pdfObj);
        setLoading(false);
      });
    } catch (err) {
      console.error("PDF Generation Error:", err);
      setLoading(false);
    }
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setPageNumber(1);
  };

  const downloadWord = async () => {
    try {
      const element = refForConvertAndDownload.current;
      if (!element) return;

      const htmlString = element.innerHTML;
      const blob = new Blob([htmlString], {
        type: "application/msword;charset=utf-8",
      });
      saveAs(blob, "file.docx");

    } catch (error) {
      console.error("DOCX Generation Error:", error);
    }
  };

  const HandleSelectUser = (user) => {
    const findUser = SelectedUser?.find((el) => el?.userId === user?.userId)
    if (findUser) {
      setSelectedUser(SelectedUser?.filter((el) => el?.userId !== user?.userId))
    } else {
      setSelectedUser([...SelectedUser, user])
    }
    setUserDropdown(false)
    setSearchQuery("")
  }
  const HandleRemoveUser = (user) => {
    setSelectedUser(SelectedUser?.filter((el) => el?.userId !== user?.userId))
  }

  useEffect(() => {
    getWorkspaces("")
    generatePdf()
  }, [])

  useEffect(() => {
    if (selectedWorkspace !== null && selectedWorkspace?._id) {
      setWorkspaceDocuments([]);
      fetchDocumentsOfWorkspace(selectedWorkspace?._id);
    }
  }, [selectedWorkspace]);

  useEffect(() => {
    if (searchedUser?.length > 0) {
      const setSearchUsers = searchedUser?.map((user: any) => ({
        username: `${user?.document?.firstName} ${user?.document?.lastName}`,
        userId: user?.document?._id,
        businessId: user?.document?.businessId,
      }));
      setSearchedUserList(setSearchUsers);
    }
  }, [searchedUser])

  return (
    <Row>
      <Col md={5}>
        <div className={Styles.leftBoxesMain}>
          <div style={{ opacity: 0, height: 0, overflow: "hidden" }}>
            <PdfHtmlForPreview refForConvertAndDownload={refForConvertAndDownload} />
          </div>
          {Loading ? (
            <div className="text-center p-4">
              <FaSpinner size="2x" className="c-gray loader_spinner" />
              <p className="mt-2">Generating preview...</p>
            </div>
          ) : (
            <>
              <Document
                file={pdfUrl}
                onLoadSuccess={onDocumentLoadSuccess}
              >
                <Page pageNumber={pageNumber} />
              </Document>
              <p className={`${Styles.slidesCount} f12 c-gray mt-3`}>
                <FaChevronLeft
                  onClick={() => setPageNumber((prev) => Math.max(prev - 1, 1))}
                />
                <span style={{ margin: "0 10px" }}>Page {pageNumber} of {numPages || "--"}</span>
                <FaChevronRight
                  onClick={() => setPageNumber((prev) => Math.min(prev + 1, numPages))}
                />
              </p>
            </>
          )}
        </div>
      </Col>

      <Col md={7}>
        <div className="modal-tabs">
          <div className={`mainAside-tabs ${Styles.BrandCultureModalTabMain}`}>
            <Tabs defaultActiveKey="Link" id="noanim-tab-example">
              <Tab eventKey="Link" title={
                <div className={Styles.BrandCultureModalNavigationMain}>
                  <div className={Styles.BrandCultureModalNavigationName}>Link</div>
                </div>
              }>
                <div>
                  <div className={Styles.CopyLinkMainHeading}>Copy Link</div>
                  <div className={Styles.CopyLinkMain}>
                    <p className={Styles.CopyLinkText}> {linkText} </p>
                    <button onClick={() => copyTextToClipBoard()}>
                      <MdContentCopy />
                      <span className={`${copied ? Styles.ShowCopied : Styles.HideCopied} `}>Copied!</span>
                    </button>
                  </div>
                </div>

              </Tab>
              <Tab eventKey="DirectMessage" title={
                <div className={Styles.BrandCultureModalNavigationMain}>
                  <div className={Styles.BrandCultureModalNavigationName}>Direct Message</div>
                </div>
              } className="mt-1">
                <div>
                  <div className={Styles.DirectMessageMainHeading}>Direct Message</div>
                  <div className={Styles.ChatSearchWrapper}>
                    {ChatLoading && <Spinner className={Styles.SearchLoader} size="sm" variant='primary' animation="border" />}
                    <Search
                      variant="search1"
                      icon={true}
                      placeholder="Search Users..."
                      size="x-small"
                      onChange={SearchUserByText}
                    />
                    {UserDropdown && searchedUserList?.length > 0 && searchQuery?.length > 2 ? (
                      <div className={Styles.DirectChatUserListMainWrapper}>
                        {searchedUserList?.map((chatMate) => {
                          return (
                            <div className={`${Styles.DirectChatUserMainWrapper} ${SelectedUser?.map((el) => el?.userId).includes(chatMate?.userId) ? Styles.Active : null}`} onClick={() => HandleSelectUser(chatMate)}>
                              <RenderAvatar name={`${chatMate?.username}`} image={FileStorage.userProfileGet(chatMate?.businessId, chatMate?.userId)} size="x-small" varaint="round" />
                              <span className={Styles.DirectChatUserName}>{chatMate?.username}</span>
                            </div>
                          )
                        }
                        )}
                      </div>
                    ) : null}

                    {searchQuery?.length > 2 && !ChatLoading && searchedUserList?.length === 0 && (
                      <div className={Styles.DirectChatUserListMainWrapper}>
                        <div className={Styles.DirectChatUserMainWrapper}>
                          <span className={Styles.UserNotFound}>No User Found</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {SelectedUser?.length > 0 && (
                    <div className={`d-flex align-items-center flex-wrap gap-3`}>
                      {SelectedUser.map((user, index: number) => {
                        return (
                          <div className={`${Styles.AssigneeChip} d-flex gap-3 align-items-center my-2`}>
                            <RenderAvatar name={`${user?.username}`} image={FileStorage.userProfileGet(user?.businessId, user?.userId)} size="x-small" varaint="round" />
                            <span className="c-primary">{user?.username}</span>
                            <span className={Styles.crossIcon}
                              onClick={() => HandleRemoveUser(user)}
                            ><RxCross2 /></span>
                          </div>
                        )
                      })}
                    </div>
                  )}

                  <div className={`${Styles.DirectMessageInput} `}>
                    <textarea id="textarea" placeholder="Add a message..."
                      value={directMessage}
                      onChange={(e) => setDirectMessage(e?.target?.value)}
                    />
                    <BiSend className="c-primary f22 cursor-pointer" />
                  </div>
                </div>
              </Tab>
              <Tab eventKey="SaveAsFile" title={
                <div className={Styles.BrandCultureModalNavigationMain}>
                  <div className={Styles.BrandCultureModalNavigationName}>Save as File</div>
                </div>
              } className="mt-1">
                <div>
                  <div className={Styles.SaveToFilesMainHeading}>Save as File</div>
                  <Button label="PDF" size="smallBtn" variant="secondary" onClick={() => pdfInstance.save("BrandCultureStrategy.pdf")} />
                  <Button label="Microsoft Word" size="smallBtn" onClick={() => downloadWord()} />
                </div>
              </Tab>
              <Tab eventKey="AddToWorkspace" title={
                <div className={Styles.BrandCultureModalNavigationMain}>
                  <div className={Styles.BrandCultureModalNavigationName}>Add to Workspace</div>
                </div>
              } className="mt-1">
                <div>
                  <div className={Styles.UploadToWorkspaceMainHeading}>Upload To Workspace </div>
                  <div className={`${Styles.WorkSpacesContainer} `}>

                    <Dropdown
                      className="printExportBtnsDropdown"
                      onSelect={(eventKey) => {
                        setSelectedFolder({})
                        setSelectedWorkspace(workspaces?.find(workspace => workspace?._id === eventKey))
                      }
                      }
                    >
                      <Dropdown.Toggle>
                        <div className="w-100 d-flex justify-content-between">
                          <div className=" d-flex align-items-center">
                            <CiSearch style={{ marginRight: "10px", fontSize: "large" }} />
                            <Heading label={selectedWorkspace ? selectedWorkspace?.name : 'Choose a Workspace'} variant="heading4" className="c-gray graphik-reg f20" />
                          </div>
                          <div>
                            <IoIosArrowDown />
                          </div>
                        </div>
                      </Dropdown.Toggle>
                      <Dropdown.Menu>
                        {workspaces && workspaces?.map((workspace) => (
                          <Dropdown.Item key={workspace?._id} eventKey={workspace?._id}>
                            {workspace?.name}
                          </Dropdown.Item>
                        ))}
                      </Dropdown.Menu>
                    </Dropdown>
                    <Dropdown
                      className="printExportBtnsDropdown"
                      onSelect={(eventKey) => setSelectedFolder(workspaceDocuments?.find(folder => folder._id === eventKey))}
                    >
                      <Dropdown.Toggle disabled={!selectedWorkspace?._id}>
                        <div className="w-100 d-flex justify-content-between">
                          <div className=" d-flex align-items-center">
                            <CiSearch style={{ marginRight: "10px", fontSize: "large" }} />
                            <Heading label={selectedFolder?._id ? selectedFolder?.name : 'Select Folder'} variant="heading4" className="c-gray graphik-reg f20" />
                          </div>
                          <div>
                            <IoIosArrowDown />
                          </div>
                        </div>
                      </Dropdown.Toggle>
                      <Dropdown.Menu>
                        {workspaceDocuments?.length === 0 ? (
                          <Dropdown.Item disabled>No folders found in this workspace</Dropdown.Item>
                        ) : (
                          workspaceDocuments && workspaceDocuments?.map((folder) => (
                            <Dropdown.Item key={folder?._id} eventKey={folder?._id}>
                              {folder?.name}
                            </Dropdown.Item>
                          ))
                        )}
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                  <div className="d-flex justify-content-end mt-2">
                    <Button
                      label={workspaceUploadLoading ? "Uploading To Workspace" : "Upload To Workspace"}
                      disable={!selectedFolder?._id || uploadedMessage ? true : false}
                      variant="blackBtn"
                      size="smallBtn"
                      onClick={() => sendPdfToWorkspaceFolders()}
                      isLoading={workspaceUploadLoading}
                    />
                  </div>

                  {uploadedMessage ? (
                    <div className="graphik-reg f14 mt-2 mx-2">
                      Uploaded Successfully! <span className="c-primary  cursor-pointer" onClick={() => { onHide(); setTimeout(() => { navigate(`/workspacesfile/workspacefiles?id=${selectedWorkspace?._id}`); }, 550); }}> View in Workspace</span>{" "}
                    </div>
                  ) : null}
                </div>

              </Tab>
            </Tabs>
          </div>
          <div className={Styles.doneBtn}>
            <Button label="Done" variant="blackBtn" size="smallBtn" onClick={() => onHide()} />
          </div >
        </div >
      </Col >
    </Row >
  );
};


export default Index;