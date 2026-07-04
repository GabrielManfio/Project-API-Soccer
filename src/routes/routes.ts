import {Router} from 'express';
import { deletePlayer, getPlayerById, getPlayers, postPlayer, updatePlayer } from '../controllers/players-controller';
import * as ClubsController from "../controllers/clubs-controller"

const router = Router();

router.get("/players", getPlayers);
router.post("/players", postPlayer);


router.get("/players/:id", getPlayerById);

router.delete("/players/:id", deletePlayer);

router.patch("/players/:id", updatePlayer);

router.get("/clubs", ClubsController.getClubs)

export default router;