import { useMemo, useState } from 'react';
import styles from './EmployeeProfileSections.module.scss';

type ProfileSection = {
  icon?: string;
  label: string;
  value?: string;
};

type EmployeeProfileSectionsProps = {
  user: any;
};

const EmployeeProfileSections = ({ user }: EmployeeProfileSectionsProps) => {
  const [expandedSections, setExpandedSections] = useState<{
    professionalSkills: boolean;
    lifeExperiences: boolean;
    cultureGroups: boolean;
  }>({
    professionalSkills: false,
    lifeExperiences: false,
    cultureGroups: false,
  });

  const professionalSkills = useMemo(() => {
    const skills = user?.professionalSkills || user?.skills || [];
    return Array.isArray(skills) ? skills : [];
  }, [user]);

  const lifeExperiences = useMemo(() => {
    const experiences = user?.lifeExperiences || user?.experiences || [];
    return Array.isArray(experiences) ? experiences : [];
  }, [user]);

  const cultureGroups = useMemo(() => {
    const groups = user?.cultureGroups || user?.groups || [];
    return Array.isArray(groups) ? groups : [];
  }, [user]);

  const toggleSection = (section: 'professionalSkills' | 'lifeExperiences' | 'cultureGroups') => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const renderSection = (
    title: string,
    items: ProfileSection[],
    sectionKey: 'professionalSkills' | 'lifeExperiences' | 'cultureGroups'
  ) => {
    if (!items || items.length === 0) return null;

    const isExpanded = expandedSections[sectionKey];
    const displayItems = isExpanded ? items : items.slice(0, 3);
    const showViewAll = items.length > 3;

    return (
      <div className={styles.profileSection}>
        <h3 className={styles.sectionTitle}>{title}</h3>
        <div className={styles.sectionItems}>
          {displayItems.map((item, index) => (
            <div key={index} className={styles.sectionItem}>
              {item.icon && (
                <span className={styles.itemIcon}>{item.icon}</span>
              )}
              <span className={styles.itemLabel}>
                {item.label || item.value || (typeof item === 'string' ? item : '')}
              </span>
            </div>
          ))}
        </div>
        {showViewAll && (
          <button
            type="button"
            className={styles.viewAllBtn}
            onClick={() => toggleSection(sectionKey)}
          >
            {isExpanded ? 'Show Less' : 'View all'}
          </button>
        )}
      </div>
    );
  };

  return (
    <div className={styles.profileSectionsContainer}>
      {renderSection('Professional Skills', professionalSkills, 'professionalSkills')}
      {renderSection('Life Experiences', lifeExperiences, 'lifeExperiences')}
      {renderSection('Culture Groups', cultureGroups, 'cultureGroups')}
    </div>
  );
};

export default EmployeeProfileSections;
