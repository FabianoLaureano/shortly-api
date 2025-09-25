import type { Request, Response, NextFunction } from 'express';
import { createLink } from '../services/links.service.ts';
import { generateBackHalf } from '../utils/back_half.ts';
import { getMyLinks } from '../services/links.service.ts';

export const createShortLink = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { title, destination, back_half = generateBackHalf() } = req.body;
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const userId = req.user.id;

    const newLink = await createLink({
      title,
      destination,
      back_half: generateBackHalf(),
      short_link: `https://shortly/${back_half}`,
      creator: userId,
    });

    console.log(`Short link created successfully: ${newLink.short_link}`);
    res.status(201).json({
      message: 'Short link created',
      link: newLink,
    });
  } catch (e) {
    console.error('Error creating short link', e);
    next(e);
  }
};

export const fetchUserLinks = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    console.log('Getting user links...');

    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const userId = req.user.id;

    const userLinks = await getMyLinks(userId);

    console.log(`Retrieved ${userLinks.length} links for user ${userId}`);
    res.status(200).json({
      message: 'User links retrieved',
      links: userLinks,
      count: userLinks.length,
    });
  } catch (e) {
    console.error('Error getting user links', e);
    next(e);
  }
};
