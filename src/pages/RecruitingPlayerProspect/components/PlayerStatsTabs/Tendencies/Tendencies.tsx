import TextEditor from "../../TextEditor/TextEditor";
interface ITendencies{
  sportsTeam?:any,
  sportsType?:any,
  textEditorHeading?:string,
  textEditorHeight?:string,
  playerData?:any
}

const Tendencies = ({playerData, sportsTeam, sportsType,textEditorHeading,textEditorHeight }:ITendencies) => {
  return (
    <div>
      <TextEditor playerData={playerData} sportsType={sportsType} textEditorHeading={textEditorHeading} textEditorHeight={textEditorHeight}/>
    </div>
  );
};

export default Tendencies;
