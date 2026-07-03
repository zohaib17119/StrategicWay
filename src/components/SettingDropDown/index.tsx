import { Dropdown } from "react-bootstrap"; //
import { IoSettingsOutline } from "react-icons/io5";
import Styles from "./styles.module.scss";
import { CustomToggleProps } from "src/types/workspace";
import React from "react";

const SettingsDropdown = (props) => {

  const CustomSortToggle = React.forwardRef(
    (
      { children, onClick }: CustomToggleProps,
      ref: React.Ref<HTMLAnchorElement>
    ) => (
      <div
        className="d-flex align-items-center justify-content-space-between c-primary cursor-pointer"
        onClick={(e: any) => {
          e.preventDefault();

          onClick(e);
        }}
      >

        <span className="mx-1">
          <IoSettingsOutline className="c-gray" />
        </span>
      </div>
    )
  );

  return (
    <Dropdown className={Styles.SpacesDropdown}>
      <Dropdown.Toggle as={CustomSortToggle} />


      <Dropdown.Menu className={Styles.SpacesDropdownMenu}>
        {props?.showAddTeamMember && (
          <Dropdown.Item href="#" onClick={props.addTeamMemberClick}>
            Add Team Member
          </Dropdown.Item>
        )}
        {props?.showDeleteSubSpaceMember && (
          <Dropdown.Item href="#" onClick={props.removeSubspaceClick}>
            Delete Subspace
          </Dropdown.Item>
        )}
        {props?.showTeamMember && (
          <Dropdown.Item href="#" onClick={props.teamMemberClick}>
            Team Members
          </Dropdown.Item>
        )}
        {props?.showAddNewSubSpace && (
          <Dropdown.Item href="#" onClick={props.click}>
            New subspace
          </Dropdown.Item>
        )}
      </Dropdown.Menu>
    </Dropdown >
  );
};

export default SettingsDropdown;
