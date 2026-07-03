import React, { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import { FaCheck, FaSearch, FaTimes } from "react-icons/fa"; // Import icons
import Styles from "./styles.module.scss";
import Button from "src/components/common/Button";
import { useAppSelector } from "src/store";
import { useGds } from "src/hooks/form/useGds";

// Define the interface for email items
interface EmailItem {
    _id: string;
    email: string;
}

interface EmailModalProps {
    show: boolean;
    onClose: () => void;
    checkedEmails: string[];
    setCheckedEmails: (emails: string[]) => void;
    onSubmit: () => void;
    emailItems: EmailItem[]; // Email items passed from the parent
}

const EmailModal: React.FC<EmailModalProps> = ({
    show,
    onClose,
    checkedEmails,
    setCheckedEmails,
    onSubmit,
    emailItems,
}) => {
    const [searchText, setSearchText] = useState(""); // State for search input
    const [filteredEmailItems, setFilteredEmailItems] = useState<EmailItem[]>([]);
    const status = useAppSelector((state) => state.gds.allBusinessStatus); // Get status from Redux store
    const sendBusinessMailStatus = useAppSelector((state) => state.gds.sendBusinessMailStatus);
    const { store: { allBusinessMail }, fetchAllBusinessMails } = useGds();

    // Fetch all business mails when the component mounts
    useEffect(() => {
        clearSearch();
        fetchAllBusinessMails();
    }, []);

    // Use allBusinessMail for the first render, then rely on emailItems prop
    useEffect(() => {
        const source = emailItems.length > 0 ? emailItems : allBusinessMail;
        setFilteredEmailItems(
            searchText
                ? source.filter((item) =>
                    item.email.toLowerCase().includes(searchText.toLowerCase())
                )
                : source
        );
    }, [emailItems, allBusinessMail, searchText]);

    const handleItemClick = (email: string) => {
        if (checkedEmails.includes(email)) {
            setCheckedEmails(checkedEmails.filter((e) => e !== email));
        } else {
            setCheckedEmails([...checkedEmails, email]);
        }
    };

    const clearSearch = () => {
        setSearchText(""); // Clear the search input
    };

    const handleClose = () => {
        clearSearch(); // Clear search when modal is closed
        onClose(); // Call the original onClose handler
    };

    const handleSubmit = () => {
        clearSearch();
        onSubmit(); 
        onClose();
    };

    return (
        <Modal show={show} onHide={handleClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>Select Emails</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {/* Search Input */}
                <div className={`${Styles.searchContainer} mb-3`}>
                    <FaSearch className={Styles.searchIcon} /> {/* Search Icon */}
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search by email"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        disabled={status === "pending"}
                    />
                    {searchText && (
                        <FaTimes
                            className={Styles.clearIcon}
                            onClick={clearSearch}
                        />
                    )}
                </div>

                {/* Email List */}
                <div className={Styles.emailList}>
                    {status === "pending" ? (
                        <div className={Styles.skeletonLoader}>
                            {Array.from({ length: 5 }).map((_, index) => (
                                <div key={index} className={Styles.skeletonItem}></div>
                            ))}
                        </div>
                    ) : (
                        filteredEmailItems?.map((email) => (
                            <div
                                key={email._id}
                                className={`${Styles.emailItem} ${checkedEmails.includes(email.email) ? Styles.selected : ""
                                    }`}
                                onClick={() => handleItemClick(email.email)} // Handle selection on click
                            >
                                <span className={Styles.emailText}>{email.email}</span>
                                {checkedEmails.includes(email.email) && (
                                    <FaCheck className={Styles.checkIcon} /> // Check icon for selected items
                                )}
                            </div>
                        ))
                    )}
                </div>
            </Modal.Body>
            <Modal.Footer>
                <Button
                    label={sendBusinessMailStatus === "pending" ? "Submitting..." : "Submit"}
                    onClick={handleSubmit}
                    disabled={sendBusinessMailStatus === "pending"} // Disable button while loading
                    iconLocation="right"
                    icon={
                        sendBusinessMailStatus === "pending" ? (
                            <span className="spinner-border spinner-border-sm" />
                        ) : undefined
                    }
                />
            </Modal.Footer>
        </Modal>
    );
};

export default EmailModal;
