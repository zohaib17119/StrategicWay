/* eslint-disable @typescript-eslint/no-explicit-any */
function MediaSelector(props:any) {
  return (
    <div>
      <input 
        type="file" 
        id="media-input" 
        accept="image/*" 
        onChange={props.handleAttachedMediaChange}
        ref={props.handleRef}
      />
    </div>
  );
}

export default MediaSelector;