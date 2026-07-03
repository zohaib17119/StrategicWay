//@ts-nocheck
import React, { useState , useEffect} from 'react'
import './LiveEvent.css'

import { useEvent } from "src/hooks/form/useEvent";
import { useAuth } from "../../hooks/form/useAuth";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from 'src/store';


const index = () => {
  const [value, setvalue] = useState(1);
  const { getEventById, store: { event } } = useEvent();
  const { addEventListener } = useEvent();
    const { permission, user } = useAuth();


  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    getEventById(id);

  }, [event]);


  const handleclick = (e) => {
    setvalue(e)
  }
  function stringToColor(string) {
    let hash = 0;
    let i;

    /* eslint-disable no-bitwise */
    for (i = 0; i < string.length; i += 1) {
      hash = string.charCodeAt(i) + ((hash << 5) - hash);
    }

    let color = '#';

    for (i = 0; i < 3; i += 1) {
      const value = (hash >> (i * 8)) & 0xff;
      color += `00${value.toString(16)}`.slice(-2);
    }
    /* eslint-enable no-bitwise */

    return color;
  }
  function stringAvatar(name: string) {
    return {
      sx: {
        bgcolor: stringToColor(name),
      },
      children: `${name.split(' ')[0][0]}${name.split(' ')[1][0]}`,
    };
  }


  const navigate = useNavigate();
  const handleLeaveQuietly = () => {
    (async () => {
      const body = {
        _id: event._id,
        userId : user["_id"],
        action_type : "remove"
      };
      await addEventListener(body);
      navigate(`/events/`);
    })();
  };
  return (
    <div className='interviewspace_main_wrapper'>
      <div className="interviewer_question_section">
        <div className="interview_header">
          <div className="interview_name">
            <h2>{event.name}</h2>
          </div>

        </div>


        <div className="interview_screen">

        <div>
        <div>
          Speakers

          <div className="speaker_main">
                {event.hosts?.map((host, index) => (
                  <div className="speaker_user_img" key={index}>
                    <img fetchPriority="high" decoding="async"loading="lazy" src={host.profilePicUrl} alt="" />
                    <div className="speaker_user_name">
                      <p>{host.first_name}</p>
                    </div>
                  </div>

                ))}
            </div>
        </div>

        <div className="listeners_container">
          Listeners

          <div className="speaker_main">
                {event.listeners?.map((listener, index) => (
                  <div className="speaker_user_img" key={index}>
                    <img fetchPriority="high" decoding="async"loading="lazy" src={listener.profilePicUrl} alt="" />
                    <div className="speaker_user_name">
                      <p>{listener.first_name}</p>
                    </div>
                  </div>
                ))}
            </div>
        </div>

        <div className="interview_end_btn leave_btn">
            <button onClick={handleLeaveQuietly}>Leave Quietly</button>
          </div>


          {/* <div class="gray-line"></div> */}
        </div>
          {/* <VideoRoom /> */}

        </div>

        <div className="interview_footer">
        </div>
      </div>
    </div>
  )
}

export default index
