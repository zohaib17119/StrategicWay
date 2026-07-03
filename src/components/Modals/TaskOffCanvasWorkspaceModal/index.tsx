import { useEffect, useState } from "react";
import { Modal, Row, Col } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import Search from "src/components/common/Search";
import RenderAvatar from "src/components/common/RenderAvatar";
import { capitalizeUppercaseSentence } from "src/utils/text";
import { RootState, useAppSelector } from "src/store";
import { Spinner } from 'react-bootstrap';
import { useWorkspace } from "src/hooks/form/useWorkspace";
import Button from 'src/components/common/Button'
import { domainConfig } from 'src/hooks/useDomainConfig';
const WorkspacePlaceholder = domainConfig.logos.favicon
const TaskOffCanvasWorkspace = ({ show, onHide, selectedWorkspace, setSelectedWorkspace, }) => {
    const { getWorkspacesForDropdown } = useWorkspace();
    const dropdownWorkspaces = useAppSelector((state : RootState) => state.Workspace.dropdownWorkspaces);
    const [AllWorkspaceList, setAllWorkspaceList] = useState([])
    const [Searchtext, setSearchtext] = useState("")
    const [Loading, setLoading] = useState(false)

    const handleChange = (e: any) => {
        const searchValue = e?.target?.value;
        setSearchtext(searchValue);
    }

    const SelectedUser = (user) => {
        if (selectedWorkspace[0]?._id !== user?._id) {
            setSelectedWorkspace([user])
        } else {
            setSelectedWorkspace([])
        }
    }

    const handleConfirm = () => {
        onHide()
        setSearchtext("")
        setAllWorkspaceList(dropdownWorkspaces)
    }

    useEffect(() => {
        if (Searchtext?.length > 2) {
            setLoading(true)
            const delay = setTimeout(async () => {
                const find = dropdownWorkspaces?.filter((el) => el?.name?.toLowerCase()?.includes(Searchtext?.toLowerCase()))
                setAllWorkspaceList(find)
                setLoading(false)

            }, 1200);
            return () => clearTimeout(delay);
        }
        else {
            setLoading(false)
            setAllWorkspaceList(dropdownWorkspaces)
        }
    }, [Searchtext]);

    useEffect(() => {
        if (!dropdownWorkspaces?.length) return
        setAllWorkspaceList(dropdownWorkspaces)
    }, [dropdownWorkspaces])

    return (
        <Modal
            show={show}
            onHide={() => handleConfirm()}
            aria-labelledby="contained-modal-title-vcenter"
            centered
            dialogClassName={Styles.AddGoalModal}
            contentClassName={Styles.AddGoalModalBody}
            scrollable
            size="lg"
            className="rounded-5">
            <div className={Styles.HeaderMainWrapper}>
                <div className="w-25">
                    <Heading label="Select Workspace" variant="heading3" customClasses="f24 graphik-semibold" />
                </div>
                <div className="w-50">
                    <Search onChange={handleChange} placeholder="Search Workspace" icon={true} variant="search1" iconColor="primary" />
                </div>
            </div>
            <Row className={`p-0 m-0 my-4 ${Styles.UserInfoMainWrapper}`}>
                {Loading ? <div className="text-center my-2"><Spinner animation="border" className='text-center' /></div>
                    : AllWorkspaceList?.length ? AllWorkspaceList?.map((el, index) => {
                        return (
                            <Col key={index} xl={2} lg={2} md={4} sm={8}  >
                                <div className={`${Styles.UserInfoMain} ${selectedWorkspace[0]?._id === el?._id ? Styles.Active : null}`} onClick={() => SelectedUser(el)}>
                                    <div>
                                        <RenderAvatar name={el?.name} image={el?.photoUri?.length ? el?.photoUri : WorkspacePlaceholder} size='medium' varaint='round' />
                                    </div>
                                    <div className={Styles.UserName} >{capitalizeUppercaseSentence(el?.name)}</div>
                                </div>
                            </Col>
                        )
                    }) : <p className='c-gray  f16 text-center'>No Workspace Found</p>}
            </Row>
            <Row className="mt-2 p-0 m-0">
                <Button label="Confirm"
                    onClick={() => handleConfirm()}
                    variant="filled"
                    color="primary"
                />
            </Row>
        </Modal>
    )
}

export default TaskOffCanvasWorkspace