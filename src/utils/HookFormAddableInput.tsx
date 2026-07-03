import { FaPlus } from "react-icons/fa";
import { RiCloseFill } from "react-icons/ri";

const AddableInput = ({  values, onChange,  Styles, name }) => {
  const handleAddItem = () => {
    onChange([...values, ""]); // Add an empty input
  };

  const handleInputChange = (index, event) => {
    const newValues = [...values];
    newValues[index] = event.target.value; // Update the specific input value
    onChange(newValues);
  };

  const handleRemoveItem = (index) => {
    const newValues = [...values];
    newValues.splice(index, 1); // Remove the specific input
    onChange(newValues);
  };

  return (
    <>
      {values && values?.map((value, index) => {
        return (
          <div className={"d-flex align-items-center"} >
            <div className="my-2" style={{ width: '100%' }}>
              <input className={Styles.RegularInput}
                onChange={(e) => handleInputChange(index, e)}
                value={value}
                name={`${name}[${index}]`} // Dynamically set the name with index
              />
            </div>
            {values?.length > 1 && (
              <RiCloseFill className={Styles.addItemFieldDeleting} onClick={() => handleRemoveItem(index)} />
            )}
          </div>
        )
      })}
      <div className={Styles.AddItemMainWrapper} onClick={handleAddItem}>
        <FaPlus className='f18' />
        <div className='f16'>Add Item</div>
      </div>
    </>
  );
};

export default AddableInput;
