import { AsyncPaginate } from "react-select-async-paginate";
import "./style.css";

interface ISelectOneOption {
  _id: string | number;
  title?: string | number;
  name?: string | number;
  label?: string;
  jobTitle?: string;
  applicantName?: string;
  firstName?: string;
  lastName?: string;
  first_name?: string;
  image?: string;
  noOptionMessage?: string;
}

interface ISelectAsyncPaginate {
  options?: ISelectOneOption[];
  value: ISelectOneOption | {};
  onChange: (e: any) => void;
  placeholder?: string;
  getOptionLabel?: any;
  getOptionValue?: any;
  multiple?: boolean;
  variant?: "round" | "squared" | "bottomOutline" | "withoutOutLine";
  addable?: boolean;
  customClasses?: string;
  label?: string;
  name?: string;
  disabled?: boolean;
  noOptionMessage?: string;
  getDataWithPaginationAndSearch: Function;
}

const SelectAsyncPaginate = ({
  multiple = false,
  options,
  variant = "round",
  addable = false,
  customClasses = " ",
  disabled = false,
  noOptionMessage = "",
  getDataWithPaginationAndSearch,
  ...props
}: ISelectAsyncPaginate) => {
  const loadOptions = async (searchQuery, loadedOptions, { page }) => {
    try {
      // Perform an asynchronous operation to fetch options
      const response = await getDataWithPaginationAndSearch(
        `page=${page}&limit=10&searchQuery=${searchQuery}`
      );

      return {
        options: response.map((option: any) => ({
          value: option?._id,
          label:
            option?.title ||
            option?.name ||
            option?.jobTitle ||
            option?.applicantName ||
            option?.firstName + " " + option?.lastName,
        })),
        hasMore: response?.length > 0 ? true : false,
        additional: {
          page: page + 1,
        },
      };
    } catch (error) {
      return {
        options: [],
        hasMore: false,
      };
    }
  };
  return (
    <AsyncPaginate
      value={props.value}
      isMulti={multiple}
      onChange={props.onChange}
      loadOptions={loadOptions}
      placeholder={props.placeholder || "Select ... "}
      className={`selectOneMain_qambar ${variant} ${customClasses}`}
      debounceTimeout={300} // Optional: debounceTimeout for input
      isDisabled={disabled}
      noOptionsMessage={({ inputValue: string }) => noOptionMessage}
      additional={{
        page: 1, // Optional: initial page number
      }}
    />
  );
};

export default SelectAsyncPaginate;
