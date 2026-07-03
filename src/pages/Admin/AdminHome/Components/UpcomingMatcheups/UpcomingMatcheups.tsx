import { useEffect, useState } from "react";
import Styles from "./styles.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import { Card } from "react-bootstrap";
import PlayersAndTeamAvatar from "src/components/common/PlayersAndTeamAvatar";
import Heading from "src/components/common/Heading";
import { useNavigate } from "react-router-dom";
import { formatMatchupsDate } from "src/utils/date";

const UpcomingMatcheups = ({ upComingMatches}) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (upComingMatches && upComingMatches.length > 0) {
      setLoading(false);
    } else {
      setLoading(true);
    }
  }, [upComingMatches]);

  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(`campaign/matchup-list`);
  };
  
  return (
    <div className={Styles.TodayEventMainWrapper}>
      <div className={Styles.TodayEventLeftMain}>
        <div className={Styles.TodayEventLeftHeading}>Upcoming Matchups</div>
        <div className={Styles.TodayEventLeftHeadingLine}>
          <hr />
        </div>
      </div>
      <div className={Styles.TodayEventMiddleMain}>
        <Swiper
          spaceBetween={10}
          slidesPerView={"auto"}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1440: { slidesPerView: 4 },
          }}
        >
            {upComingMatches?.length > 0 ? (
              upComingMatches.map((item, index) => (
                <SwiperSlide key={index}>
                    <Card className="text-start border-0 cursor-pointer" onClick={handleNavigate}>
                      <Card.Body
                        className="d-flex align-items-center p-0 py-4"
                        style={{
                          borderRight: "1px solid gray",
                          paddingRight: "10px",
                        }}
                      >
                        <div style={{ marginRight: "10px" }}>
                          <PlayersAndTeamAvatar
                           image={
                              item?.competitions?.[0]?.competitors?.[0]?.team.abbreviation === "WSH" || 
                              item?.competitions?.[0]?.competitors?.[0]?.team.abbreviation === "MIN"
                                ? item?.competitions?.[0]?.competitors?.[1]?.team.logos?.[0]?.href
                                : item?.competitions?.[0]?.competitors?.[0]?.team.logos?.[0]?.href
                            }
                            name={item?.shortName}
                            size="x-small-2"
                            varaint="round"
                            backgroundColor="red"
                          />
                        </div>
                        <div>
                          <Card.Title className="mb-0">
                            <Heading
                              label={item?.shortName}
                              customClasses="p-0 graphik-medium f16"
                              variant="heading4"
                            />
                          </Card.Title>
                          <Card.Text className="mb-0">
                            <Heading
                              label={formatMatchupsDate(item?.date)}
                              customClasses="p-0 graphik-reg f14 c-gray"
                              variant="heading4"
                            />
                          </Card.Text>
                        </div>
                      </Card.Body>
                  </Card>
                </SwiperSlide>
              ))
              ) : (
                <div className="text-center p-4">
                  <Heading
                    label="No upcoming matches found"
                    customClasses="p-0 graphik-medium f16"
                    variant="heading4"
                  />
                </div>
              )}
        </Swiper>
      </div>
    </div>
  );
};

export default UpcomingMatcheups;
