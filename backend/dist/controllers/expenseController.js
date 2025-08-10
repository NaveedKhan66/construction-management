import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export const createExpense = async (req, res) => {
    const { description, amount, type, projectId } = req.body;
    const userId = req.userId;
    try {
        // Check if the project belongs to the user
        const project = await prisma.project.findFirst({
            where: { id: projectId, userId },
        });
        if (!project) {
            return res.status(404).json({ message: 'Project not found or user not authorized' });
        }
        const expense = await prisma.expenseEntry.create({
            data: {
                description,
                amount: parseFloat(amount),
                type: type,
                projectId,
                imageUrls: [],
            },
        });
        res.status(201).json(expense);
    }
    catch (error) {
        res.status(400).json({ message: 'Failed to create expense' });
    }
};
export const getExpenses = async (req, res) => {
    const { projectId } = req.params;
    const userId = req.userId;
    try {
        const project = await prisma.project.findFirst({
            where: { id: projectId, userId },
        });
        if (!project) {
            return res.status(404).json({ message: 'Project not found or user not authorized' });
        }
        const expenses = await prisma.expenseEntry.findMany({ where: { projectId } });
        res.json(expenses);
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to get expenses' });
    }
};
export const updateExpense = async (req, res) => {
    const { id } = req.params;
    const { description, amount, type } = req.body;
    const userId = req.userId;
    try {
        const expenseToUpdate = await prisma.expenseEntry.findUnique({ where: { id } });
        if (!expenseToUpdate) {
            return res.status(404).json({ message: 'Expense not found' });
        }
        const project = await prisma.project.findFirst({
            where: { id: expenseToUpdate.projectId, userId },
        });
        if (!project) {
            return res.status(404).json({ message: 'Project not found or user not authorized' });
        }
        const expense = await prisma.expenseEntry.update({
            where: { id },
            data: { description, amount: parseFloat(amount), type: type },
        });
        res.json(expense);
    }
    catch (error) {
        res.status(400).json({ message: 'Failed to update expense' });
    }
};
export const deleteExpense = async (req, res) => {
    const { id } = req.params;
    const userId = req.userId;
    try {
        const expenseToDelete = await prisma.expenseEntry.findUnique({ where: { id } });
        if (!expenseToDelete) {
            return res.status(404).json({ message: 'Expense not found' });
        }
        const project = await prisma.project.findFirst({
            where: { id: expenseToDelete.projectId, userId },
        });
        if (!project) {
            return res.status(404).json({ message: 'Project not found or user not authorized' });
        }
        await prisma.expenseEntry.delete({ where: { id } });
        res.status(204).send();
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to delete expense' });
    }
};
//# sourceMappingURL=expenseController.js.map