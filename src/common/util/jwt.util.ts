import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || 'thisissupersecretjwtaccesstokenblabla'
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || 'thisissupersecretjwtrefreshtokenllalla'


export function generateAccessToken(payload: object): string{
    return jwt.sign(payload, ACCESS_TOKEN_SECRET, {expiresIn: '2h'});
}

export function generateRefershToken(payload: object): string{
    return jwt.sign(payload, REFRESH_TOKEN_SECRET, {expiresIn: '7d'});
}