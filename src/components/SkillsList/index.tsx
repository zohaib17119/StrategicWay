import Styles from "./styles.module.scss";
import { lazy, useState } from "react";
import { ReactNode } from "react";
const Skill = lazy(() => import("../common/Skill"));
import Heading from "../common/Heading";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const SkillsList = (props: {
  expandByDefault?: boolean;
  categoryName: string;
  skills: {
    label: string;
    icon: ReactNode;
  }[];
}) => {
  const [expand, setExpand] = useState(() => props.expandByDefault);
  const displayUntil = () => (expand ? props.skills.length : 3);
  const toggleExpand = (): void => setExpand((prev) => !prev);
  return (
    <>
      <Heading label={props.categoryName} variant="heading4" />
      <ul className={Styles.menList}>
        {props.skills.slice(0, displayUntil()).map((skill) => {
          return <Skill key={skill.label} icon={skill.icon} label={skill.label} />;
        })}
      </ul>
      {props.skills.length > 3 && (
        <div
          className={Styles.viewAllBtn + " " + Styles.viewAllContainer}
          onClick={toggleExpand}
        >
          <span>View All</span>
          {!expand && <FaChevronDown />}
          {expand && <FaChevronUp />}
        </div>
      )}
    </>
  );
};

export default SkillsList;
