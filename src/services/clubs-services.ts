import { ok } from "../utils/http-helper"
import * as repository from "../repositories/clubs-repositories"

export const getClubsServices = async ()=>{
    const database =  await repository.findAllClubs()

    const response = ok(database)

    return response 
}