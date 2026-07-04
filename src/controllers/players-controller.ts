import { Request, Response } from 'express';
import { createPlayerService, deletePlayerService, getPlayerByIdService, getPlayeService, updatePlayerService } from '../services/players-services';
import { noContent } from '../utils/http-helper';
import { StatisticsModels } from '../models/statistics-models';

type HttpResponse = {
    statusCode: number;
    body: any;
};

export const getPlayers = async (req: Request, res: Response) => {
    const httpResponse = await getPlayeService(req.query) as HttpResponse;
    res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const getPlayerById = async (req: Request, res: Response) => {
    const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const id = Number(idParam);
    const httpResponse = await getPlayerByIdService(id) as HttpResponse;
    res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const postPlayer = async (req: Request, res: Response) => {
    const bodyValue = req.body;
    const httpResponse = await createPlayerService(bodyValue) as unknown as HttpResponse;

    if (httpResponse) {
        res.status(httpResponse.statusCode).json(httpResponse.body);
    } else {
        const response = await noContent() as HttpResponse;
        res.status(response.statusCode).json(response.body);
    }
};

export const deletePlayer = async (req: Request, res: Response) => {
    const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const id = parseInt(idParam);
    const httpResponse = await deletePlayerService(id);

    res.status(httpResponse.statusCode).json(httpResponse.body);
}

export const updatePlayer = async (req: Request, res: Response) => {
    const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const id = parseInt(idParam);
    const playerData: StatisticsModels = req.body;
    const httpResponse = await updatePlayerService(id, playerData)

    res.status(httpResponse.statusCode).json(httpResponse.body);

}
