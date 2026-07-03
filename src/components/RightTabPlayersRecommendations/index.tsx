import { useEffect, useState } from "react";
import SportsRecommendation from "src/components/common/SportsRecommendation";
//NBA
const NBAplayer1 = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nba/logo-(31)-1.png";
const NBAplayer2 = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nba/logo-(12).png";
const nbaPlay1 = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/Rectangle-NBA.png";
import { useRobiAi } from "src/hooks/useRobiAi";
import { useSports } from "src/hooks/form/useSports";


interface robiAction {
  role: string;
  time: any;
  secondsFromStart: Number;
  name: string;
  result: any;
  toolCallId: string;
}

const robiActionsList: robiAction[] = [];

const RightTabPlayersRecommendations = () => {
  const [sportsRecommendations, setSportsRecommendations] = useState<any[]>([]);

  const { vapi } = useRobiAi();
  const {
    getRecommendationData, getSportsRecommendations, store: { recommendationData, robiSportsRecommendations }
  } = useSports(null);

  useEffect(() => {
    getSportsRecommendations();
  }, []);

  useEffect(() => {
    // @ts-ignore
    setSportsRecommendations(robiSportsRecommendations);
  }, [robiSportsRecommendations]);

  const [nbasportsRecommendations, setNbaSportsRecommendations] = useState<any>(
    {
      recommendations: [
        {
          key: "1",
          subHeading: "PlayBook",
          heading: "Thru Chase",
          text: "1 hits 3 and shallow cuts through. 3 hits 4 and 4 hits back to 1 whichturns into a ‘Pass and Follow’ Pick and Roll. 5 and 2 clear to corner.",
          buttonLabel: "Take Action",
          headingSecondary: null,
          textSecondary: null,
          teamImage: [
            {
              team1: NBAplayer1,
              team2: NBAplayer2,
            },
          ],
          coordinates: [
            {
              "action": "dribble",
              "id": 1,
              "label": 1,
              "path": [
                {
                  "x": 500,
                  "y": 500
                },
                {
                  "x": 520,
                  "y": 480
                },
                {
                  "x": 540,
                  "y": 460
                },
                {
                  "x": 560,
                  "y": 440
                },
                {
                  "x": 580,
                  "y": 420
                },
                {
                  "x": 600,
                  "y": 400
                },
                {
                  "x": 620,
                  "y": 380
                },
                {
                  "x": 640,
                  "y": 360
                },
                {
                  "x": 660,
                  "y": 340
                },
                {
                  "x": 680,
                  "y": 320
                },
                {
                  "x": 700,
                  "y": 300
                }
              ],
              "radius": 20,
              "x": 500,
              "y": 500
            },
            {
              "action": "pass",
              "id": 2,
              "label": 2,
              "path": [
                {
                  "x": 200,
                  "y": 350
                },
                {
                  "x": 220,
                  "y": 370
                },
                {
                  "x": 240,
                  "y": 390
                },
                {
                  "x": 260,
                  "y": 410
                },
                {
                  "x": 280,
                  "y": 430
                },
                {
                  "x": 300,
                  "y": 450
                },
                {
                  "x": 320,
                  "y": 470
                },
                {
                  "x": 340,
                  "y": 490
                },
                {
                  "x": 360,
                  "y": 510
                },
                {
                  "x": 380,
                  "y": 530
                },
                {
                  "x": 400,
                  "y": 550
                }
              ],
              "radius": 20,
              "x": 200,
              "y": 350
            },
            {
              "action": "cut",
              "id": 3,
              "label": 3,
              "path": [
                {
                  "x": 900,
                  "y": 350
                },
                {
                  "x": 880,
                  "y": 370
                },
                {
                  "x": 860,
                  "y": 390
                },
                {
                  "x": 840,
                  "y": 410
                },
                {
                  "x": 820,
                  "y": 430
                },
                {
                  "x": 800,
                  "y": 450
                },
                {
                  "x": 780,
                  "y": 470
                },
                {
                  "x": 760,
                  "y": 490
                },
                {
                  "x": 740,
                  "y": 510
                },
                {
                  "x": 720,
                  "y": 530
                },
                {
                  "x": 700,
                  "y": 550
                }
              ],
              "radius": 20,
              "x": 900,
              "y": 350
            },
            {
              "action": "shoot",
              "id": 4,
              "label": 4,
              "path": [
                {
                  "x": 300,
                  "y": 200
                },
                {
                  "x": 320,
                  "y": 220
                },
                {
                  "x": 340,
                  "y": 240
                },
                {
                  "x": 360,
                  "y": 260
                },
                {
                  "x": 380,
                  "y": 280
                },
                {
                  "x": 400,
                  "y": 300
                },
                {
                  "x": 420,
                  "y": 320
                },
                {
                  "x": 440,
                  "y": 340
                },
                {
                  "x": 460,
                  "y": 360
                },
                {
                  "x": 480,
                  "y": 380
                },
                {
                  "x": 500,
                  "y": 400
                }
              ],
              "radius": 20,
              "x": 300,
              "y": 200
            },
            {
              "action": "dribble",
              "id": 5,
              "label": 5,
              "path": [
                {
                  "x": 700,
                  "y": 200
                },
                {
                  "x": 680,
                  "y": 220
                },
                {
                  "x": 660,
                  "y": 240
                },
                {
                  "x": 640,
                  "y": 260
                },
                {
                  "x": 620,
                  "y": 280
                },
                {
                  "x": 600,
                  "y": 300
                },
                {
                  "x": 580,
                  "y": 320
                },
                {
                  "x": 560,
                  "y": 340
                },
                {
                  "x": 540,
                  "y": 360
                },
                {
                  "x": 520,
                  "y": 380
                },
                {
                  "x": 500,
                  "y": 400
                }
              ],
              "radius": 20,
              "x": 700,
              "y": 200
            },
            {
              "action": "cut",
              "id": "X1",
              "label": "X1",
              "path": [
                {
                  "x": 100,
                  "y": 350
                },
                {
                  "x": 120,
                  "y": 370
                },
                {
                  "x": 140,
                  "y": 390
                },
                {
                  "x": 160,
                  "y": 410
                },
                {
                  "x": 180,
                  "y": 430
                },
                {
                  "x": 200,
                  "y": 450
                },
                {
                  "x": 220,
                  "y": 470
                },
                {
                  "x": 240,
                  "y": 490
                },
                {
                  "x": 260,
                  "y": 510
                },
                {
                  "x": 280,
                  "y": 530
                },
                {
                  "x": 300,
                  "y": 550
                }
              ],
              "radius": 20,
              "x": 100,
              "y": 350
            },
            {
              "action": "pass",
              "id": "X2",
              "label": "X2",
              "path": [
                {
                  "x": 700,
                  "y": 570
                },
                {
                  "x": 680,
                  "y": 550
                },
                {
                  "x": 660,
                  "y": 530
                },
                {
                  "x": 640,
                  "y": 510
                },
                {
                  "x": 620,
                  "y": 490
                },
                {
                  "x": 600,
                  "y": 470
                },
                {
                  "x": 580,
                  "y": 450
                },
                {
                  "x": 560,
                  "y": 430
                },
                {
                  "x": 540,
                  "y": 410
                },
                {
                  "x": 520,
                  "y": 390
                },
                {
                  "x": 500,
                  "y": 370
                }
              ],
              "radius": 20,
              "x": 700,
              "y": 570
            },
            {
              "action": "dribble",
              "id": "X3",
              "label": "X3",
              "path": [
                {
                  "x": 500,
                  "y": 380
                },
                {
                  "x": 520,
                  "y": 400
                },
                {
                  "x": 540,
                  "y": 420
                },
                {
                  "x": 560,
                  "y": 440
                },
                {
                  "x": 580,
                  "y": 460
                },
                {
                  "x": 600,
                  "y": 480
                },
                {
                  "x": 620,
                  "y": 500
                },
                {
                  "x": 640,
                  "y": 520
                },
                {
                  "x": 660,
                  "y": 540
                },
                {
                  "x": 680,
                  "y": 560
                },
                {
                  "x": 700,
                  "y": 580
                }
              ],
              "radius": 20,
              "x": 500,
              "y": 380
            },
            {
              "action": "shoot",
              "id": "X4",
              "label": "X4",
              "path": [
                {
                  "x": 300,
                  "y": 500
                },
                {
                  "x": 320,
                  "y": 480
                },
                {
                  "x": 340,
                  "y": 460
                },
                {
                  "x": 360,
                  "y": 440
                },
                {
                  "x": 380,
                  "y": 420
                },
                {
                  "x": 400,
                  "y": 400
                },
                {
                  "x": 420,
                  "y": 380
                },
                {
                  "x": 440,
                  "y": 360
                },
                {
                  "x": 460,
                  "y": 340
                },
                {
                  "x": 480,
                  "y": 320
                },
                {
                  "x": 500,
                  "y": 300
                }
              ],
              "radius": 20,
              "x": 300,
              "y": 500
            },
            {
              "action": "cut",
              "id": "X5",
              "label": "X5",
              "path": [
                {
                  "x": 900,
                  "y": 500
                },
                {
                  "x": 880,
                  "y": 480
                },
                {
                  "x": 860,
                  "y": 460
                },
                {
                  "x": 840,
                  "y": 440
                },
                {
                  "x": 820,
                  "y": 420
                },
                {
                  "x": 800,
                  "y": 400
                },
                {
                  "x": 780,
                  "y": 380
                },
                {
                  "x": 760,
                  "y": 360
                },
                {
                  "x": 740,
                  "y": 340
                },
                {
                  "x": 720,
                  "y": 320
                },
                {
                  "x": 700,
                  "y": 300
                }
              ],
              "radius": 20,
              "x": 900,
              "y": 500
            }
          ],
        },
        {
          key: "2",
          subHeading: "PlayBook",
          heading: "Zone Defense with Active Hands",
          text: "Implement a 2-3 zone with active hands to disrupt Trae Young's passing lanes and shooting rhythm.",
          buttonLabel: "Take Action",
          headingSecondary: null,
          textSecondary: null,
          teamImage: [
            {
              team1: "Washington Wizards",
              team2: "Atlanta Hawks",
            },
          ],
          coordinates: [
            {
              "action": "dribble",
              "id": 1,
              "label": 1,
              "path": [
                {
                  "x": 180,
                  "y": 900
                },
                {
                  "x": 200,
                  "y": 880
                },
                {
                  "x": 220,
                  "y": 860
                },
                {
                  "x": 240,
                  "y": 840
                },
                {
                  "x": 260,
                  "y": 820
                },
                {
                  "x": 280,
                  "y": 800
                },
                {
                  "x": 300,
                  "y": 780
                },
                {
                  "x": 320,
                  "y": 760
                },
                {
                  "x": 340,
                  "y": 740
                },
                {
                  "x": 360,
                  "y": 720
                },
                {
                  "x": 380,
                  "y": 700
                },
                {
                  "x": 400,
                  "y": 680
                },
                {
                  "x": 420,
                  "y": 660
                },
                {
                  "x": 440,
                  "y": 640
                },
                {
                  "x": 460,
                  "y": 620
                }
              ],
              "radius": 20,
              "x": 180,
              "y": 900
            },
            {
              "action": "pass",
              "id": 2,
              "label": 2,
              "path": [
                {
                  "x": 380,
                  "y": 850
                },
                {
                  "x": 400,
                  "y": 830
                },
                {
                  "x": 420,
                  "y": 810
                },
                {
                  "x": 440,
                  "y": 790
                },
                {
                  "x": 460,
                  "y": 770
                },
                {
                  "x": 480,
                  "y": 750
                },
                {
                  "x": 500,
                  "y": 730
                },
                {
                  "x": 520,
                  "y": 710
                },
                {
                  "x": 540,
                  "y": 690
                },
                {
                  "x": 560,
                  "y": 670
                },
                {
                  "x": 580,
                  "y": 650
                },
                {
                  "x": 600,
                  "y": 630
                },
                {
                  "x": 620,
                  "y": 610
                },
                {
                  "x": 640,
                  "y": 590
                },
                {
                  "x": 660,
                  "y": 570
                }
              ],
              "radius": 20,
              "x": 380,
              "y": 850
            },
            {
              "action": "shoot",
              "id": 3,
              "label": 3,
              "path": [
                {
                  "x": 520,
                  "y": 850
                },
                {
                  "x": 540,
                  "y": 830
                },
                {
                  "x": 560,
                  "y": 810
                },
                {
                  "x": 580,
                  "y": 790
                },
                {
                  "x": 600,
                  "y": 770
                },
                {
                  "x": 620,
                  "y": 750
                },
                {
                  "x": 640,
                  "y": 730
                },
                {
                  "x": 660,
                  "y": 710
                },
                {
                  "x": 680,
                  "y": 690
                },
                {
                  "x": 700,
                  "y": 670
                },
                {
                  "x": 720,
                  "y": 650
                },
                {
                  "x": 740,
                  "y": 630
                },
                {
                  "x": 760,
                  "y": 610
                },
                {
                  "x": 780,
                  "y": 590
                },
                {
                  "x": 800,
                  "y": 570
                }
              ],
              "radius": 20,
              "x": 520,
              "y": 850
            },
            {
              "action": "cut",
              "id": 4,
              "label": 4,
              "path": [
                {
                  "x": 700,
                  "y": 800
                },
                {
                  "x": 720,
                  "y": 780
                },
                {
                  "x": 740,
                  "y": 760
                },
                {
                  "x": 760,
                  "y": 740
                },
                {
                  "x": 780,
                  "y": 720
                },
                {
                  "x": 800,
                  "y": 700
                },
                {
                  "x": 820,
                  "y": 680
                },
                {
                  "x": 840,
                  "y": 660
                },
                {
                  "x": 860,
                  "y": 640
                },
                {
                  "x": 880,
                  "y": 620
                },
                {
                  "x": 900,
                  "y": 600
                },
                {
                  "x": 920,
                  "y": 580
                },
                {
                  "x": 940,
                  "y": 560
                },
                {
                  "x": 960,
                  "y": 540
                },
                {
                  "x": 980,
                  "y": 520
                }
              ],
              "radius": 20,
              "x": 700,
              "y": 800
            },
            {
              "action": "dribble",
              "id": 5,
              "label": 5,
              "path": [
                {
                  "x": 900,
                  "y": 750
                },
                {
                  "x": 920,
                  "y": 730
                },
                {
                  "x": 940,
                  "y": 710
                },
                {
                  "x": 960,
                  "y": 690
                }

              ],
              "radius": 20,
              "x": 900,
              "y": 750
            },
            {
              "action": "dribble",
              "id": "X1",
              "label": "X1",
              "path": [
                {
                  "x": 100,
                  "y": 350
                },
                {
                  "x": 120,
                  "y": 370
                },
                {
                  "x": 140,
                  "y": 390
                },
                {
                  "x": 160,
                  "y": 410
                },
                {
                  "x": 180,
                  "y": 430
                },
                {
                  "x": 200,
                  "y": 450
                },
                {
                  "x": 220,
                  "y": 470
                },
                {
                  "x": 240,
                  "y": 490
                },
                {
                  "x": 260,
                  "y": 510
                },
                {
                  "x": 280,
                  "y": 530
                },
                {
                  "x": 300,
                  "y": 550
                },
                {
                  "x": 320,
                  "y": 570
                },
                {
                  "x": 340,
                  "y": 590
                },
                {
                  "x": 360,
                  "y": 610
                },
                {
                  "x": 380,
                  "y": 630
                }
              ],
              "radius": 20,
              "x": 100,
              "y": 350
            },
            {
              "action": "pass",
              "id": "X2",
              "label": "X2",
              "path": [
                {
                  "x": 700,
                  "y": 370
                },
                {
                  "x": 720,
                  "y": 390
                },
                {
                  "x": 740,
                  "y": 410
                },
                {
                  "x": 760,
                  "y": 430
                },
                {
                  "x": 780,
                  "y": 450
                },
                {
                  "x": 800,
                  "y": 470
                },
                {
                  "x": 820,
                  "y": 490
                },
                {
                  "x": 840,
                  "y": 510
                },
                {
                  "x": 860,
                  "y": 530
                },
                {
                  "x": 880,
                  "y": 550
                },
                {
                  "x": 900,
                  "y": 570
                },
                {
                  "x": 920,
                  "y": 590
                },
                {
                  "x": 940,
                  "y": 610
                },
                {
                  "x": 960,
                  "y": 630
                },
                {
                  "x": 980,
                  "y": 650
                }
              ],
              "radius": 20,
              "x": 700,
              "y": 370
            },
            {
              "action": "shoot",
              "id": "X3",
              "label": "X3",
              "path": [
                {
                  "x": 500,
                  "y": 380
                },
                {
                  "x": 520,
                  "y": 400
                },
                {
                  "x": 540,
                  "y": 420
                },
                {
                  "x": 560,
                  "y": 440
                },
                {
                  "x": 580,
                  "y": 460
                },
                {
                  "x": 600,
                  "y": 480
                },
                {
                  "x": 620,
                  "y": 500
                },
                {
                  "x": 640,
                  "y": 520
                },
                {
                  "x": 660,
                  "y": 540
                },
                {
                  "x": 680,
                  "y": 560
                },
                {
                  "x": 700,
                  "y": 580
                },
                {
                  "x": 720,
                  "y": 600
                },
                {
                  "x": 740,
                  "y": 620
                },
                {
                  "x": 760,
                  "y": 640
                },
                {
                  "x": 780,
                  "y": 660
                }
              ],
              "radius": 20,
              "x": 500,
              "y": 380
            },
            {
              "action": "cut",
              "id": "X4",
              "label": "X4",
              "path": [
                {
                  "x": 300,
                  "y": 400
                },
                {
                  "x": 320,
                  "y": 420
                },
                {
                  "x": 340,
                  "y": 440
                },
                {
                  "x": 360,
                  "y": 460
                },
                {
                  "x": 380,
                  "y": 480
                },
                {
                  "x": 400,
                  "y": 500
                },
                {
                  "x": 420,
                  "y": 520
                },
                {
                  "x": 440,
                  "y": 540
                },
                {
                  "x": 460,
                  "y": 560
                },
                {
                  "x": 480,
                  "y": 580
                },
                {
                  "x": 500,
                  "y": 600
                },
                {
                  "x": 520,
                  "y": 620
                },
                {
                  "x": 540,
                  "y": 640
                },
                {
                  "x": 560,
                  "y": 660
                },
                {
                  "x": 580,
                  "y": 680
                }
              ],
              "radius": 20,
              "x": 300,
              "y": 400
            },
            {
              "action": "dribble",
              "id": "X5",
              "label": "X5",
              "path": [
                {
                  "x": 400,
                  "y": 420
                },
                {
                  "x": 420,
                  "y": 440
                },
                {
                  "x": 440,
                  "y": 460
                },
                {
                  "x": 460,
                  "y": 480
                },
                {
                  "x": 480,
                  "y": 500
                },
                {
                  "x": 500,
                  "y": 520
                },
                {
                  "x": 520,
                  "y": 540
                },
                {
                  "x": 540,
                  "y": 560
                },
                {
                  "x": 560,
                  "y": 580
                },
                {
                  "x": 580,
                  "y": 600
                },
                {
                  "x": 600,
                  "y": 620
                },
                {
                  "x": 620,
                  "y": 640
                },
                {
                  "x": 640,
                  "y": 660
                },
                {
                  "x": 660,
                  "y": 680
                },
                {
                  "x": 680,
                  "y": 700
                }
              ],
              "radius": 20,
              "x": 400,
              "y": 420
            }
          ],
        },
        {
          key: "3",
          subHeading: "PlayBook",
          heading: "Pick and Roll with Beal and Porzingis",
          text: "Bradley Beal initiates a pick and roll with Kristaps Porzingis to exploit defensive mismatches.",
          buttonLabel: "Take Action",
          headingSecondary: null,
          textSecondary: null,
          teamImage: [
            {
              team1: "Washington Wizards",
              team2: "Atlanta Hawks",
            },
          ],
          coordinates: [
            {
              action: "dribble",
              id: 1,
              path: [
                {
                  x: 200,
                  y: 1000,
                },
                {
                  x: 300,
                  y: 800,
                },
                {
                  x: 400,
                  y: 600,
                },
                {
                  x: 500,
                  y: 400,
                },
                {
                  x: 600,
                  y: 250,
                },
              ],
              radius: 20,
              x: 200,
              y: 1200,
            },
            {
              action: "pass",
              id: 2,
              path: [
                {
                  x: 400,
                  y: 1000,
                },
                {
                  x: 500,
                  y: 800,
                },
                {
                  x: 600,
                  y: 600,
                },
                {
                  x: 650,
                  y: 400,
                },
                {
                  x: 600,
                  y: 250,
                },
              ],
              radius: 20,
              x: 400,
              y: 1200,
            },
            {
              action: "shoot",
              id: 3,
              path: [
                {
                  x: 600,
                  y: 1000,
                },
                {
                  x: 700,
                  y: 800,
                },
                {
                  x: 800,
                  y: 600,
                },
                {
                  x: 700,
                  y: 400,
                },
                {
                  x: 600,
                  y: 250,
                },
              ],
              radius: 20,
              x: 600,
              y: 1200,
            },
            {
              action: "cut",
              id: 4,
              path: [
                {
                  x: 800,
                  y: 1000,
                },
                {
                  x: 900,
                  y: 800,
                },
                {
                  x: 800,
                  y: 600,
                },
                {
                  x: 700,
                  y: 400,
                },
                {
                  x: 600,
                  y: 250,
                },
              ],
              radius: 20,
              x: 800,
              y: 1200,
            },
            {
              action: "dribble",
              id: 5,
              path: [
                {
                  x: 1000,
                  y: 1000,
                },
                {
                  x: 900,
                  y: 800,
                },
                {
                  x: 800,
                  y: 600,
                },
                {
                  x: 700,
                  y: 400,
                },
                {
                  x: 600,
                  y: 250,
                },
              ],
              radius: 20,
              x: 1000,
              y: 1200,
            },

            {
              action: "defend",
              id: "X1",
              path: [
                {
                  x: 200,
                  y: 400,
                },
                {
                  x: 300,
                  y: 600,
                },
                {
                  x: 400,
                  y: 800,
                },
                {
                  x: 500,
                  y: 1000,
                },
                {
                  x: 600,
                  y: 1200,
                },
              ],
              radius: 20,
              x: 200,
              y: 250,
            },
            {
              action: "defend",
              id: "X2",
              path: [
                {
                  x: 400,
                  y: 400,
                },
                {
                  x: 500,
                  y: 600,
                },
                {
                  x: 600,
                  y: 800,
                },
                {
                  x: 700,
                  y: 1000,
                },
                {
                  x: 800,
                  y: 1200,
                },
              ],
              radius: 20,
              x: 400,
              y: 250,
            },
            {
              action: "defend",
              id: "X3",
              path: [
                {
                  x: 600,
                  y: 400,
                },
                {
                  x: 700,
                  y: 600,
                },
                {
                  x: 800,
                  y: 800,
                },
                {
                  x: 900,
                  y: 1000,
                },
                {
                  x: 1000,
                  y: 1200,
                },
              ],
              radius: 20,
              x: 600,
              y: 250,
            },
            {
              action: "defend",
              id: "X4",
              path: [
                {
                  x: 800,
                  y: 400,
                },
                {
                  x: 900,
                  y: 600,
                },
                {
                  x: 1000,
                  y: 800,
                },
                {
                  x: 900,
                  y: 1000,
                },
                {
                  x: 800,
                  y: 1200,
                },
              ],
              radius: 20,
              x: 800,
              y: 250,
            },
            {
              action: "defend",
              id: "X5",
              path: [
                {
                  x: 1000,
                  y: 400,
                },
                {
                  x: 900,
                  y: 600,
                },
                {
                  x: 800,
                  y: 800,
                },
                {
                  x: 700,
                  y: 1000,
                },
                {
                  x: 600,
                  y: 1200,
                },
              ],
              radius: 20,
              x: 1000,
              y: 250,
            },
          ],
        },

      ],
    }
  );



  const addActionToRobiList = (action: robiAction) => {
    const actionIndex = robiActionsList.findIndex(
      (el) => el.toolCallId === action.toolCallId
    );

    if (actionIndex === -1) {
      robiActionsList.push(action);
      getRecommendationData(action.result.response?.coordinates, action.result.response?.content)
      // unshift to the beginning of the array nbasportsRecommendations
      setNbaSportsRecommendations({
        ...nbasportsRecommendations,
        recommendations: [
          {
            key: "600",
            subHeading: "PlayBook",
            heading: action.result.response?.heading,
            text: action.result.response?.text,
            buttonLabel: "Take Action",
            headingSecondary: null,
            textSecondary: null,
            teamImage: [
              {
                team1: NBAplayer1,
                team2: NBAplayer2,
              },
            ],
            coordinates: action.result.response?.coordinates,
            content: action.result.response?.content || '',
          },
          action.result.response,
          ...nbasportsRecommendations.recommendations,
        ],
      });
    }
  };

  useEffect(() => {
    vapi.on("message", (message) => {
      if (message?.type === "conversation-update") {
        if (message?.messages?.length) {
          message?.messages?.forEach((msg) => {
            if (msg?.role === "tool_call_result") {
              addActionToRobiList(msg);
            }
          });
        }
      }
    });

    return () => {
      vapi.stop();
    };
  }, []);

  return (
    <div>

      {/* {nbasportsRecommendations.recommendations.map((recommendation, index) => (
        <SportsRecommendation
          index={index}
          key={index}
          subHeading={recommendation?.subHeading}
          heading={recommendation.heading}
          text={recommendation.text}
          buttonLabel={recommendation.buttonLabel}
          headingSecondary={recommendation.headingSecondary}
          textSecondary={recommendation.textSecondary}
          teamImge={recommendation.teamImage}
          playImage={nbaPlay1}
          {...recommendation}
        />
      ))} */}

      {sportsRecommendations && Array.isArray(sportsRecommendations) && sportsRecommendations.map((recommendation, index) => (
        <SportsRecommendation
          index={index}
          key={index}
          subHeading={recommendation?.strategyName}
          heading={recommendation?.strategyName}
          text={recommendation?.strategyDescription}
          buttonLabel="Take Action"
          headingSecondary={recommendation?.strategyName}
          textSecondary={recommendation?.strategyDescription}
          teamImge={nbaPlay1}
          playImage={nbaPlay1}
          meta={recommendation}
          {...recommendation}
        />
      ))}

    </div>
  );
};

export default RightTabPlayersRecommendations;
