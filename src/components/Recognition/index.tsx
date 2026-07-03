import { useState, useEffect } from 'react'
import Styles from './styles.module.scss'
import Heading from '../../components/common/Heading';
const blankProfile = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/blankProfile.jpg";
import RecognitionUserList from '../RecognitionUserList';
import moment from 'moment';
import RecognitionGraph from '../Graphs/RecognitionGraph';
import TransactionServices from 'src/Services/transaction.service';

function Recognition(props: {
  posts: any[];
  users: any[];
  rewards: any[];
  id: string
}) {
  const [usersInfo, setUsersInfo] = useState<any>([]);
  const [recognation, setRecognation] = useState<any>()
  useEffect(() => {
    setRewardInfo();
    TransactionServices.getRecognition(props.id).then((res) => {
      setRecognation(res.data.data)
    })
  }, [props.posts, props.users, props.rewards]);

  const setRewardInfo = async () => {
    const result = props.rewards.map(curr => {
      return {
        userImg: blankProfile,
        username: curr.userIdFrom ? curr.userIdFrom.name : "N/A",
        time: filterTime(curr.updatedAt),
        dateTime: curr.updatedAt,
        _id: curr.userIdFrom ? curr.userIdFrom._id : null
      }
    });

    let final = [];

    if (result.length > 0) {

      result.sort((a, b): any => {
        return +new Date(b.dateTime) - +new Date(a.dateTime);
      });
      setUsersInfo(result);
    }
  };

  const filterTime = (data: any) => {
    return moment(data).fromNow();
  };



  return (
    <div className={Styles.recognitionMain}>
      <Heading label='Recognition' variant='heading4' />
      <div className={Styles.recogImg}>
        {recognation?.recommendedpercent > 0 ? <RecognitionGraph percent={recognation?.recommendedpercent} />
          : <RecognitionGraph percent={0.01} />
        }

      </div>
      <Heading label='Recognizing History' variant='heading4' />
      <div>
        {
          recognation?.totolPointsRecieved?.length > 0 ?
            <RecognitionUserList
              userList={recognation?.totolPointsRecieved}
            />
            : <span className='f16' >No User Recommendations</span>
        }

      </div>
    </div>
  )
}

export default Recognition