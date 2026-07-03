import { useState } from "react";
import { Row, Col } from "react-bootstrap";
import Styles from "./style.module.scss";
import Heading from "src/components/common/Heading";
import { useAppSelector } from "src/store";

const PlayerInfo = ({ stats }) => {
  const [hoveredStatIndex, setHoveredStatIndex] = useState<number | null>(null);
  const [hoveredInfoIndex, setHoveredInfoIndex] = useState<number | null>(null);

  const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);

  // Helper function to safely get basketball stats
  const getBasketballStats = () => {
    if (!stats?.data?.meta?.stats?.categories?.[0]) return [];
    const totals = stats.data.meta.stats.categories[0].totals || [];
    return [
      { label: "IQ", value: stats?.data?.meta?.extraData?.playerIQ ?? 65 },
      { label: "PPG", value: totals[17] ?? "--" },
      { label: "RPG", value: totals[11] ?? "--" },
      { label: "APG", value: totals[12] ?? "--" },
      { label: "PIE", value: "9.4" },
    ];
  };

  // Helper function to safely get baseball stats  
  const getBaseballStats = () => {
    if (!stats?.data?.meta?.stats?.categories?.[0]) return [];
    const statsArray = stats.data.meta.stats.categories[0].stats || [];
    return [
      { label: "IQ", value: stats?.data?.meta?.extraData?.playerIQ ?? 65 },
      { label: "AVG", value: statsArray[36]?.value ? parseFloat(statsArray[36].value).toFixed(3) : "--" }, // Batting Average
      { label: "HR", value: statsArray[15]?.value ?? "--" },  
      { label: "RBI", value: statsArray[5]?.value ?? "--" }, 
      { label: "OPS", value: statsArray[41]?.value ? parseFloat(statsArray[41].value).toFixed(3) : "--" }, // On-base Plus Slugging
    ];
  };

  // Determine which stats to use based on sport
  const playerInfo = (() => {
    switch (selectedSportsModule) {
      case 'atlanta-braves':
        return getBaseballStats();
      case 'philadelphia-phillies':
      return getBaseballStats();
      case 'washington-wizards':
      case 'minnesota-timberwolves':
      case 'la-clippers':
      case 'atlanta-hawks':
        return getBasketballStats();
      default:
        return []; // Return empty array when no data
    }
  })();

  const playerStatsNFL = [{ label: "IQ", value: "65" }];

  const convertHeight = (heightInInches) => {
    const totalInches = parseInt(heightInInches, 10);
    const feet = Math.floor(totalInches / 12);
    const inches = totalInches % 12;
    return `${feet}'${inches}"`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const playerPersonalInfo = [
    { label: "Height", value: convertHeight(stats?.data?.meta?.height) ?? "--" },
    { label: "Weight", value: ` ${stats?.data?.meta?.weight} lb` },
    { label: "Country", value: stats?.data?.meta?.birthPlace?.country ?? "--" },
    { label: "Experience", value: stats?.data?.meta?.experience?.years ?? "--" },
    { label: "Age", value: stats?.data?.meta?.age },
    { label: "Birthdate", value: formatDate(stats?.data?.meta?.dateOfBirth) ?? "--" },
    {
      label: "Draft",
      value: `${stats?.data?.meta?.draft?.year ?? ""} R${stats?.data?.meta?.draft?.round ?? ""} Pick${stats?.data?.meta?.draft?.selection ?? ""}`,
    },
    { label: "College", value: stats?.data?.meta?.extraData?.playerInfo?.lastAttended ?? "--" },
  ];
  const playerPersonalMlbInfo = [
    { label: "Height", value: convertHeight(stats?.data?.meta?.profile?.height) ?? "--" },
    { label: "Weight", value: ` ${stats?.data?.meta?.profile?.weight} lb` },
    { label: "Country", value: stats?.data?.meta?.profile?.birthPlace?.country ?? "--" },
    { label: "Experience", value: stats?.data?.meta?.profile?.experience?.years ?? "--" },
    { label: "Age", value: stats?.data?.meta?.profile?.age },
    { label: "Birthdate", value: formatDate(stats?.data?.meta?.profile?.dateOfBirth) ?? "--" },
    {
      label: "Draft",
      value: `${stats?.data?.meta?.profile?.draft?.year ?? ""} R${stats?.data?.meta?.profile?.draft?.round ?? ""} Pick${stats?.data?.meta?.profile?.draft?.selection ?? ""}`,
    },
    { label: "College", value: stats?.data?.meta?.extraData?.playerInfo?.lastAttended ?? "--" },
  ];
  const playerPersonalNflInfo = [
    { label: "Height", value: convertHeight(stats?.data?.meta?.height) ?? "--" },
    { label: "Weight", value: ` ${stats?.data?.meta?.weight} lb` },
    { label: "Country", value: stats?.data?.meta?.birthPlace?.country ?? "--" },
    { label: "Experience", value: `${stats?.data?.meta?.experience?.years} yrs` },
    { label: "Age", value: stats?.data?.meta?.age },
    { label: "Birthdate", value: formatDate(stats?.data?.meta?.dateOfBirth) ?? "--" },
    {
      label: "Draft",
      value: (stats?.data?.meta?.draft?.year && stats?.data?.meta?.draft?.round && stats?.data?.meta?.draft?.selection)
        ? `${stats.data.meta.draft.year} R${stats.data.meta.draft.round} Pick${stats.data.meta.draft.selection}`
        : "--",
    },
    { label: "College/University", value: stats?.data?.meta?.college?.name ?? "--" },
  ];
  return (
    <Row className="px-3">
      {/* First half with 5 boxes */}
      <Col
        className={`d-flex align-items-center flex-wrap gap-2 ${Styles.flexDirection}`}
      >
        {selectedSportsModule === "atlanta-falcons"
          ? playerStatsNFL.map((info, index) => (
            <Col
              key={index}
              className={`mb-3 ${Styles.customCard} ${Styles.firstCard}`}
              onMouseEnter={() => setHoveredStatIndex(index)}
              onMouseLeave={() => setHoveredStatIndex(null)}
            >
              <div className={Styles.cardBody}>
                <Heading
                  label={info.label}
                  variant="heading6"
                  className={`graphik-reg f12 text-center`}
                  customClasses={`${hoveredStatIndex === index ? "cwhite" : ""
                    }`}
                />
                <Heading
                  label={info.value}
                  variant="heading5"
                  className={`graphik-medium f16 text-center`}
                  customClasses={`${hoveredStatIndex === index ? "cwhite" : ""
                    }`}
                />
              </div>
            </Col>
          ))
          : playerInfo.map((info, index) => (
            <Col
              key={index}
              className={`mb-3 ${Styles.customCard} ${Styles.firstCard}`}
              onMouseEnter={() => setHoveredStatIndex(index)}
              onMouseLeave={() => setHoveredStatIndex(null)}
            >
              <div className={Styles.cardBody}>
                <Heading
                  label={info.label}
                  variant="heading6"
                  className={`graphik-reg f12 text-center`}
                  customClasses={`${hoveredStatIndex === index ? "cwhite" : ""
                    }`}
                />
                <Heading
                  label={info.value}
                  variant="heading5"
                  className={`graphik-medium f16 text-center`}
                  customClasses={`${hoveredStatIndex === index ? "cwhite" : ""
                    }`}
                />
              </div>
            </Col>
          ))}
      </Col>

      {/* Second half with 8 boxes */}
      <Col
        className="d-flex flex-grow-1 flex-wrap"
        lg={selectedSportsModule === "atlanta-falcons" ? 8 : undefined}
      >
        <Row className={Styles.secondRow}>
          {selectedSportsModule === "atlanta-falcons"
            ? playerPersonalNflInfo.map((info, index) => (
              <Col
                key={index}
                sm={3}
                className={`mb-3 ${Styles.customCard} ${Styles.secondCard}`}
                onMouseEnter={() => setHoveredInfoIndex(index)}
                onMouseLeave={() => setHoveredInfoIndex(null)}
              >
                <div className={Styles.cardBody}>
                  <Heading
                    label={info.label}
                    variant="heading6"
                    className={`graphik-reg f10 text-center`}
                    customClasses={`${hoveredInfoIndex === index ? "cwhite" : ""
                      }`}
                  />
                  <Heading
                    label={info.value}
                    variant="heading5"
                    className={`graphik-medium f14 text-center`}
                    customClasses={`${hoveredInfoIndex === index ? "cwhite" : ""
                      }`}
                  />
                </div>
              </Col>
            ))
            : (selectedSportsModule === "atlanta-braves" || selectedSportsModule === "philadelphia-phillies")
            ? playerPersonalMlbInfo.map((info, index) => (
              <Col
                key={index}
                sm={3}
                className={`mb-3 ${Styles.customCard} ${Styles.secondCard}`}
                onMouseEnter={() => setHoveredInfoIndex(index)}
                onMouseLeave={() => setHoveredInfoIndex(null)}
              >
                <div className={Styles.cardBody}>
                  <Heading
                    label={info.label}
                    variant="heading6"
                    className={`graphik-reg f10 text-center`}
                    customClasses={`${hoveredInfoIndex === index ? "cwhite" : ""
                      }`}
                  />
                  <Heading
                    label={info.value}
                    variant="heading5"
                    className={`graphik-medium f14 text-center`}
                    customClasses={`${hoveredInfoIndex === index ? "cwhite" : ""
                      }`}
                  />
                </div>
              </Col>
            ))
            : playerPersonalInfo.map((info, index) => (
              <Col
                key={index}
                sm={3}
                className={`mb-3 ${Styles.customCard} ${Styles.secondCard}`}
                onMouseEnter={() => setHoveredInfoIndex(index)}
                onMouseLeave={() => setHoveredInfoIndex(null)}
              >
                <div className={Styles.cardBody}>
                  <Heading
                    label={info.label}
                    variant="heading6"
                    className={`graphik-reg f10 text-center`}
                    customClasses={`${hoveredInfoIndex === index ? "cwhite" : ""
                      }`}
                  />
                  <Heading
                    label={info.value}
                    variant="heading5"
                    className={`graphik-medium f14 text-center`}
                    customClasses={`${hoveredInfoIndex === index ? "cwhite" : ""
                      }`}
                  />
                </div>
              </Col>
            ))}
        </Row>
      </Col>
    </Row>
  );
};

export default PlayerInfo;
