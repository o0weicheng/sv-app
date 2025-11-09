import type { Actions } from './$types';
import { fail, redirect } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import * as table from '$lib/server/db/schema';
import * as auth from '$lib/server/auth';
import { eq } from 'drizzle-orm';
import { verify } from '@node-rs/argon2';

export const actions = {
  login: async (event) => {
    const formData = await event.request.formData();
    const username = formData.get('username');
    const password = formData.get('password');

    console.log(event.request);
    if (!validate('username', username)) {
      return fail(400, {
        username,
        message: '用户名错误（用户名只能是字母/数字，且长度不能小于 5）',
        incorrect: true
      });
    }
    if (!validate('password', password)) {
      return fail(400, {
        password,
        message: '密码错误（密码由字母/数字组成的长度大于 6 小于 255 个字符）',
        incorrect: true
      });
    }

    const results = await db.select().from(table.user).where(eq(table.user.username, username));

    const existingUser = results.at(0);
    if (!existingUser) {
      return fail(400, {
        message: '用户名或密码错误',
        incorrect: true
      });
    }

    const validPassword = await verify(existingUser.passwordHash, password, {
      memoryCost: 19456,
      timeCost: 2,
      outputLen: 32,
      parallelism: 1
    });
    if (!validPassword) {
      return fail(400, {
        message: '用户名或密码错误',
        incorrect: true
      });
    }

    const sessionToken = auth.generateSessionToken();
    const session = await auth.createSession(sessionToken, existingUser.id);
    auth.setSessionTokenCookie(event, sessionToken, session.expiresAt);

    return redirect(302, '/dashboard');
  },
  register: async (event) => {
    const formData = await event.request.formData();
    const username = formData.get('username');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');

    if (!validate('username', username)) {
      return fail(400, { message: '错误的用户名', incorrect: true });
    }
    if (!validate('password', password)) {
      return fail(400, { message: '密码格式错误', incorrect: true });
    }
    if (password !== confirmPassword) {
      return fail(400, { message: '两次密码不一致!', incorrect: true });
    }
  },
  logout: async (event) => {
    if (!event.locals.session) {
      return fail(401);
    }
    await auth.invalidateSession(event.locals.session.id);
    auth.deleteSessionTokenCookie(event);

    return redirect(302, '/login');
  }
} satisfies Actions;

function validate(type: 'username' | 'password', value: unknown): value is string {
  let pass: boolean;
  if (type === 'username') {
    pass = typeof value === 'string' && value.length >= 5 && /^[a-zA-Z0-9]+$/.test(value);
    console.log(pass);
    console.log(/^[a-zA-Z0-9]+$/.test(value as string));
  } else {
    pass = typeof value === 'string' && value.length >= 6 && value.length <= 255;
  }
  return pass;
}
