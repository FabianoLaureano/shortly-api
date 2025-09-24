import type { Request, Response, NextFunction } from 'express';
import { signUpSchema, signInSchema } from '../validations/auth.validation.ts';
import { formatValidationError } from '../utils/format.ts';
import { createUser, authenticateUser } from '../services/auth.service.ts';
import { jwttoken } from '../utils/jwt.ts';
import { cookies } from '../utils/cookies.ts';

export const signup = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const validationResult = signUpSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: formatValidationError(validationResult.error),
      });
    }

    const { name, email, password, role, total_visit_count } =
      validationResult.data;

    const user = await createUser({
      name,
      email,
      password,
      role,
      total_visit_count,
    });

    const token = jwttoken.sign({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    cookies.set(res, 'token', token);

    console.log(`User registered successfully: ${email}`);
    res.status(201).json({
      message: 'User registered',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        total_visit_count: user.total_visit_count,
      },
    });
  } catch (e) {
    console.error('Signup error', e);

    if (
      e instanceof Error &&
      e.message === 'User with this email already exists'
    ) {
      return res.status(409).json({ error: 'Email already exist' });
    }

    next(e);
  }
};

export const signIn = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const validationResult = signInSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: formatValidationError(validationResult.error),
      });
    }

    const { email, password } = validationResult.data;

    const user = await authenticateUser({ email, password });

    const token = jwttoken.sign({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    cookies.set(res, 'token', token);

    console.log(`User signed in successfully: ${email}`);
    res.status(200).json({
      message: 'User signed in successfully',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        total_visit_count: user.total_visit_count,
      },
    });
  } catch (e) {
    console.error('Sign in error', e);

    if (
      e instanceof Error &&
      (e.message === 'User not found' || e.message === 'Invalid password')
    ) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    next(e);
  }
};

export const signOut = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    cookies.clear(res, 'token');

    console.log('User signed out successfully');
    res.status(200).json({
      message: 'User signed out successfully',
    });
  } catch (e) {
    console.error('Sign out error', e);
    next(e);
  }
};
