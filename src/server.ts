import express from 'express';
import config from './config/index.ts';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import compresssion from 'compression';
import path from 'path';
import router from './routes/index.ts';
import cors from 'cors';
import corsOptions from './lib/cors.ts';
import authRoutes from './routes/auth.routes.ts';
import usersRoutes from './routes/users.routes.ts';
import linksRoutes from './routes/links.routes.ts';
import redirectRoutes from './routes/redirect.routes.ts';

const server = express();

server.use(cors(corsOptions));

server.use(helmet());

server.use(express.json());
server.use(express.urlencoded({ extended: true }));

server.use(express.static(path.join(process.cwd(), 'public')));

server.use(cookieParser());
server.use(compresssion());

(async function (): Promise<void> {
  try {
    server.use('/', router);

    server.listen(config.PORT, () => {
      console.log(`Server is running at http://localhost:${config.PORT}`);
    });
  } catch (error) {
    console.log('Failed to start server', error);

    if (config.NODE_ENV === 'production') {
      process.exit(1);
    }
  }
})();

server.use('/api/auth', authRoutes);
server.use('/api/users', usersRoutes);
server.use('/api/links', linksRoutes);
server.use('/api/redirect', redirectRoutes);

const serverTermination = async (signal: NodeJS.Signals): Promise<void> => {
  try {
    console.log('Sever shutdow', signal);

    process.exit(0);
  } catch (error) {
    console.error('Error during server shutdown', error);
  }
};

process.on('SIGINT', serverTermination);
process.on('SIGTERM', serverTermination);
