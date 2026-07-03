import React from 'react';
import Styles from './ProfileSidebar.module.scss';

interface ISkill {
  name: string;
  icon: string;
}

interface IExperience {
  text: string;
  icon: string;
}

interface IGroup {
  name: string;
  icon: string;
}

interface IProfileSidebarProps {
  skills: ISkill[];
  experiences: IExperience[];
  groups: IGroup[];
}

const ProfileSidebar: React.FC<IProfileSidebarProps> = ({ skills, experiences, groups }) => {
  return (
    <div className={Styles.profileSidebar}>
      <div className={Styles.section}>
        <h3 className={Styles.sectionTitle}>Professional Skills</h3>
        <div className={Styles.itemList}>
          {skills.map((skill, index) => (
            <div key={index} className={Styles.item}>
              <span className={Styles.icon}>{skill.icon}</span>
              <span className={Styles.itemText}>{skill.name}</span>
            </div>
          ))}
        </div>
        <button className={Styles.viewAllBtn}>View all</button>
      </div>

      <div className={Styles.section}>
        <h3 className={Styles.sectionTitle}>Life Experiences</h3>
        <div className={Styles.itemList}>
          {experiences.map((exp, index) => (
            <div key={index} className={Styles.item}>
              <span className={Styles.icon}>{exp.icon}</span>
              <span className={Styles.itemText}>{exp.text}</span>
            </div>
          ))}
        </div>
        <button className={Styles.viewAllBtn}>View all</button>
      </div>

      <div className={Styles.section}>
        <h3 className={Styles.sectionTitle}>Culture Groups</h3>
        <div className={Styles.itemList}>
          {groups.map((group, index) => (
            <div key={index} className={Styles.item}>
              <span className={Styles.icon}>{group.icon}</span>
              <span className={Styles.itemText}>{group.name}</span>
            </div>
          ))}
        </div>
        <button className={Styles.viewAllBtn}>View all</button>
      </div>
    </div>
  );
};

export default ProfileSidebar;
