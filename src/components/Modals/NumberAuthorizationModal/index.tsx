
// File: NumberAuthorizationModal.tsx
import { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import Styles from "./styles.module.scss";
import { RxCross2 } from "react-icons/rx";
import Heading from "src/components/common/Heading";
import InputField from "src/components/common/Form/InputField";
import { useAuth } from "src/hooks/useAuth";
import SelectOne from "src/components/common/Form/SelectOne";
import { useRobiChatBot } from "src/hooks/form/UseRobiBot";
import Button from 'src/components/common/Button'

const usaAreaCodes = [
  { _id: "1", label: "202", value: "202" },
  { _id: "2", label: "212", value: "212" },
  { _id: "3", label: "213", value: "213" },
  { _id: "4", label: "305", value: "305" },
  { _id: "5", label: "415", value: "415" },
  { _id: "6", label: "310", value: "310" },
  { _id: "7", label: "404", value: "404" },
  { _id: "8", label: "617", value: "617" },
  { _id: "9", label: "713", value: "713" },
  { _id: "10", label: "702", value: "702" },
  { _id: "11", label: "773", value: "773" },
  { _id: "12", label: "808", value: "808" },
];

const NumberAuthorizationModal = ({ show, onHide }) => {
  const [selectedAreaCode, setSelectedAreaCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingNumber, setIsFetchingNumber] = useState(false);

  const {
    getRobiPhoneNumber,
    updatePhoneNumber,
    store: { getPhoneNumber },
  } = useRobiChatBot();
  const { user: currentUser, form: { control } } = useAuth()

  useEffect(() => {
    if (!selectedAreaCode) return;

    const fetchPhoneNumber = async () => {
      setIsFetchingNumber(true);
      try {
        await getRobiPhoneNumber({ areaCode: selectedAreaCode, name: `${currentUser?._id}` });
      } catch (error) {
        console.error("Error fetching phone number:", error);
      } finally {
        setIsFetchingNumber(false);
      }
    };
    fetchPhoneNumber();
  }, [selectedAreaCode]);

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    if (!getPhoneNumber?.message?.phone) {
      console.warn("Phone number is not available");
      setIsLoading(false);
      return;
    }
    try {
      let body = {
        id: getPhoneNumber?.message?._id,
        number: getPhoneNumber?.message?.phone,
        orgId: getPhoneNumber?.message?.name,
        provider: "twilio"
      }
      await updatePhoneNumber(body);
    } catch (error) {
      console.error("Error updating phone number:", error);
    } finally {
      setIsLoading(false);
      onHide();
    }
  };

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      dialogClassName={Styles.AddGoalModal}
      contentClassName={Styles.AddGoalModalBody}
      scrollable
      size="lg"
    >
      <Modal.Body>
        <form onSubmit={onSubmit}>
          <div>
            <div
              className="text-end mt-0 cursor-pointer"
              onClick={onHide}
            >
              <RxCross2 />
            </div>
            <Heading
              label="Authorize Number"
              variant="heading1"
              customClasses="f32 graphik-semibold"
            />
            <div className="f16 graphik-reg">
              Select your Area code from the dropdown below.
            </div>
            <div className="mt-3">
              <SelectOne
                value={
                  usaAreaCodes.find(
                    (code) => code.value === selectedAreaCode
                  ) || null
                }
                onChange={(e) => setSelectedAreaCode(e.value)}
                options={usaAreaCodes}
                placeholder={
                  selectedAreaCode
                    ? `Selected: ${selectedAreaCode}`
                    : "Select Your Area Code"
                }
                variant="round"
                customClasses="mb-2 mt-3"
              />
            </div>
            <div className="mt-3">
              <InputField
                control={control}
                type="number"
                name="number"
                placeholder={`${isFetchingNumber
                  ? "Loading..."
                  : getPhoneNumber?.message?.phone || "Not Available"
                  }`}
                varaint="borderBottom"
                disabled={isFetchingNumber}
              />
            </div>
            <Button
              variant="filled"
              label={!isLoading ? "Add Number" : "Adding..."}
              color="secondary"
              size="large"
              type="submit"
              customClasses="mt-3"
            />
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default NumberAuthorizationModal;
