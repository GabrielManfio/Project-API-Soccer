import { Request, Response } from "express"
import { getClubsServices } from "../services/clubs-services"

export const getClubs = async (req: Request, res: Response) =>{
    const response = await getClubsServices()
    res.status(response.statusCode).json(response.body)
}