import { Router } from 'express';
import { getExamplePage } from '../controllers/exampleController.ts';

const router = Router();

router.route('/').get(getExamplePage);

export const exampleRoutes = router;
