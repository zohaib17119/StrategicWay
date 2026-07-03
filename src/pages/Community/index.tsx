import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "src/hooks/useAuth";


const Community = () => {
  const navigate = useNavigate();
    const { user } = useAuth();

  useEffect(()=>{
    navigate(`/community/profile/${user._id}`)
  },[])
  return (
    <></>
  )
};

export default Community;