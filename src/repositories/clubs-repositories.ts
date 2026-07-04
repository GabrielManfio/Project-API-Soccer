import { ClubModel } from "../models/clubs-models";
import fs from "fs/promises"


const database = [
  {
    id: 1,
    name: "Al-Hilal",
  },
  {
    id: 2,
    name: "Al-Nassr",
  },
  {
    id: 3,
    name: "Inter Miami",
  },
  {
    id: 4,
    name: "Real Madrid",
  },
  {
    id: 5,
    name: "Manchester City",
  },
  {
    id: 6,
    name: "Liverpool",
  },
  {
    id: 7,
    name: "Bayern Munich",
  },
  {
    id: 8,
    name: "Barcelona",
  },
  {
    id: 9,
    name: "Arsenal",
  }
];

export const findAllClubs = async (): Promise<ClubModel[]> => {
    const data = await fs.readFile("./src/data/clubs.json", "utf-8")
    const clubs:ClubModel[] =  JSON.parse(data)
  return clubs;
}