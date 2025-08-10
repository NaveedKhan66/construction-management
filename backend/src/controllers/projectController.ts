
import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/authMiddleware.js';

const prisma = new PrismaClient();

export const createProject = async (req: AuthRequest, res: Response) => {
  const { name, description, imageUrl } = req.body;
  const userId = req.userId as string;

  try {
    const project = await prisma.project.create({
      data: { name, description, imageUrl, userId },
    });
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ message: 'Failed to create project' });
  }
};

export const getProjects = async (req: AuthRequest, res: Response) => {
  const userId = req.userId as string;

  try {
    const projects = await prisma.project.findMany({ where: { userId } });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Failed to get projects' });
  }
};

export const getProject = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const userId = req.userId as string;

  try {
    const project = await prisma.project.findFirst({
      where: { id, userId },
    });
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: 'Failed to get project' });
  }
};

export const updateProject = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { name, description, imageUrl } = req.body;
  const userId = req.userId as string;

  try {
    const project = await prisma.project.updateMany({
      where: { id, userId },
      data: { name, description, imageUrl },
    });

    if (project.count === 0) {
      return res.status(404).json({ message: 'Project not found or user not authorized' });
    }

    res.json({ message: 'Project updated successfully' });
  } catch (error) {
    res.status(400).json({ message: 'Failed to update project' });
  }
};

export const deleteProject = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const userId = req.userId as string;

  try {
    const project = await prisma.project.deleteMany({
      where: { id, userId },
    });

    if (project.count === 0) {
      return res.status(404).json({ message: 'Project not found or user not authorized' });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete project' });
  }
};
