import { exchangeCodeForAccessToken, fetchUser } from "../services/github.service.js";
import jwt from "jsonwebtoken";

export async function login(req, res){
    try{
        const token = await exchangeCodeForAccessToken(req.body.code)

        const user = await fetchUser(token);

        const payload = { name: user.name ?? user.login };
        const jwtToken = jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: "1h",
        });

        return res.json({ token: jwtToken });
    }catch(error){
        console.log(error.response?.data ?? error);
        return res.status(500).json({
            message: "Erro interno do servidor."
        })
    }
}