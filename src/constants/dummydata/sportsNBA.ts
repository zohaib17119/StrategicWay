
const NBACompany1 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nba/team-logo-1.png'
const NBACompany2 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nba/team-logo-2.png'
const NBACompany3 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nba/team-logo-3.png'
const NBACompany4 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nba/team-logo-4.png'
import { AxiosResponse } from 'axios';

const upComingMatchesDummy = {
    data: {
        upComingMatches: [
            { teamName: 'Atlanta Hawks', date: 'August 1, 2024 8:30pm', img: NBACompany1 },
            { teamName: '@Denver Nuggets', date: 'August 1, 2024 8:30pm', img: NBACompany2 },
            { teamName: 'Indiana Pacers', date: 'August 1, 2024 8:30pm', img: NBACompany3 },
            { teamName: 'Charlotte Hornets', date: 'August 1, 2024 8:30pm', img: NBACompany4 }
        ]
    }
}

export const getUpComingMatches = (): Promise<any> => {
    const response: any = {
        data: upComingMatchesDummy.data,
        status: 200,
        statusText: 'OK',
        headers: {},
        config: {},
    };

    return Promise.resolve(response);
}

const teamStatsDummy = {
    data: {
        teamStats: [
            { label: 'points per game', value: '113.7' },
            { label: 'rebounds per game', value: '41.1' },
            { label: 'assets per game', value: '27.9' },
            { label: 'pace', value: '103.07' },
            { label: 'offensive rating', value: '110.2' },
            { label: 'defensive rating', value: '118.9' },
        ]
    }
}

export const getTeamStats = (): Promise<any> => {
    const response: any = {
        data: teamStatsDummy.data,
        status: 200,
        statusText: 'OK',
        headers: {},
        config: {},
    };

    return Promise.resolve(response);
}

const teamStandingDummy = {
    data: {
        teamStanding: [
            { TEAM: 'Milwaukee Bucks', W: '58', L: '24', '%': '0.707', PF: '9376', PA: '8954' },
            { TEAM: 'Boston Celtics', W: '57', L: '25', '%': '0.695', PF: '9456', PA: '9003' },
            { TEAM: 'Philadelphia 76ers', W: '54', L: '28', '%': '0.659', PF: '9132', PA: '8791' },
            { TEAM: 'Cleveland Cavaliers', W: '51', L: '31', '%': '0.622', PF: '8921', PA: '8612' },
        ]
    }
}

export const getTeamStanding = (): Promise<any> => {
    const response: any = {
        data: teamStandingDummy.data,
        status: 200,
        statusText: 'OK',
        headers: {},
        config: {},
    };

    return Promise.resolve(response);
}
