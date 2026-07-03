import { useState } from "react";
import { Row, Col } from "react-bootstrap";
import Styles from "./styles.module.scss";
import Heading from "src/components/common/Heading";
import { useAppSelector } from "src/store";

const PlayerInfo = ({ stats }) => {
  const [hoveredStatIndex, setHoveredStatIndex] = useState<number | null>(null);
  const [hoveredInfoIndex, setHoveredInfoIndex] = useState<number | null>(null);

  const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);

  const playerInfo = [
    { label: "IQ", value: "65" },
    { label: "PPG", value: stats?.data?.meta?.stats?.categories[0]?.totals[17] ?? "--" },
    { label: "RPG", value: stats?.data?.meta?.stats?.categories[0]?.totals[11] ?? "--" },
    { label: "APG", value: stats?.data?.meta?.stats?.categories[0]?.totals[12] ?? "--" },
    { label: "PIE", value: "9.4" },
  ];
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
  };const draftInfo = stats?.data?.meta?.draft;
  const draftString = draftInfo && draftInfo.year && draftInfo.round && draftInfo.selection
  ? `${draftInfo.year} R${draftInfo.round} Pick${draftInfo.selection}`
  : "--";
  const playerPersonalInfo = [
    { label: "Height", value: convertHeight(stats?.data?.meta?.height) ?? "--" },
    { label: "Weight", value: `${stats?.data?.meta?.weight} lb` },
    { label: "Country", value: stats?.data?.meta?.birthPlace?.country ?? "--" },
    { label: "Experience", value: stats?.data?.meta?.experience?.years ?? "--" },
    { label: "Age", value: stats?.data?.meta?.age },
    { label: "Birthdate", value: formatDate(stats?.data?.meta?.dateOfBirth) ?? "--" },
    {
      label: "Draft",
      value: `${draftString}` ,
    },
    { label: "College", value: stats?.data?.meta?.draft?.college ?? "--" },
  ];
  const playerPersonalNflInfo = [
    { label: "Height", value: convertHeight(stats?.data?.meta?.height) ?? "--" },
    { label: "Weight", value: `${stats?.data?.meta?.weight} lb` },
    { label: "Country", value: stats?.data?.meta?.birthPlace?.country ?? "--" },
    { label: "Experience", value: `${stats?.data?.meta?.experience?.years ?? "--"} yrs` },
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
        <Row>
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
            :
            playerPersonalInfo.map((info, index) => (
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
