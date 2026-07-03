import React from 'react';
import { Dropdown } from 'react-bootstrap'
import { GoUpload } from 'react-icons/go'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Button from "src/components/common/Button";
import Search from 'src/components/common/Search'
import { CustomMenuProps, CustomToggleProps } from 'src/types/workspace'

import './style.scss'
import { RootState, useAppSelector } from 'src/store'
import { FaPlus } from 'react-icons/fa'

interface WorkspaceSubHeaderProps {
    searchLabel?: string
    setSearchText?: (text: string) => void
};

const WorkspaceSubHeader = ({ searchLabel = "Search", setSearchText }: WorkspaceSubHeaderProps) => {
    const workspace = useAppSelector((state : RootState) => state.Workspace.workspace);
    const [params] = useSearchParams();
    const navigate = useNavigate();
    const workspace_id = params.get("id") || params.get('workspace_id');

    const CustomToggle = React.forwardRef(
        (
            { children, onClick }: CustomToggleProps,
            ref: React.Ref<HTMLAnchorElement>
        ) => (
            <Button
                variant="filled"
                label={`Create New`}
                color="primary"
                size="medium"
                prefixicon={<FaPlus />}
                ref={ref}
                onClick={(e: any) => {
                    e.preventDefault();
                    onClick(e);
                }}
                customClasses='btn_font create_new_btn'
            >
                {children}
            </Button>
        )
    );

    const CustomMenu = React.forwardRef(
        (
            { style, className, labeledBy }: CustomMenuProps,
            ref: React.Ref<HTMLDivElement>
        ) => {
            return (
                <div
                    ref={ref}
                    style={style}
                    className={className}
                    aria-labelledby={labeledBy}
                >
                    {/* <Dropdown.Item onClick={() => setOpenNewFolderModal(true)}>
                        New Folder
                    </Dropdown.Item> */}
                    <Dropdown.Item onClick={() => navigate(`/workspacesfile/createpoll?workspace_id=${workspace_id}`)}>
                        New Poll
                    </Dropdown.Item>
                    <Dropdown.Item onClick={() => navigate(`/workspacesfile/agenda?id=${workspace_id}`)}>
                        New Document
                    </Dropdown.Item>
                    {/* <Dropdown.Item>Choose from Template</Dropdown.Item> */}
                </div>
            );
        }
    );

    return (
        <div className="subheader_container">
            <Link
                to={`/workspacesfile/workspacefilesUpload?workspace_id=${workspace?._id}`}
            >
                <Button
                    variant="filled"
                    label={`Upload Files`}
                    prefixicon={<GoUpload style={{ height: "19px", width: "18px" }} />}
                    color="secondary"
                    size="medium"
                    customClasses='me-2 ms-0 btn_font upload_file_btn'
                />
            </Link>

            <Dropdown>
                <Dropdown.Toggle
                    as={CustomToggle}
                    variant="transparent"
                    id="dropdown-create-folder"
                ></Dropdown.Toggle>

                <Dropdown.Menu align={'end'} as={CustomMenu} className='dropdown-menu-custom-width'></Dropdown.Menu>
            </Dropdown>

            <div className="wc_search">
                <Search
                    placeholder={searchLabel}
                    icon={true}
                    variant="search1"
                    onChange={(e: any) => setSearchText(e.target.value)}
                    
                />
            </div>
        </div>
    )
}

export default WorkspaceSubHeader