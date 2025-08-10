import { Router } from 'express';
import { createExpense, getExpenses, updateExpense, deleteExpense } from '../controllers/expenseController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
const router = Router();
router.use(authMiddleware);
router.post('/', createExpense);
router.get('/:projectId', getExpenses);
router.put('/:id', updateExpense);
router.delete('/:id', deleteExpense);
export default router;
//# sourceMappingURL=expenses.js.map