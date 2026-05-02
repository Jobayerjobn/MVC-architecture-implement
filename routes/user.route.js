import express from 'express';
import {createUser, getUsers} from '../modules/users/user.controllers.js';

const router = express.Router(); // create router object ..because this object can clean application

router.post('/', createUser); //api/user/ 
router.get('/', getUsers);

export default router;



