import {Router} from 'express'
import { shortenUrlController,redirectUrlController,urlanalytics} from '../controllers/url.controller.js';
const router=Router();


router.post('/shorten',shortenUrlController);
router.get('/:shortCode', redirectUrlController);
router.get('/:shortCode/analytics',urlanalytics);
export default router;