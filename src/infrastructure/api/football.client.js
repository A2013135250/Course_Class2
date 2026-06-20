import {API_KEY} from "./config.js";

export default class FootballClient{

async getMatches(){

try{

const response=await fetch(
"https://api.football-data.org/v4/matches",
{
headers:{
"X-Auth-Token":API_KEY
}
});

const data=await response.json();

return data.matches.slice(0,5);

}catch(e){

return [
{
homeTeam:{name:"Argentina"},
awayTeam:{name:"Brasil"}
}
];

}

}

}