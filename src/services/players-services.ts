import { response } from "express";
import { PlayerModel } from "../models/players-models";
import * as PlayerRepository from "../repositories/players-repositories";
import { findPlayerById } from "../repositories/players-repositories";
import { badRequest, created, noContent, ok } from "../utils/http-helper";
import { StatisticsModels } from "../models/statistics-models";


export const getPlayeService = async (playerData: any) => {
    const data = await PlayerRepository.findAllPlayers();
    let response = null;

    if(data) {
       response = await ok(data);
    } else {
        response = await noContent();
    
    }
    return response;

};

export const getPlayerByIdService = async (id: number) => {
    const data = await findPlayerById(id);
    let response = null;

    if(data){
        response = await ok(data);
    }else {
        response = await noContent();
    }

    return response;
}

export const createPlayerService = async (player: PlayerModel) => {
    let response = null;

    if(Object.keys(player).length !== 0) {
        await PlayerRepository.insertPlayer(player);
        response = await created(player);

    }else {
        response = await badRequest();
    }

    return response;
}

export const deletePlayerService = async (id: number) => {
    let response = null;
    const isDeleted = await PlayerRepository.deletePlayer(id)

    if(isDeleted){
        response = await ok({message: "deleted"})
    } else {
        response = badRequest()
    }
    return response
}

export const updatePlayerService = async (id: number, statistics: StatisticsModels) => {
    const data = await PlayerRepository.findeAndModifyPlayer(id, statistics);
    let response = null;

if(Object.keys(statistics).length === 0) {
     response = await badRequest();
    return response;
}else{
    response = await ok(data);
    }
 return response;
}   