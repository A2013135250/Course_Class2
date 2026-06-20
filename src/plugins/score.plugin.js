import FootballClient from "../infrastructure/api/football.client.js";

export default class ScorePlugin{

async obtenerPartidos(){
const api=new FootballClient();
return await api.getMatches();
}

}