import './dotenv';
import { Server, ServerOptions } from '@hapi/hapi';
import { getSample, createSample } from './routes/sample';

const options: ServerOptions = {
    port: process.env.PORT,
    routes: {
        cors: true
    }
}

const start = async () => {
    const server = new Server(options);

    server.route(getSample);
    server.route(createSample);

    server.start();
    console.log(`server started on port ${ process.env.PORT }`);
    console.log(server.info);
}

start();

process.on('uncaughtException', (err: any) => {
    console.log("some error has occured while running the application");
    console.error(err);
});