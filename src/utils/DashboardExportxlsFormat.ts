import * as XLSX from "xlsx";
import { getTeamStats } from "./getSportsData";

export const makeXLS = (ref, setLoading, store) => {
  setLoading(true);

  try {
    const selectedDashboard = store.getState().auth.selectedDashboard;
    const permission = store.getState().auth.permission;
    const user = store.getState().auth.user;
    const companyName =
      store.getState().auth.user?.company_name || "Dashboard Export";

    const wb = XLSX.utils.book_new();

    const headerData = [
      [`${companyName}`],
      [`${selectedDashboard} Dashboard`],
      ["Export Date", new Date().toLocaleDateString()],
      ["User", `${user?.firstName || ""} ${user?.lastName || ""}`],
      [],
    ];

    // Styling functions
    const applyTableStyling = (ws, startRow, numColumns) => {
      const columnLetters = ["A", "B", "C", "D", "E", "F", "G", "H", "I"].slice(
        0,
        numColumns
      );

      // Style table headers
      for (let i = 0; i < columnLetters.length; i++) {
        const cellRef = `${columnLetters[i]}${startRow}`;
        if (ws[cellRef]) {
          ws[cellRef].s = {
            font: { bold: true, sz: 11, color: { rgb: "FFFFFF" } },
            fill: { fgColor: { rgb: "4A90E2" } },
            border: {
              top: { style: "thin", color: { rgb: "000000" } },
              bottom: { style: "thin", color: { rgb: "000000" } },
              left: { style: "thin", color: { rgb: "000000" } },
              right: { style: "thin", color: { rgb: "000000" } },
            },
            alignment: { horizontal: "center", vertical: "center" },
          };
        }
      }

      // Style data rows with alternating colors
      const range = XLSX.utils.decode_range(ws["!ref"] || "A1:A1");
      for (let row = startRow + 1; row <= range.e.r; row++) {
        for (let col = 0; col < numColumns; col++) {
          const cellRef = `${columnLetters[col]}${row}`;
          if (ws[cellRef]) {
            ws[cellRef].s = {
              font: { sz: 10, color: { rgb: "000000" } },
              fill: { fgColor: { rgb: row % 2 === 0 ? "F5F7FA" : "FFFFFF" } },
              border: {
                top: { style: "thin", color: { rgb: "D3D3D3" } },
                bottom: { style: "thin", color: { rgb: "D3D3D3" } },
                left: { style: "thin", color: { rgb: "D3D3D3" } },
                right: { style: "thin", color: { rgb: "D3D3D3" } },
              },
              alignment: { horizontal: "left", vertical: "center" },
            };
          }
        }
      }
    };

    // 1. BADGE CARDS WORKSHEET
    let badgeData = [...headerData];
    badgeData.push(["Badge Cards"]);

    if (
      selectedDashboard === "Employer NPS" &&
      permission["employerNetPromoterScore"]
    ) {
      const eNPS = store.getState().dashboard?.eNPS || {};
      badgeData.push(["Metric", "Value"]);
      if (permission["NPSENPS"])
        badgeData.push([
          "eNPS Score",
          eNPS.eNpsScore ? eNPS.eNpsScore.toFixed(0) : "0",
        ]);
      if (permission["Promoters"])
        badgeData.push([
          "Promoters",
          eNPS.promotor ? eNPS.promotor.toFixed(0) : "0",
        ]);
      if (permission["passives"])
        badgeData.push([
          "Passives",
          eNPS.passive ? eNPS.passive.toFixed(0) : "0",
        ]);
      if (permission["detractors"])
        badgeData.push([
          "Detractors",
          eNPS.detractor ? eNPS.detractor.toFixed(0) : "0",
        ]);
    } else if (
      selectedDashboard === "Customer NPS" &&
      permission["NetPromoterScore"]
    ) {
      const NPS = store.getState().dashboard?.NPS || {};
      badgeData.push(["Metric", "Value"]);
      if (permission["NPSENPS"])
        badgeData.push([
          "NPS Score",
          NPS.NpsScore ? NPS.NpsScore.toFixed(0) : "0",
        ]);
      if (permission["Promoters"])
        badgeData.push([
          "Promoters",
          NPS.promotor ? NPS.promotor.toFixed(0) : "0",
        ]);
      if (permission["passives"])
        badgeData.push([
          "Passives",
          NPS.passive ? NPS.passive.toFixed(0) : "0",
        ]);
      if (permission["detractors"])
        badgeData.push([
          "Detractors",
          NPS.detractor ? NPS.detractor.toFixed(0) : "0",
        ]);
    } else if (selectedDashboard === "Sports IQ") {
      const sportsMetrics = store.getState().sports?.metrics || {};
      badgeData.push(["Metric", "Value"]);
      badgeData.push([
        "Season Win Rate",
        sportsMetrics.winRate ? `${sportsMetrics.winRate}%` : "N/A",
      ]);
      badgeData.push([
        "Average Points Scored",
        sportsMetrics.avgPoints || "N/A",
      ]);
      badgeData.push([
        "Average Points Allowed",
        sportsMetrics.avgPointsAllowed || "N/A",
      ]);
    } else if (selectedDashboard === "RCM Dashboard") {
      const patientVerificationStats =
        store.getState().gds?.patientVerificationStats?.data || {};
      badgeData.push(["Metric", "Value"]);
      badgeData.push([
        "Match Rate",
        patientVerificationStats.matchRatePercentage
          ? `${patientVerificationStats.matchRatePercentage}%`
          : "0%",
      ]);
      badgeData.push(["AP Discrepancies", "8"]);
      badgeData.push(["Matched Today", "0"]);
      badgeData.push(["AR Discrepancies", "0"]);
    }

    if (badgeData.length === headerData.length + 1) {
      badgeData.push(["No data found"]);
    }

    const wsBadge = XLSX.utils.aoa_to_sheet(badgeData);
    wsBadge["!cols"] = [{ wch: 25 }, { wch: 20 }];
    applyTableStyling(wsBadge, headerData.length + 2, 2);
    XLSX.utils.book_append_sheet(wb, wsBadge, "Badge Cards");

    // 2. MAIN METRICS WORKSHEET
    let metricsData = [...headerData];
    metricsData.push(["Key Metrics"]);

    if (selectedDashboard === "Employer NPS") {
      const eNPS = store.getState().dashboard?.eNPS || {};
      metricsData.push(["Metric", "Value"]);
      metricsData.push([
        "eNPS Score",
        eNPS.eNpsScore ? eNPS.eNpsScore.toFixed(0) : "0",
      ]);
      metricsData.push([
        "Promoters",
        eNPS.promotor ? eNPS.promotor.toFixed(0) : "0",
      ]);
      metricsData.push([
        "Passives",
        eNPS.passive ? eNPS.passive.toFixed(0) : "0",
      ]);
      metricsData.push([
        "Detractors",
        eNPS.detractor ? eNPS.detractor.toFixed(0) : "0",
      ]);
    } else if (selectedDashboard === "Customer NPS") {
      const NPS = store.getState().dashboard?.NPS || {};
      metricsData.push(["Metric", "Value"]);
      metricsData.push([
        "NPS Score",
        NPS.NpsScore ? NPS.NpsScore.toFixed(0) : "0",
      ]);
      metricsData.push([
        "Promoters",
        NPS.promotor ? NPS.promotor.toFixed(0) : "0",
      ]);
      metricsData.push([
        "Passives",
        NPS.passive ? NPS.passive.toFixed(0) : "0",
      ]);
      metricsData.push([
        "Detractors",
        NPS.detractor ? NPS.detractor.toFixed(0) : "0",
      ]);
    } else if (selectedDashboard === "Sports IQ") {
      const sportsMetrics = store.getState().sports?.metrics || {};
      metricsData.push(["Metric", "Value"]);
      metricsData.push([
        "Season Win Rate",
        sportsMetrics.winRate ? `${sportsMetrics.winRate}%` : "N/A",
      ]);
      metricsData.push([
        "Average Points Scored",
        sportsMetrics.avgPoints || "N/A",
      ]);
      metricsData.push([
        "Average Points Allowed",
        sportsMetrics.avgPointsAllowed || "N/A",
      ]);
    } else if (selectedDashboard === "RCM Dashboard") {
      const patientVerificationStats =
        store.getState().gds?.patientVerificationStats?.data || {};
      metricsData.push(["Metric", "Value"]);
      metricsData.push([
        "Match Rate",
        patientVerificationStats.matchRatePercentage
          ? `${patientVerificationStats.matchRatePercentage}%`
          : "0%",
      ]);
      metricsData.push(["AP Discrepancies", "8"]);
      metricsData.push(["Matched Today", "0"]);
      metricsData.push(["AR Discrepancies", "0"]);
    }

    if (metricsData.length === headerData.length + 1) {
      metricsData.push(["No data found"]);
    }

    const wsMetrics = XLSX.utils.aoa_to_sheet(metricsData);
    wsMetrics["!cols"] = [{ wch: 25 }, { wch: 20 }];
    applyTableStyling(wsMetrics, headerData.length + 2, 2);
    XLSX.utils.book_append_sheet(wb, wsMetrics, "Key Metrics");

    // 5. TODAY'S EVENTS
    if (selectedDashboard === "Employer NPS" && permission["events"]) {
      const events = store.getState().events?.todayEvents || [];

      let eventsData = [...headerData];
      eventsData.push(["Today's Events"]);
      eventsData.push(["Event", "Time", "Location", "Participants"]);

      if (events.length > 0) {
        events.forEach((event) => {
          eventsData.push([
            event.title || "Unnamed Event",
            event.time || "N/A",
            event.location || "N/A",
            event.participants || "N/A",
          ]);
        });
      } else {
        eventsData.push(["No data found"]);
      }

      const wsEvents = XLSX.utils.aoa_to_sheet(eventsData);
      wsEvents["!cols"] = [{ wch: 25 }, { wch: 15 }, { wch: 20 }, { wch: 25 }];
      applyTableStyling(wsEvents, headerData.length + 2, 4);
      XLSX.utils.book_append_sheet(wb, wsEvents, "Today's Events");
    }

    // 6. CUSTOMER NPS DATA
    if (selectedDashboard === "Customer NPS") {
      // Conversation Logs
      const conversationLogs =
        store.getState().dashboard?.conversationLogs || [];

      let logsData = [...headerData];
      logsData.push(["Conversation Logs"]);
      logsData.push([
        "Date",
        "Customer",
        "Score",
        "Comment",
        "Agent",
        "Resolution Status",
      ]);

      if (conversationLogs.length > 0) {
        conversationLogs.forEach((log) => {
          logsData.push([
            log.createdAt
              ? new Date(log.createdAt).toLocaleDateString()
              : "N/A",
            log.customerName || "Anonymous",
            log.score || "N/A",
            log.comment || "",
            log.agentName || "N/A",
            log.resolutionStatus || "N/A",
          ]);
        });
      } else {
        logsData.push(["No data found"]);
      }

      const wsLogs = XLSX.utils.aoa_to_sheet(logsData);
      wsLogs["!cols"] = [
        { wch: 20 },
        { wch: 25 },
        { wch: 15 },
        { wch: 30 },
        { wch: 20 },
        { wch: 20 },
      ];
      applyTableStyling(wsLogs, headerData.length + 2, 6);
      XLSX.utils.book_append_sheet(wb, wsLogs, "Conversation Logs");

      // Website Statistics
      const websiteStats = store.getState().dashboard?.websiteStats || {};

      let statsData = [...headerData];
      statsData.push(["Website Statistics"]);
      statsData.push(["Metric", "Value"]);

      const statsAvailable = Object.keys(websiteStats).length > 0;
      if (statsAvailable) {
        statsData.push(["Total Visitors", websiteStats.totalVisitors || "N/A"]);
        statsData.push([
          "Unique Visitors",
          websiteStats.uniqueVisitors || "N/A",
        ]);
        statsData.push([
          "Bounce Rate",
          websiteStats.bounceRate ? `${websiteStats.bounceRate}%` : "N/A",
        ]);
        statsData.push([
          "Average Session Duration",
          websiteStats.avgSessionDuration || "N/A",
        ]);
        statsData.push(["Top Referrer", websiteStats.topReferrer || "N/A"]);
      } else {
        statsData.push(["No data found"]);
      }

      const wsStats = XLSX.utils.aoa_to_sheet(statsData);
      wsStats["!cols"] = [{ wch: 25 }, { wch: 20 }];
      applyTableStyling(wsStats, headerData.length + 2, 2);
      XLSX.utils.book_append_sheet(wb, wsStats, "Website Statistics");
    }

    // 7. SPORTS IQ DATA
    if (selectedDashboard === "Sports IQ") {
      const teamLeaders = store.getState().sports?.teamLeaders?.data || {};
      const selectedSportsModule = store.getState().auth.selectedSportsModule;

      let playerStatsData = [...headerData];
      playerStatsData.push(["Player Statistics (Team Leaders)"]);

      if (selectedSportsModule === "atlanta-falcons") {
        playerStatsData.push([
          "Category",
          "Metric",
          "Player Name",
          "Jersey",
          "Value",
        ]);
        const nflOffense = [
          {
            metric: "Passing Yards",
            name: "Taylor Heinicke",
            jersey: "RB #22",
            value: "890",
          },
          {
            metric: "Rushing Yards",
            name: "Bijan Robinson",
            jersey: "SF #23",
            value: "976",
          },
          {
            metric: "Rushing Touchdowns",
            name: "Tyler Allgeier",
            jersey: "SF #23",
            value: "4",
          },
        ];
        const nflDefense = [
          {
            metric: "Punt Return Yards",
            name: "Dee Alford",
            jersey: "SF #23",
            value: "160",
          },
          {
            metric: "Defensive Tackles",
            name: "Jessie Bates III",
            jersey: "LB #50",
            value: "132",
          },
          {
            metric: "Sacks",
            name: "Calais Campbell",
            jersey: "SF #23",
            value: "6.5",
          },
        ];

        nflOffense.forEach((stat) => {
          playerStatsData.push([
            "Offense",
            stat.metric,
            stat.name,
            stat.jersey,
            stat.value,
          ]);
        });
        nflDefense.forEach((stat) => {
          playerStatsData.push([
            "Defense",
            stat.metric,
            stat.name,
            stat.jersey,
            stat.value,
          ]);
        });
      } else if (selectedSportsModule === "atlanta-braves") {
        playerStatsData.push([
          "Category",
          "Metric",
          "Player Name",
          "Jersey",
          "Value",
        ]);
        const mlbBatting = [
          {
            metric: "Batting Average",
            name: "Marcell Ozuna",
            jersey: "1B #44",
            value: ".301",
          },
          {
            metric: "Home Runs",
            name: "Marcell Ozuna",
            jersey: "1B #44",
            value: "35",
          },
          {
            metric: "Runs Batted In",
            name: "Marcell Ozuna",
            jersey: "1B #44",
            value: "90",
          },
        ];
        const mlbPitching = [
          { metric: "Wins", name: "Chris Sale", jersey: "SS #3", value: ".13" },
          {
            metric: "Saves",
            name: "Raisel Iglesias",
            jersey: "SS #3",
            value: "24",
          },
          {
            metric: "Earned Run Average",
            name: "Chris Sale",
            jersey: "SS #3",
            value: "2.75",
          },
        ];

        mlbBatting.forEach((stat) => {
          playerStatsData.push([
            "Batting",
            stat.metric,
            stat.name,
            stat.jersey,
            stat.value,
          ]);
        });
        mlbPitching.forEach((stat) => {
          playerStatsData.push([
            "Pitching",
            stat.metric,
            stat.name,
            stat.jersey,
            stat.value,
          ]);
        });
      } else {
        playerStatsData.push([
          "Category",
          "Metric",
          "Player Name",
          "Jersey",
          "Value",
          "Additional Stat 1",
          "Additional Stat 2",
        ]);
        const offensiveLeaders = teamLeaders?.leaders?.offensive || {};
        const defensiveLeaders = teamLeaders?.leaders?.defensive || {};

        const metrics = [
          "Points Per Game",
          "Assists Per Game",
          "Field Goal Percentage",
        ];
        const offensiveStats = metrics.map((metric) => ({
          metric,
          name: offensiveLeaders[metric]?.name || "N/A",
          jersey: offensiveLeaders[metric]?.jersey
            ? `C #${offensiveLeaders[metric].jersey}`
            : "N/A",
          value: offensiveLeaders[metric]?.stats?.[metric] || "N/A",
          stat1:
            metric === "Points Per Game"
              ? offensiveLeaders[metric]?.stats?.["Minutes Per Game"] || "N/A"
              : metric === "Assists Per Game"
              ? offensiveLeaders[metric]?.stats?.["Points Per Game"] || "N/A"
              : offensiveLeaders[metric]?.stats?.["Minutes Per Game"] || "N/A",
          stat2:
            metric === "Points Per Game"
              ? offensiveLeaders[metric]?.stats?.["Field Goal Percentage"] ||
                "N/A"
              : metric === "Assists Per Game"
              ? offensiveLeaders[metric]?.stats?.["Turnovers Per Game"] || "N/A"
              : offensiveLeaders[metric]?.stats?.["Points Per Game"] || "N/A",
        }));

        const defensiveStats = metrics.map((metric) => ({
          metric,
          name: defensiveLeaders[metric]?.name || "N/A",
          jersey: defensiveLeaders[metric]?.jersey
            ? `C #${defensiveLeaders[metric].jersey}`
            : "N/A",
          value: defensiveLeaders[metric]?.stats?.[metric] || "N/A",
          stat1:
            metric === "Field Goal Percentage"
              ? defensiveLeaders[metric]?.stats?.[
                  "Defensive Rebounds Per Game"
                ] || "N/A"
              : metric === "Assists Per Game"
              ? defensiveLeaders[metric]?.stats?.["Minutes Per Game"] || "N/A"
              : defensiveLeaders[metric]?.stats?.["Steals Per Game"] || "N/A",
          stat2:
            metric === "Field Goal Percentage"
              ? defensiveLeaders[metric]?.stats?.[
                  "Offensive Rebounds Per Game"
                ] || "N/A"
              : metric === "Assists Per Game"
              ? defensiveLeaders[metric]?.stats?.["Turnovers Per Game"] || "N/A"
              : defensiveLeaders[metric]?.stats?.["Rebounds Per Game"] || "N/A",
        }));

        offensiveStats.forEach((stat) => {
          playerStatsData.push([
            "Offense",
            stat.metric,
            stat.name,
            stat.jersey,
            stat.value,
            stat.stat1,
            stat.stat2,
          ]);
        });
        defensiveStats.forEach((stat) => {
          playerStatsData.push([
            "Defense",
            stat.metric,
            stat.name,
            stat.jersey,
            stat.value,
            stat.stat1,
            stat.stat2,
          ]);
        });
      }

      if (playerStatsData.length === headerData.length + 1) {
        playerStatsData.push(["No data found"]);
      }

      const wsPlayers = XLSX.utils.aoa_to_sheet(playerStatsData);
      wsPlayers["!cols"] =
        selectedSportsModule === "atlanta-falcons" ||
        selectedSportsModule === "atlanta-braves"
          ? [{ wch: 20 }, { wch: 25 }, { wch: 20 }, { wch: 15 }, { wch: 15 }]
          : [
              { wch: 20 },
              { wch: 25 },
              { wch: 20 },
              { wch: 15 },
              { wch: 15 },
              { wch: 20 },
              { wch: 20 },
            ];
      applyTableStyling(
        wsPlayers,
        headerData.length + 2,
        selectedSportsModule === "atlanta-falcons" ||
          selectedSportsModule === "atlanta-braves"
          ? 5
          : 7
      );
      XLSX.utils.book_append_sheet(wb, wsPlayers, "Player Statistics");

      // Team Statistics
      const teamData = store.getState().sports?.teamData || {};
      const teamStat = getTeamStats(teamData, selectedSportsModule);

      let teamStatsData = [...headerData];
      teamStatsData.push(["Team Statistics"]);
      teamStatsData.push(["Metric", "Value"]);

      if (Object.keys(teamStat).length > 0) {
        const stats = [
          { name: teamStat.name1, value: teamStat.ts1 },
          { name: teamStat.name2, value: teamStat.ts2 },
          { name: teamStat.name3, value: teamStat.ts3 },
          { name: teamStat.name4, value: teamStat.ts4 },
          { name: teamStat.name5, value: teamStat.ts5 },
          { name: teamStat.name6, value: teamStat.ts6 },
        ].filter((stat) => stat.name && stat.value);

        stats.forEach((stat) => {
          teamStatsData.push([stat.name || "N/A", String(stat.value) || "N/A"]);
        });
      } else {
        teamStatsData.push(["No data found"]);
      }

      const wsTeamStats = XLSX.utils.aoa_to_sheet(teamStatsData);
      wsTeamStats["!cols"] = [{ wch: 25 }, { wch: 20 }];
      applyTableStyling(wsTeamStats, headerData.length + 2, 2);
      XLSX.utils.book_append_sheet(wb, wsTeamStats, "Team Statistics");

      // Team Standings
      const teamStanding =
        store.getState().sports?.teamStanding?.data?.teamStandings
          ?.children?.[0]?.standings?.entries ||
        store.getState().sports?.teamStanding?.data?.teamStandings?.[0]
          ?.standings ||
        [];

      let standingsData = [...headerData];
      standingsData.push(["Team Standings"]);
      standingsData.push([
        "Team",
        "Wins",
        "Losses",
        "PCT",
        "Points For",
        "Points Against",
      ]);

      if (teamStanding.length > 0) {
        teamStanding.forEach((team) => {
          standingsData.push([
            team.team?.displayName || team.team || "N/A",
            team.stats?.[12]?.value || team.stats?.[10]?.value || "0",
            team.stats?.[7]?.value || team.stats?.[2]?.value || "0",
            team.stats?.[11]?.value
              ? team.stats[11].value.toFixed(3)
              : team.stats?.[9]?.value
              ? team.stats[9].value.toFixed(3)
              : "0.000",
            team.stats?.[5]?.value || team.stats?.[6]?.value || "0",
            team.stats?.[10]?.value || team.stats?.[5]?.value || "0",
          ]);
        });
      } else {
        standingsData.push(["No data found"]);
      }

      const wsStandings = XLSX.utils.aoa_to_sheet(standingsData);
      wsStandings["!cols"] = [
        { wch: 25 },
        { wch: 15 },
        { wch: 15 },
        { wch: 15 },
        { wch: 15 },
        { wch: 15 },
      ];
      applyTableStyling(wsStandings, headerData.length + 2, 6);
      XLSX.utils.book_append_sheet(wb, wsStandings, "Team Standings");

      // Upcoming Matchups
      const upComingMatches =
        store.getState().sports?.upComingMatches?.data || [];

      let matchesData = [...headerData];
      matchesData.push(["Upcoming Matchups"]);
      matchesData.push(["Date", "Matchup", "Home Team", "Away Team"]);

      if (upComingMatches.length > 0) {
        upComingMatches.forEach((match) => {
          matchesData.push([
            match.date ? new Date(match.date).toLocaleDateString() : "N/A",
            match.shortName || "N/A",
            match.competitions?.[0]?.competitors?.[0]?.team?.displayName ||
              "N/A",
            match.competitions?.[0]?.competitors?.[1]?.team?.displayName ||
              "N/A",
          ]);
        });
      } else {
        matchesData.push(["No data found"]);
      }

      const wsMatches = XLSX.utils.aoa_to_sheet(matchesData);
      wsMatches["!cols"] = [{ wch: 20 }, { wch: 25 }, { wch: 25 }, { wch: 25 }];
      applyTableStyling(wsMatches, headerData.length + 2, 4);
      XLSX.utils.book_append_sheet(wb, wsMatches, "Upcoming Matchups");

      // Scorecard Graph Data
      let scorecardData = [...headerData];
      scorecardData.push(["Scorecard Graph Data"]);
      scorecardData.push(["Metric", "Value"]);

      const scorecardMetrics = store.getState().sports?.metrics || {};
      if (Object.keys(scorecardMetrics).length > 0) {
        scorecardData.push([
          "Season Win Rate",
          scorecardMetrics.winRate ? `${scorecardMetrics.winRate}%` : "N/A",
        ]);
        scorecardData.push([
          "Average Points Scored",
          scorecardMetrics.avgPoints || "N/A",
        ]);
        scorecardData.push([
          "Average Points Allowed",
          scorecardMetrics.avgPointsAllowed || "N/A",
        ]);
      } else {
        scorecardData.push(["No data found"]);
      }

      const wsScorecard = XLSX.utils.aoa_to_sheet(scorecardData);
      wsScorecard["!cols"] = [{ wch: 25 }, { wch: 20 }];
      applyTableStyling(wsScorecard, headerData.length + 2, 2);
      XLSX.utils.book_append_sheet(wb, wsScorecard, "Scorecard Graph");
    }

    // 8. RCM DASHBOARD DATA
    if (selectedDashboard === "RCM Dashboard") {
      // Reconciliation Status
      const patientVerificationStats =
        store.getState().gds?.patientVerificationStats?.data || {};

      let reconciliationData = [...headerData];
      reconciliationData.push(["Reconciliation Status"]);
      reconciliationData.push(["Metric", "Value"]);

      if (Object.keys(patientVerificationStats).length > 0) {
        reconciliationData.push([
          "Match Rate",
          patientVerificationStats.matchRatePercentage
            ? `${patientVerificationStats.matchRatePercentage}%`
            : "0%",
        ]);
        reconciliationData.push([
          "Total Records Processed",
          patientVerificationStats.totalRecords || "0",
        ]);
        reconciliationData.push([
          "Records Matched",
          patientVerificationStats.matchedRecords || "0",
        ]);
        reconciliationData.push([
          "Records with Discrepancies",
          patientVerificationStats.discrepantRecords || "0",
        ]);
      } else {
        reconciliationData.push(["No data found"]);
      }

      const wsReconciliation = XLSX.utils.aoa_to_sheet(reconciliationData);
      wsReconciliation["!cols"] = [{ wch: 25 }, { wch: 20 }];
      applyTableStyling(wsReconciliation, headerData.length + 2, 2);
      XLSX.utils.book_append_sheet(
        wb,
        wsReconciliation,
        "Reconciliation Status"
      );

      // Discrepancy Details
      let discrepancyData = [...headerData];
      discrepancyData.push(["Discrepancy Details"]);
      discrepancyData.push(["Type", "Count", "Percentage"]);

      const discrepancyAvailable =
        patientVerificationStats.matchRatePercentage || true;
      if (discrepancyAvailable) {
        discrepancyData.push(["AR Discrepancies", "0", "0%"]);
        discrepancyData.push(["AP Discrepancies", "8", "N/A"]);
        discrepancyData.push(["Matched Today", "0", "0%"]);
        discrepancyData.push([
          "Overall Match Rate",
          patientVerificationStats.matchRatePercentage
            ? `${patientVerificationStats.matchRatePercentage}%`
            : "0%",
        ]);
      } else {
        discrepancyData.push(["No data found"]);
      }

      const wsDiscrepancy = XLSX.utils.aoa_to_sheet(discrepancyData);
      wsDiscrepancy["!cols"] = [{ wch: 25 }, { wch: 15 }, { wch: 15 }];
      applyTableStyling(wsDiscrepancy, headerData.length + 2, 3);
      XLSX.utils.book_append_sheet(wb, wsDiscrepancy, "Discrepancy Details");

      // PACS LOG
      const pacsData = store.getState().gds?.pacsData || [];

      let facilityData = [...headerData];
      facilityData.push(["PACS LOG"]);
      facilityData.push([
        "Study Date",
        "Patient Name",
        "Date of Birth",
        "Exam Code",
        "Facility",
      ]);

      if (pacsData.length > 0) {
        pacsData.forEach((record) => {
          facilityData.push([
            record.study_date || "N/A",
            record.patient_name || "N/A",
            record.dob || "N/adsA",
            record.exam_type || "N/A",
            record.facility || "N/A",
          ]);
        });
      } else {
        facilityData.push(["No data found"]);
      }

      const wsFacility = XLSX.utils.aoa_to_sheet(facilityData);
      wsFacility["!cols"] = [
        { wch: 20 },
        { wch: 25 },
        { wch: 20 },
        { wch: 15 },
        { wch: 25 },
      ];
      applyTableStyling(wsFacility, headerData.length + 2, 5);
      XLSX.utils.book_append_sheet(wb, wsFacility, "PACS LOG");

      // Vendors Log
      const vendorsData = store.getState().gds?.vendorsData || [];

      let vendorsDataSheet = [...headerData];
      vendorsDataSheet.push(["VENDORS LOG"]);
      vendorsDataSheet.push([
        "Study Date",
        "Patient Name",
        "Facility",
        "Exam Code",
        "Price",
      ]);

      if (vendorsData.length > 0) {
        vendorsData.forEach((record) => {
          vendorsDataSheet.push([
            record.study_date || "N/A",
            record.patient_name || "N/A",
            record.facility_name || "N/A",
            record.exam_type || "N/A",
            record.price || "N/A",
          ]);
        });
      } else {
        vendorsDataSheet.push(["No data found"]);
      }

      const wsVendors = XLSX.utils.aoa_to_sheet(vendorsDataSheet);
      wsVendors["!cols"] = [
        { wch: 20 },
        { wch: 25 },
        { wch: 25 },
        { wch: 15 },
        { wch: 15 },
      ];
      applyTableStyling(wsVendors, headerData.length + 2, 5);
      XLSX.utils.book_append_sheet(wb, wsVendors, "VENDORS LOG");

      // Facility Status
      const facilityStatus = store.getState().rcm?.facilityStatus || [];

      let facilityStatusData = [...headerData];
      facilityStatusData.push(["FACILITY STATUS"]);
      facilityStatusData.push([
        "Facility",
        "Status",
        "Last Updated",
        "Record Count",
        "Error Rate",
      ]);

      if (facilityStatus.length > 0) {
        facilityStatus.forEach((facility) => {
          facilityStatusData.push([
            facility.name || "N/A",
            facility.status || "N/A",
            facility.lastUpdated || "N/A",
            facility.recordCount || "0",
            facility.errorRate ? `${facility.errorRate}%` : "0%",
          ]);
        });
      } else {
        facilityStatusData.push(["No data found"]);
      }

      const wsFacilityStatus = XLSX.utils.aoa_to_sheet(facilityStatusData);
      wsFacilityStatus["!cols"] = [
        { wch: 25 },
        { wch: 15 },
        { wch: 20 },
        { wch: 15 },
        { wch: 15 },
      ];
      applyTableStyling(wsFacilityStatus, headerData.length + 2, 5);
      XLSX.utils.book_append_sheet(wb, wsFacilityStatus, "FACILITY STATUS");
    }

    // Apply header styling to all worksheets
    wb.SheetNames.forEach((sheetName) => {
      const ws = wb.Sheets[sheetName];

      if (ws["A1"]) {
        ws["A1"].s = {
          font: { bold: true, sz: 16, color: { rgb: "000000" } },
          fill: { fgColor: { rgb: "E0E0E0" } },
          alignment: { horizontal: "center" },
        };
      }

      if (ws["A2"]) {
        ws["A2"].s = {
          font: { bold: true, sz: 14, color: { rgb: "000000" } },
          fill: { fgColor: { rgb: "E0E0E0" } },
          alignment: { horizontal: "center" },
        };
      }

      const sectionHeaderRow = headerData.length + 1;
      if (ws[`A${sectionHeaderRow}`]) {
        ws[`A${sectionHeaderRow}`].s = {
          font: { bold: true, sz: 12, color: { rgb: "000000" } },
          fill: { fgColor: { rgb: "CCCCCC" } },
        };
      }
    });

    const wbout = XLSX.write(wb, { bookType: "xlsx", type: "buffer" });
    const blob = new Blob([wbout], { type: "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${selectedDashboard || "Dashboard"}.xlsx`;
    document.body.appendChild(a);
    a.click();

    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 0);

    setLoading(false);
  } catch (error) {
    console.error("Error generating Excel file:", error);
    setLoading(false);
    alert("Failed to export dashboard to Excel. Please try again.");
  }
};
