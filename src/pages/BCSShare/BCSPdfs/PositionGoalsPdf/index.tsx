
interface PositionGoalsProps {
  subCategories: any[];
}

const PositionGoalsPdf: React.FC<PositionGoalsProps> = ({ subCategories }) => {
  return (
    <div>
      {subCategories.map((subCategory) => {
        if (subCategory.questions.type === 'POSITION_GOALS') {
          return (
            <ul className="f14 c-black mt-1" key={subCategory._id}>
              {subCategory.questions.answers.answer.map((answer) => (
                <li className="f14 graphik-reg" style={{ listStyle: 'disc' }} key={answer._id}>
                  {answer.title}
                </li>
              ))}
            </ul>
          );
        }
        return null;
      })}
    </div>
  );
};

export default PositionGoalsPdf;
