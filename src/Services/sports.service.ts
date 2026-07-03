/* eslint-disable @typescript-eslint/no-explicit-any */
import requests from './http.service';
import { AxiosResponse } from 'axios'

const Services = {
  getAll(): Promise<AxiosResponse> {
  return requests.get('/posts');
  },

  getDashBoradStats(sportsName: string, teamName: string): Promise<AxiosResponse> {
   return requests.get(`/sports-team/teamName/${sportsName}/${teamName}`);
  },
  getSportStandings(sportsName: string): Promise<AxiosResponse> {
    return requests.get(`/sports-standings/${sportsName}`);
   },
  getUpComingMatches(sportsName: string, teamName: string): Promise<AxiosResponse> {
  return requests.get(`/sports-team/upcoming-matches/${sportsName}/${teamName}`);
 },
  getTeamRoster(sportsName: string, teamName: string): Promise<AxiosResponse> {
    return requests.get(`/sports-player/playerByteamName/${sportsName}/${teamName}`);
  },
  getTeamRosterById(sportsName: string, teamId: string): Promise<AxiosResponse> {
    return requests.get(`/sports-player/playerByteamId/${sportsName}/${teamId}`);
  },
  getAllTeams(sportsName: string): Promise<AxiosResponse> {
    return requests.get(`/sports-team/${sportsName}`);
  },
  getAllSportsWorkspace(query:string): Promise<AxiosResponse> {
    return requests.get(`/workspace/ws/sports?${query?? ''}`);
  },
  getTeamStanding(sportsName: string, teamName: string): Promise<AxiosResponse> {
    return requests.get(`/sports-team/standings/${sportsName}/${teamName}`);
  },
  getTeamLeaders(sportsName: string, teamName: string): Promise<AxiosResponse> {
    if(sportsName && teamName) return requests.get(`/sports-player/player-standings-by-team/${sportsName}/${teamName}`);
  },
  getTeamsBySport(sport: string): Promise<AxiosResponse> {
    return requests.get(`/${sport}`);
  },
  getTeamById(teamId: string): Promise<AxiosResponse> {
    return requests.get(`/teamId/${teamId}`);
  },
  getTeamByName(teamName: string): Promise<AxiosResponse> {
    return requests.get(`/teamName/${teamName}`);
  },
  getPlayerById(playerId: string): Promise<AxiosResponse> {
    return requests.get(`/sports-player/playerId/${playerId}`);
  },
  getPlayerByApiId(sportsName: string, playerApiId: string): Promise<AxiosResponse> {
    return requests.get(`/sports-player/${sportsName}/idOnApi?idOnApi=${playerApiId}`);
  },
  getPlayerVideos(sport: string, playerId: string): Promise<AxiosResponse> {
    return requests.get(`/sports-player-links/${sport}/get-player-links-by-id/${playerId}`);
  },
  getPlayerByTeamId(TeamId: string): Promise<AxiosResponse> {
    return requests.get(`/playerByteamId/${TeamId}`);
  },
  getPlayerByName(playerName: string): Promise<AxiosResponse> {
    return requests.get(`/playerId/${playerName}`);
  },
  syncTeamFromRapid(sport: string): Promise<AxiosResponse> {
  return requests.get(`/sync/${sport}`);
  },
  getAnalyzePlayer(body: { player_slug: string; sports_name: string }): Promise<AxiosResponse> {
    return requests.post('https://01b7eda6b301.ngrok.app/sports/analyze-player', body);
  },
  getRobiRecommendations(){
    return requests.get('https://robistretegic.azurewebsites.net/sports/nba-strategies');
  },
  getById(id: string): Promise<AxiosResponse> {
    return requests.get(`/example/${id}`);
  },
  add(body: any): Promise<AxiosResponse> {
    return requests.post('/example', body);
  },
  update(id: string, body: any): Promise<AxiosResponse> {
    return requests.put(`/example/${id}`, body);
  },
  delete(id: string): Promise<AxiosResponse> {
    return requests.delete(`/example/${id}`);
  },
};
export default Services;