import { Dropdown } from "react-bootstrap";
import Styles from "./styles.module.scss";
import { HiOutlineDotsHorizontal } from "react-icons/hi";

export const ColorCard = ({ hex, name, onEdit, onDelete, onCopyHex }) => (
    <div className={Styles.card}>
        <div className={Styles.colorBox} style={{ backgroundColor: hex }} />
        <div className={Styles.cardText}>
            <div>
                <div>{hex}</div>
                <div className="c-gray graphik-reg small">{name || hex}</div>
            </div>
            <div>
                <Dropdown className={`${Styles.dots}`} onClick={(e) => e.stopPropagation()}>
                    <Dropdown.Toggle className={Styles.dotIcon}>
                        <HiOutlineDotsHorizontal />
                    </Dropdown.Toggle>
                    <Dropdown.Menu className={Styles.dropdownMenu}>
                        <Dropdown.Item onClick={onCopyHex}>
                            Copy Hex
                        </Dropdown.Item>
                        <Dropdown.Item onClick={onEdit}>
                            Edit
                        </Dropdown.Item>
                        <Dropdown.Item onClick={onDelete}>
                            Delete
                        </Dropdown.Item>
                    </Dropdown.Menu>
                </Dropdown>
            </div>
        </div>
    </div>
);

export const ImageCard = ({ name, url, onView, onEdit, onDelete }) => (
    <div className={Styles.card}>
        <img fetchPriority="high" decoding="async"src={url} alt={name} className={Styles.imageThumb} />
        <div className={Styles.cardText}>
            <div>{name}</div>
            <div>
                <Dropdown className={`${Styles.dots}`} onClick={(e) => e.stopPropagation()}>
                    <Dropdown.Toggle className={Styles.dotIcon}>
                        <HiOutlineDotsHorizontal />
                    </Dropdown.Toggle>
                    <Dropdown.Menu className={Styles.dropdownMenu}>
                        <Dropdown.Item onClick={onView}>
                            View
                        </Dropdown.Item>
                        <Dropdown.Item onClick={onEdit}>
                            Edit
                        </Dropdown.Item>
                        <Dropdown.Item onClick={onDelete}>
                            Delete
                        </Dropdown.Item>
                    </Dropdown.Menu>
                </Dropdown>
            </div>
        </div>
    </div>
);

export const FontCard = ({ name, url, text, onView, onEdit, onDelete }) => (
    <div className={Styles.card}>
        <div className={`f24 mt-3 m-auto graphik-reg ${Styles.cardText}`}>
            {text || url || name}
        </div>
        <div className={Styles.cardText}>
            <div>{name}</div>
            <div>
                <Dropdown className={`${Styles.dots}`} onClick={(e) => e.stopPropagation()}>
                    <Dropdown.Toggle className={Styles.dotIcon}>
                        <HiOutlineDotsHorizontal />
                    </Dropdown.Toggle>
                    <Dropdown.Menu className={Styles.dropdownMenu}>
                        <Dropdown.Item onClick={onView}>
                            View
                        </Dropdown.Item>
                        <Dropdown.Item onClick={onEdit}>
                            Edit
                        </Dropdown.Item>
                        <Dropdown.Item onClick={onDelete}>
                            Delete
                        </Dropdown.Item>
                    </Dropdown.Menu>
                </Dropdown>
            </div>
        </div>
    </div>
);

export const AddCard = ({ onClick, label = "Add Item" }) => (
    <div className={`${Styles.card} ${Styles.addCard}`} onClick={onClick}>
        <div className="text-center">
            <span className="c-primary f24 graphik-reg">+</span>
            <div className={`c-primary mt-2 graphik-reg f12 ${Styles.addCardLabel}`}>{label}</div>
        </div>
    </div>
);