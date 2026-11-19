import {Router} from "express"
import {login} from "../controllers/auth_controllers.js"
import { auth } from "../middlewares/auth_middleware.js";

const router = Router()

router.post('/login', login);              // pública: é ela que gera o token
router.get('/perfil', auth, (req, res) => { // protegida
    res.json(req.user);
});

export default router