import {Router} from 'express';
import { UserController } from '../controllers/user.controllers';
import Container from 'typedi';

//gets the controller instance from TypeDI(using Container) and hooks the route to it

const router = Router();
const userController = Container.get(UserController);

router.post('/signup',(req,res,next)=>userController.signup(req,res,next));
router.post('/login',(req,res,next)=>userController.login(req,res,next));

export default router;