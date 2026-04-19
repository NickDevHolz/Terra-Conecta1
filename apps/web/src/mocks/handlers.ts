import { rest } from 'msw';

export const handlers = [
  rest.post('/api/auth/login', async (req, res, ctx) => {
    const { email, password } = await req.json();

    if (email === 'admin@terra.com' && password === '123456') {
      return res(
        ctx.status(200),
        ctx.delay(500),
        ctx.json({
          status: 'success',
          data: {
            accessToken: 'fake-jwt-token',
            user: {
              id: '1',
              name: 'Administrador Terra',
              email: 'admin@terra.com'
            }
          }
        })
      );
    }

    return res(
      ctx.status(401),
      ctx.json({
        status: 'error',
        message: 'E-mail ou senha inválidos'
      })
    );
  })
];
