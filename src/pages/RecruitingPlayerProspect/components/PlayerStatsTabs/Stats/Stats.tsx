import { useState } from 'react'
import CustomSelect from 'src/pages/Admin/AdminHome/Components/CustomSelect';
import StatsTable from '../StatsTable/StatsTable';

const Stats_Categories = [
  {
    _id: "1",
    value: "all",
    label: "Season Type",
  },
];

const Stats_SubCategories = [
  {
    _id: "1",
    value: "per Mode",
    label: "Per Mode",
  },

];
const Stats = ({ sportsTeam, sportsType, data }) => {
  const [selectedScoreCategory, setSelectedScoreCategory] = useState(Stats_Categories[0]);
  const [scoreSubCategory, setScoreSubCategory] = useState(Stats_SubCategories[0]);
  return (
    <div>

      <div className={`py-2 px-3 gap-0 mb-2 w-100 d-flex align-items-center justify-content-start`}>
        <CustomSelect
          select_list={Stats_Categories}
          selectedItem={selectedScoreCategory}
          setSelectedItem={setSelectedScoreCategory}
        />
        <CustomSelect
          select_list={Stats_SubCategories}
          selectedItem={scoreSubCategory}
          setSelectedItem={setScoreSubCategory}
        />
      </div>
      <div className='px-3'>
        {sportsType === "washington-wizards" || sportsType === "minnesota-timberwolves"  || sportsType === "la-clippers"? (
          <>
            {data?.data?.meta?.stats?.categories?.length > 0 ? (
              data.data.meta.stats.categories.map((category, index) => (
                <StatsTable key={index} title={category.displayName} data={category} />
              ))
            ) : (
              <div>There are no categories available</div>
            )}
          </>
        ) : null}
        {sportsType === 'atlanta-falcons' ? (
          <>

            {data?.data?.meta?.stats?.categories?.length > 0 ? (
              data.data.meta.stats.categories.map((category, index) => (
                <StatsTable key={index} title={category.displayName} data={category} />
              ))
            ) : (
              <div>There are no categories available</div>
            )}
          </>
        ) : null}
        {sportsType === 'atlanta-braves' ? (
          <>
            {data?.data?.meta?.stats?.categories?.length > 0 ? (
              data.data.meta.stats.categories.map((category, index) => (
                <StatsTable key={index} title={category.displayName} data={category} />
              ))
            ) : (
              <div>There are no categories available</div>
            )}
          </>
        ) : null}

      </div>

    </div>
  )
}

export default Stats