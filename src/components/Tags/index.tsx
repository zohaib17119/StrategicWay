import { TagsInput } from "react-tag-input-component";
import "./tags.css";
interface ITags {
  tags?: any;
  handleAddition?: any;
  handleTagClick?: any;
  handleDelete?: any;
  inputFieldPosition?: any;
  placeholder?: any;
  autofocus?: any;
  name?: any;
  customInputClasses?: any;
  customTagClasses?: any;
  beforeAddValidate?: any;
  onBlur?:any;
}

const Tags = ({
  tags,
  handleAddition,
  handleTagClick,
  handleDelete,
  inputFieldPosition,
  placeholder,
  autofocus,
  name,
  customInputClasses,
  customTagClasses,
  beforeAddValidate,
  onBlur,
  ...props
}: ITags) => {
  return (
    <TagsInput
      value={tags}
      onChange={handleAddition}
      name={name}
      placeHolder={placeholder}
      classNames={{
        input: `classTagInput ${customInputClasses}`,
        tag: `classTag ${customTagClasses}`,
      }}
      beforeAddValidate={beforeAddValidate}
      onBlur={onBlur}
      {...props}
    />
  );
};
export default Tags;
