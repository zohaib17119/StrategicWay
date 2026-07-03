
// Modified version of getTeamStats that doesn't use hooks
export const getTeamStats = (teamData, selectedSportsModule) => {
  if (!teamData?.data?.meta) {
    console.error('Invalid team data');
    return null;
  }

  // Ensure `categories` exists before accessing its elements
  const categories = teamData?.data?.meta?.stats?.categories;

  switch (selectedSportsModule) {
    case 'washington-wizards':
      if (!categories || categories.length < 2) {
        console.error('Invalid stats structure for washington-wizards');
        return null;
      }
      return {
        ts1: categories[1]?.stats[8]?.displayValue ?? 'N/A',
        name1: "Points Per Game",
        ts2: categories[0]?.stats[0]?.displayValue ?? 'N/A',
        name2: "Rebounds Per Game",
        ts3: categories[1]?.stats[10]?.displayValue ?? 'N/A',
        name3: "Assists Per Game",
        ts4: '102.65',
        name4: "Pace",
        ts5: '111.7',
        name5: "Offensive Rating",
        ts6: '119.6',
        name6: "Defensive Rating"
      };
      case 'minnesota-timberwolves':
        if (!categories || categories.length < 2) {
          console.error('Invalid stats structure for minnesota-timberwolves');
          return null;
        }
        return {
          ts1: categories[1]?.stats[8]?.displayValue ?? 'N/A',
          name1: "Points Per Game",
          ts2: categories[0]?.stats[0]?.displayValue ?? 'N/A',
          name2: "Rebounds Per Game",
          ts3: categories[1]?.stats[10]?.displayValue ?? 'N/A',
          name3: "Assists Per Game",
          ts4: '93.38',
          name4: "Pace",
          ts5: '114.8',
          name5: "Offensive Rating",
          ts6: '110.9',
          name6: "Defensive Rating"
        };
    case 'atlanta-falcons':
      const splits = teamData?.data?.meta?.stats?.splits?.categories;
      if (!splits || splits.length < 10) {
        console.error('Invalid stats structure for atlanta-falcons');
        return null;
      }
      return {
        ts1: splits[1]?.stats[8]?.perGameDisplayValue ?? 'N/A',
        name1: "Passing Yards/Game",
        ts2: splits[2]?.stats[5]?.displayValue ?? 'N/A',
        name2: "Rushing Yards/Game",
        ts3: splits[6]?.stats[40]?.displayValue ?? 'N/A',
        name3: "Kicking Points",
        ts4: splits[6]?.stats[33]?.displayValue ?? 'N/A',
        name4: "Kick Return Avg",
        ts5: splits[8]?.stats[0]?.displayValue ?? 'N/A',
        name5: "Punt Return Avg",
        ts6: splits[9]?.stats[8]?.displayValue ?? 'N/A',
        name6: "Points Allowed"
      };
    case 'atlanta-braves':
      const bravesStats = teamData?.data?.meta?.stats?.stats?.categories;
      if (!bravesStats || bravesStats.length < 1) {
        console.error('Invalid stats structure for atlanta-braves');
        return null;
      }
      return {
        ts1: bravesStats[0]?.stats[6]?.displayValue ?? 'N/A',
        name1: "Batting Average",
        ts2: bravesStats[0]?.stats[4]?.displayValue ?? 'N/A',
        name2: "Home Runs",
        ts3: bravesStats[0]?.stats[7]?.displayValue ?? 'N/A',
        name3: "Runs",
        ts4: bravesStats[0]?.stats[5]?.displayValue ?? 'N/A',
        name4: "Stolen Bases",
        ts5: bravesStats[0]?.stats[23]?.displayValue ?? 'N/A',
        name5: "Runs Created",
        ts6: bravesStats[0]?.stats[27]?.displayValue ?? 'N/A',
        name6: "Isolated Power"
      };
    case 'philadelphia-phillies':
      const philliesStats = teamData?.data?.meta?.stats?.stats?.categories;
      if (!philliesStats || philliesStats.length < 1) {
        console.error('Invalid stats structure for philadelphia-phillies');
        return null;
      }
      return {
        ts1: philliesStats[0]?.stats[6]?.displayValue ?? 'N/A',
        name1: "Batting Average",
        ts2: philliesStats[0]?.stats[4]?.displayValue ?? 'N/A',
        name2: "Home Runs",
        ts3: philliesStats[0]?.stats[7]?.displayValue ?? 'N/A',
        name3: "Runs",
        ts4: philliesStats[0]?.stats[5]?.displayValue ?? 'N/A',
        name4: "Stolen Bases",
        ts5: philliesStats[0]?.stats[23]?.displayValue ?? 'N/A',
        name5: "Runs Created",
        ts6: philliesStats[0]?.stats[27]?.displayValue ?? 'N/A',
        name6: "Isolated Power"
      };
    case 'la-clippers':
      if (!categories || categories.length < 2) {
        console.error('Invalid stats structure for la-clippers');
        return null;
      }
      return {
        ts1: categories[1]?.stats[8]?.displayValue ?? 'N/A',
        name1: "Points Per Game",
        ts2: categories[0]?.stats[0]?.displayValue ?? 'N/A',
        name2: "Rebounds Per Game",
        ts3: categories[1]?.stats[10]?.displayValue ?? 'N/A',
        name3: "Assists Per Game",
        ts4: '102.65',
        name4: "Pace",
        ts5: '111.7',
        name5: "Offensive Rating",
        ts6: '119.6',
        name6: "Defensive Rating"
      };
    case 'atlanta-hawks':
      if (!categories || categories.length < 2) {
        console.error('Invalid stats structure for atlanta-hawks');
        return null;
      }
      return {
        ts1: categories[1]?.stats[8]?.displayValue ?? 'N/A',
        name1: "Points Per Game",
        ts2: categories[0]?.stats[0]?.displayValue ?? 'N/A',
        name2: "Rebounds Per Game",
        ts3: categories[1]?.stats[10]?.displayValue ?? 'N/A',
        name3: "Assists Per Game",
        ts4: '102.6',
        name4: "Pace",
        ts5: '114.6',
        name5: "Offensive Rating",
        ts6: '115.7',
        name6: "Defensive Rating"
      };
      
    default:
      console.error('Unknown sports module:', selectedSportsModule);
      return null;
  }
};

