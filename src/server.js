require('dotenv').config();
const Hapi = require('@hapi/hapi');
/* plugin */
const albums = require('./api/albums');
const songs = require('./api/songs');
/* services */
const AlbumsService = require('./services/AlbumsService');
const SongsService = require('./services/SongsService');
/* Error */
const ClientError = require('./exceptions/ClientError');
/* validator */
const { AlbumValidator, SongValidator } = require('./validator');

const init = async () => {
  const albumsService = new AlbumsService();
  const songsService = new SongsService();

  const server = Hapi.server({
    port: process.env.PORT,
    host: process.env.HOST,
    routes: {
      cors: {
        origin: ['*'],
      },
    },
  });

  await server.register({
    plugin: albums,
    options: {
      service: albumsService,
      validator: AlbumValidator,
    },
  });

  await server.register({
    plugin: songs,
    options: {
      service: songsService,
      validator: SongValidator,
    },
  });

  server.ext('onPreResponse', (request, h) => {
    const { response } = request;

    if (response instanceof ClientError) {
      const newResponse = h.response({
        status: 'fail',
        message: response.message,
      });
      newResponse.code(response.statusCode);
      return newResponse;
    }
    return h.continue;
  });

  await server.start();
  console.log(`Server runing on ${server.info.uri}`);
};

init();
