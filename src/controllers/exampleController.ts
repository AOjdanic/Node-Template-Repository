import type { Request, Response } from 'express';

export function getExamplePage(_req: Request, res: Response) {
  return res.status(200).json({ message: 'Hello there' });
}
