import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, } from 'swiper/modules';
import Styles from "../styles.module.scss";
import { ISubSpaceChatList } from "src/types";
import { Dropdown } from "react-bootstrap";
import { BsChevronDown } from "react-icons/bs";

interface ISubspacesViewProps {
  subSpaces: ISubSpaceChatList[];
  handleRedirectToSubSpace: Function;
}
const SubspacesView = ({
  subSpaces,
  handleRedirectToSubSpace
}: ISubspacesViewProps) => {

  return (
    <Dropdown className={`${Styles.dots}`} onClick={(e) => { }}>
      <Dropdown.Toggle className={Styles.dotIcon}>
        Subspaces <BsChevronDown />
      </Dropdown.Toggle>
      <Dropdown.Menu className={Styles.dropdownMenu}>
        {subSpaces?.length ? (
          subSpaces.map((subSpace) => {
            return (
              <Dropdown.Item
                className={`cursor-pointer ${Styles.innerSubSpace} ${Styles.innerSubSpaceBold}`}
                onClick={() => handleRedirectToSubSpace(subSpace)}
              >
                {" "}
                # {subSpace.name}{" "}
              </Dropdown.Item>
            );
          })
        ) : (
          <div className={Styles.emptyDropdownItem}>No subspace found</div>
        )}

      </Dropdown.Menu>
    </Dropdown>
   
  );
};

export default SubspacesView;
