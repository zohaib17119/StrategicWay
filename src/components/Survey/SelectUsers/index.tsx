/* eslint-disable react/prop-types */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, memo } from "react";
import { useAuth } from "src/hooks/form/useAuth";
import TextArea from "src/components/common/TextArea";
import Select from "react-select";
import makeAnimated from "react-select/animated";
import FloatingInput from "src/components/common/Form/FloatingForms/FloatingInput";
import { useAppSelector } from "src/store";
const animatedComponents = makeAnimated();

const Index = ({
  setSelectedUsers,
  selectedUsers,
  ...props
}: {
  surveyValues: {
    name: string;
    description: string;
    assigned: string;
  };
  setSelectedUsers: any;
  selectedUsers: any;
  props: any;
  setSurveyValues: any;
}) => {
  const {
    fetchAllUsers,
  } = useAuth(null);
  const userList = useAppSelector((state) => state.auth.userList);

  useEffect(() => {
    fetchAllUsers({});
  }, []);

  const options = userList?.map((user) => {
    return {
      // @ts-ignore: Ignoring TSLint Warnings
      key: user._id,
      // @ts-ignore: Ignoring TSLint Warnings
      value: user.firstName,
      // @ts-ignore: Ignoring TSLint Warnings
      label: user.firstName,
    };
  });

  useEffect(() => {
    // @ts-ignore: Ignoring TSLint Warnings
    if (!userList.length || !props.surveyValues.assigned.length) return;

    const filter = userList.filter((user) => {
      // @ts-ignore: Ignoring TSLint Warnings
      return props?.surveyValues?.assigned?.some((el: any) => {
        // @ts-ignore: Ignoring TSLint Warnings
        return user._id === el;
      });
    });

    const defaultValue = filter?.map((user) => {
      return {
        // @ts-ignore: Ignoring TSLint Warnings
        key: user._id,
        // @ts-ignore: Ignoring TSLint Warnings
        value: user.firstName,
        // @ts-ignore: Ignoring TSLint Warnings
        label: user.firstName,
      };
    });

    setSelectedUsers(defaultValue);
  }, [userList]);

  return (
    <div>
      <div>
        <FloatingInput
          type="text"
          label="Name"
          name="title"
          // @ts-ignore: Ignoring TSLint Warnings
          value={props?.surveyValues?.name}
          onChange={(e) =>
            // @ts-ignore: Ignoring TSLint Warnings
            props.setSurveyValues({
              // @ts-ignore: Ignoring TSLint Warnings
              ...props.surveyValues,
              name: e.target.value,
            })
          }
        />
      </div>
      <div>
        <TextArea
          type="text"
          label="Description"
          // @ts-ignore: Ignoring TSLint Warnings
          name="title"
          // @ts-ignore: Ignoring TSLint Warnings
          placeholder=" "
          // @ts-ignore: Ignoring TSLint Warnings
          value={props.surveyValues.description}
          onChange={(e) =>
            // @ts-ignore: Ignoring TSLint Warnings
            props.setSurveyValues({
              // @ts-ignore: Ignoring TSLint Warnings
              ...props.surveyValues,
              description: e.target.value,
            })
          }
        />
      </div>
      <p className="c-primary graphik-semibold ">Select Users</p>
      <Select
        options={options}
        value={selectedUsers}
        closeMenuOnSelect={false}
        components={animatedComponents}
        className="react-select-container-qambar"
        onChange={(e: any) => setSelectedUsers(e)}
        isMulti={true}
      />
    </div>
  );
};

export default memo(Index);
