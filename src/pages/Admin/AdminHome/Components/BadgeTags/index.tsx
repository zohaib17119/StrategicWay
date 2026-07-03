import React from 'react';
import Styles from './styles.module.scss';

interface ReportWidgetProps {
  title: string;
  value: string;
}

const BadgeTags = ({ widgets }: { widgets: ReportWidgetProps[] }) => {
  return (
    <>
    <div className={Styles.BadgesWrapper}>
      {widgets.map((widget, index) => (
        <div key={index} className={Styles.card}>
          <div className={Styles.cardContent}>
            <p>{widget.title}</p>
            <h3>{widget.value}</h3>
          </div>
        </div>
      ))}
      </div>
    </>
  );
};

export default BadgeTags;