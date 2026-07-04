import { PlayerModel } from "../models/players-models";
import { StatisticsModels } from "../models/statistics-models";


const database: PlayerModel[] = [
  {
    id: 1,
    name: "Neymar",
    nationality: "Brazilian",
    position: "Forward",
    club: "Al-Hilal",
    statistics: {
      overall: 92,
      pace: 95,
      shooting: 94,
      passing: 93,
      dribbling: 96,
      defending: 35,
      physical: 75
    }
  },
  {
    id: 2,
    name: "Cristiano Ronaldo",
    nationality: "Portuguese",
    position: "Forward",
    club: "Al-Nassr",
    statistics: {
      overall: 91,
      pace: 89,
      shooting: 93,
      passing: 82,
      dribbling: 88,
      defending: 35,
      physical: 77
    }
  },
  {
    id: 3,
    name: "Lionel Messi",
    nationality: "Argentinian",
    position: "Forward",
    club: "Inter Miami",
    statistics: {
      overall: 90,
      pace: 85,
      shooting: 92,
      passing: 91,
      dribbling: 95,
      defending: 35,
      physical: 75
    }
  },
  {
    id: 4,
    name: "Kylian Mbappé",
    nationality: "French",
    position: "Forward",
    club: "Real Madrid",
    statistics: {
      overall: 92,
      pace: 98,
      shooting: 91,
      passing: 82,
      dribbling: 93,
      defending: 38,
      physical: 79
    }
  },
  {
    id: 5,
    name: "Erling Haaland",
    nationality: "Norwegian",
    position: "Striker",
    club: "Manchester City",
    statistics: {
      overall: 91,
      pace: 89,
      shooting: 95,
      passing: 70,
      dribbling: 82,
      defending: 45,
      physical: 90
    }
  },
  {
    id: 6,
    name: "Kevin De Bruyne",
    nationality: "Belgian",
    position: "Midfielder",
    club: "Manchester City",
    statistics: {
      overall: 91,
      pace: 74,
      shooting: 86,
      passing: 94,
      dribbling: 87,
      defending: 64,
      physical: 78
    }
  },
  {
    id: 7,
    name: "Vinícius Júnior",
    nationality: "Brazilian",
    position: "Forward",
    club: "Real Madrid",
    statistics: {
      overall: 89,
      pace: 96,
      shooting: 84,
      passing: 79,
      dribbling: 91,
      defending: 32,
      physical: 70
    }
  },
  {
    id: 8,
    name: "Jude Bellingham",
    nationality: "English",
    position: "Midfielder",
    club: "Real Madrid",
    statistics: {
      overall: 90,
      pace: 82,
      shooting: 84,
      passing: 86,
      dribbling: 88,
      defending: 78,
      physical: 84
    }
  },
  {
    id: 9,
    name: "Rodri",
    nationality: "Spanish",
    position: "Defensive Midfielder",
    club: "Manchester City",
    statistics: {
      overall: 90,
      pace: 66,
      shooting: 80,
      passing: 88,
      dribbling: 84,
      defending: 87,
      physical: 85
    }
  },
  {
    id: 10,
    name: "Mohamed Salah",
    nationality: "Egyptian",
    position: "Forward",
    club: "Liverpool",
    statistics: {
      overall: 90,
      pace: 91,
      shooting: 89,
      passing: 81,
      dribbling: 89,
      defending: 45,
      physical: 76
    }
  },
  {
    id: 11,
    name: "Harry Kane",
    nationality: "English",
    position: "Striker",
    club: "Bayern Munich",
    statistics: {
      overall: 90,
      pace: 70,
      shooting: 93,
      passing: 84,
      dribbling: 82,
      defending: 48,
      physical: 83
    }
  },
  {
    id: 12,
    name: "Robert Lewandowski",
    nationality: "Polish",
    position: "Striker",
    club: "Barcelona",
    statistics: {
      overall: 90,
      pace: 75,
      shooting: 92,
      passing: 79,
      dribbling: 85,
      defending: 44,
      physical: 84
    }
  },
  {
    id: 13,
    name: "Luka Modrić",
    nationality: "Croatian",
    position: "Midfielder",
    club: "Real Madrid",
    statistics: {
      overall: 88,
      pace: 74,
      shooting: 76,
      passing: 90,
      dribbling: 89,
      defending: 72,
      physical: 67
    }
  },
  {
    id: 14,
    name: "Pedri",
    nationality: "Spanish",
    position: "Midfielder",
    club: "Barcelona",
    statistics: {
      overall: 87,
      pace: 80,
      shooting: 74,
      passing: 86,
      dribbling: 90,
      defending: 68,
      physical: 72
    }
  },
  {
    id: 15,
    name: "Bukayo Saka",
    nationality: "English",
    position: "Winger",
    club: "Arsenal",
    statistics: {
      overall: 88,
      pace: 88,
      shooting: 84,
      passing: 82,
      dribbling: 88,
      defending: 60,
      physical: 74
    }
  },
];


export const findAllPlayers = async (): Promise<(PlayerModel )[]> => {
  return database;
}

export const findPlayerById = async (id: number): Promise<PlayerModel | undefined> => {
  return database.find((player) =>   player.id === id)
}

export const insertPlayer = async (player: PlayerModel) => { 
  database.push(player);
}

export const deletePlayer = async (id: number)=> {
  const index = database.findIndex((player) => player.id === id);

  if(index !== -1){
    database.splice(index, 1);
    return true
  }
  return false
}

export const findeAndModifyPlayer = async (id: number, statistics: StatisticsModels) => {
  const playerIndex = database.findIndex((player) => player.id === id);

  if(playerIndex !== -1) {
    database[playerIndex].statistics = statistics;
  }
  return database[playerIndex];
}