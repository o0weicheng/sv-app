import type { LayoutServerLoad } from './$types';
import { getRequestEvent } from '$app/server';
import { redirect } from '@sveltejs/kit';

export const load: LayoutServerLoad = async ({url}) => {
  if(url.pathname === '/login') {
    return {}
  }
  const user = requireLogin()
  return {
    user
  }
}

function requireLogin() {
  const { locals } = getRequestEvent();

  if (!locals.user) {
    return redirect(302, '/login');
  }

  return locals.user;
}