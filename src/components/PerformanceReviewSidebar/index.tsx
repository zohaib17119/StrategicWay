import { useEffect, useMemo, useState } from "react";
import { useAuth } from "src/hooks/useAuth";
import { useAppDispatch, useAppSelector } from "src/store";
import { cultureGroupsFetchAction, lifeExperiencesFetchAction, skillsFetchAction } from "src/store/apps/global";
import Styles from "./styles.module.scss";
import { camelCaseString } from "src/utils/camelCase";

const professionalSkillIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/ProfessionalSkill.png"
const LifeExperienceIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/LifeExperience.png"
const CultureGroupIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/CultureGroup.png"

type PerformanceReviewSidebarProps = {
  user?: any;
};

const PerformanceReviewSidebar = ({ user: userProp }: PerformanceReviewSidebarProps) => {
  const { user: authUser } = useAuth() as any;
  const user = userProp || authUser;
  const dispatch = useAppDispatch();
  const { life_experiences, culture_groups, skills } = useAppSelector((state) => state.global);
  
  const [expandedSections, setExpandedSections] = useState({
    skills: false,
    experiences: false,
    groups: false,
  });

  useEffect(() => {
    if (!life_experiences?.length) {
      dispatch(lifeExperiencesFetchAction({ page: 1, limit: 100, query: '' }));
    }
    if (!culture_groups?.length) {
      dispatch(cultureGroupsFetchAction({ page: 1, limit: 100, query: '' }));
    }
    if (!skills?.length) {
      dispatch(skillsFetchAction({ page: 1, limit: 100, query: '' }));
    }
  }, [dispatch, life_experiences?.length, culture_groups?.length, skills?.length]);

  const resolveItems = (items: any[], lookup: any[]) => {
    if (!Array.isArray(items)) return [];
    return items
      .map((item) => {
        if (item && typeof item === 'object') return item;
        const id = String(item);
        const match = (lookup || []).find((entry) => entry?._id === id || entry?.id === id);
        return match ?? item;
      })
      .filter(Boolean);
  };

  // Extract dynamic data from user
  const professionalSkills = useMemo(() => {
    return resolveItems(user?.skills || [], skills);
  }, [user?.skills, skills]);

  const lifeExperiences = useMemo(() => {
    return resolveItems(user?.lifeExperience || [], life_experiences);
  }, [user?.lifeExperience, life_experiences]);

  const cultureGroups = useMemo(() => {
    return resolveItems(user?.cultureGroup || [], culture_groups);
  }, [user?.cultureGroup, culture_groups]);

  const toggleSection = (section: 'skills' | 'experiences' | 'groups') => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const renderSection = (
    title: string,
    items: any[],
    icon: string,
    sectionKey: 'skills' | 'experiences' | 'groups'
  ) => {
    const isExpanded = expandedSections[sectionKey];
    const displayItems = isExpanded ? items : items.slice(0, 3);
    const showViewAll = items.length > 3;
    const hasItems = items && items.length > 0;

    return (
      <>
        <div className="f16 graphik-medium mx-2">{title}</div>
        {hasItems && (
          <ul>
            {displayItems.map((item, index) => {
              const displayText = item?.title || item?.label || item?.value || item?.name || item?.text || (typeof item === 'string' ? item : '');
              return (
                <li key={item?._id || index} className="d-flex align-items-center gap-3">
                  <div>
                    <img fetchPriority="high" decoding="async" src={icon} alt="" />
                  </div>
                  <div className="f14 graphik-reg">{camelCaseString(displayText)}</div>
                </li>
              );
            })}
            {showViewAll && (
              <li 
                className="d-flex align-items-center gap-3 c-primary graphik-reg f12" 
                style={{ cursor: 'pointer' }}
                onClick={() => toggleSection(sectionKey)}
              >
                <div>{isExpanded ? 'View Less' : 'View All'}</div>
              </li>
            )}
          </ul>
        )}
        <div style={{ textAlign: "center" }}>
          <hr style={{ width: "100%", color: "#EFEFEF", height: "2px" }} />
        </div>
      </>
    );
  };

  return (
    <>
      <div className={Styles.SettingSidebarMainWrapper}>
        <div className={Styles.ProfileHeading}>Profile</div>
        
        {renderSection('Professional Skills', professionalSkills, professionalSkillIcon, 'skills')}
        {renderSection('Life Experiences', lifeExperiences, LifeExperienceIcon, 'experiences')}
        {renderSection('Culture Groups', cultureGroups, CultureGroupIcon, 'groups')}
      </div>
    </>
  );
};

export default PerformanceReviewSidebar;
