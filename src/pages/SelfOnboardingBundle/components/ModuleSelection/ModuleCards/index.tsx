import styles from './styles.module.scss';
import Heading from 'src/components/common/Heading';

const ModuleCards = ({ title, description, selected, onSelect }: { title: string; description: string; selected: boolean; onSelect: () => void }) => {
    return (
        <div className={`${styles.card} ${selected ? styles.selected : ''}`} onClick={onSelect}>
            <div className={styles.checkbox}>
                <Heading label={title} className="f13 c-secondary" />
                <input type="checkbox" checked={selected} readOnly />
            </div>
            <div className={`${styles.content} mt-2`}>
                <p className="f13 graphik-reg">{description}</p>
            </div>
        </div>
    );
};

export default ModuleCards;
