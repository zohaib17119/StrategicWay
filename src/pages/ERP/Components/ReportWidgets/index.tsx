import Styles from './style.module.scss';

interface ReportWidgetProps {
  title: string;
  value: string;
}

const ReportWidgets = ({ widgets }: { widgets: ReportWidgetProps[] }) => {
  return (
    <>
      {widgets.map((widget, index) => (
        <div key={index} className={Styles.card}>
          <div className={Styles.cardContent}>
            <p>{widget.title}</p>
            <h3>{widget.value}</h3>
          </div>
        </div>
      ))}
    </>
  );
};

export default ReportWidgets;