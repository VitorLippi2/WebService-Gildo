import jwt from "jsonwebtoken";

export function auth(req, res, next) {
    const [, token] = (req.headers.authorization ?? "").split(" ");
    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch {
        return res.status(401).json({ message: "Token inválido" });
    }
}
