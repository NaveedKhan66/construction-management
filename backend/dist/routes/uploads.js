import { Router } from 'express';
import upload from '../config/multer.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
const router = Router();
router.use(authMiddleware);
router.post('/', upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).send('No file uploaded.');
    }
    res.status(201).send({ filePath: `/uploads/${req.file.filename}` });
});
export default router;
//# sourceMappingURL=uploads.js.map