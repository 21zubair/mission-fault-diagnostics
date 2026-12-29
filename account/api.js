/* Talks to the sign-in service and the database. The key below is a public one: it only opens the few functions that the database allows for everybody or for the signed-in person. */
export const URL0 = 'https://jabbysknhkfnaxkifbrg.supabase.co', KEY = 'sb_publishable_zQtl8cNo9C1U6BVwyXbexg_25HzI_d8';
const base = new URLSearchParams(location.search).get('mock') && ['localhost', '127.0.0.1'].includes(location.hostname) ? location.origin + '/mock' : URL0, NAME = 'mfd-session';
const boxes = () => [sessionStorage, localStorage];
let S = null; for (const b of boxes()) try { S ||= JSON.parse(b.getItem(NAME)); } catch { /* no storage */ }
let stay = false; try { stay = !!localStorage.getItem(NAME); } catch { /* no storage */ }
const keep = s => { S = s && { a: s.access_token, r: s.refresh_token, x: Date.now() + (s.expires_in || 3600) * 1000, e: s.user?.email || '' }; for (const b of boxes()) try { b.removeItem(NAME); } catch { /* no storage */ } if (S) try { (stay ? localStorage : sessionStorage).setItem(NAME, JSON.stringify(S)); } catch { /* lasts until the page is closed */ } };
const MSG = { invalid_credentials: 'The email or the password is not right.', user_already_exists: 'There is already an account with this email. Please sign in.', email_exists: 'There is already an account with this email. Please sign in.', weak_password: 'This password is too easy to guess. Take a longer one.', over_request_rate_limit: 'Too many tries. Please wait a few minutes.', over_email_send_rate_limit: 'Too many tries. Please wait an hour.', email_address_invalid: 'This email address is not accepted.', email_address_not_authorized: 'Sign-up by email is not open yet.', signup_disabled: 'Sign-up is closed at the moment.', email_not_confirmed: 'This email address is not confirmed yet.', same_password: 'This is the old password.' };
async function call(path, body, { auth, method = 'POST' } = {}) {
  let r; try { r = await fetch(base + path, { method, headers: { apikey: KEY, 'Content-Type': 'application/json', ...(auth ? { Authorization: 'Bearer ' + auth } : {}) }, body: body === undefined ? undefined : JSON.stringify(body), credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' }); } catch { throw new Error('The server cannot be reached. Check your connection and try again.'); }
  const t = await r.text(); let d = null; try { d = t ? JSON.parse(t) : null; } catch { /* not JSON */ }
  if (!r.ok) { const e = new Error(MSG[d?.error_code] || MSG[d?.code] || (r.status === 429 ? MSG.over_request_rate_limit : r.status >= 500 ? 'The server has a problem. Please try again later.' : d?.message || d?.msg || d?.error_description || 'This did not work.')); e.status = r.status; throw e; }
  return d;
}
let busy = null;
const token = async () => { if (!S) throw new Error('Please sign in.'); if (S.x - Date.now() > 60000) return S.a; busy ||= call('/auth/v1/token?grant_type=refresh_token', { refresh_token: S.r }).then(keep).catch(e => { if (e.status && e.status < 500 && e.status !== 429) keep(null); throw e; }).finally(() => { busy = null; }); await busy; return S.a; };
export const signed = () => S && { email: S.e };
export const settings = () => call('/auth/v1/settings', undefined, { method: 'GET' });
export const rpc = async (f, a = {}, open) => { const go = async () => call('/rest/v1/rpc/' + f, a, open ? {} : { auth: await token() }); try { return await go(); } catch (e) { if (!open && e.status === 401) { keep(null); throw new Error('Your session has ended. Please sign in again.'); } throw e; } };
export const signUp = async (email, password, remember) => { stay = remember; const d = await call('/auth/v1/signup', { email, password }); if (!d?.access_token) return false; keep(d); return true; };
export const signIn = async (email, password, remember) => { stay = remember; keep(await call('/auth/v1/token?grant_type=password', { email, password })); };
export const signOut = async () => { const a = S?.a; keep(null); if (a) await call('/auth/v1/logout?scope=local', undefined, { auth: a }).catch(() => { }); };
export const forget = () => keep(null);
export const newPassword = async password => call('/auth/v1/user', { password }, { auth: await token(), method: 'PUT' });
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const goProvider = async p => { const v = b64(crypto.getRandomValues(new Uint8Array(48))), c = b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v))); sessionStorage.setItem('mfd-pkce', v); location.href = `${base}/auth/v1/authorize?provider=${p}&redirect_to=${encodeURIComponent(location.origin + location.pathname)}&code_challenge=${c}&code_challenge_method=s256`; };
export const comeBack = async () => { const q = new URLSearchParams(location.search), code = q.get('code'), bad = q.get('error_description'); if (!code && !bad) return; history.replaceState(null, '', location.pathname + location.hash); if (bad) throw new Error('The sign-in was not completed.'); const v = sessionStorage.getItem('mfd-pkce'); sessionStorage.removeItem('mfd-pkce'); if (!v) throw new Error('Please start the sign-in again on this page.'); stay = false; keep(await call('/auth/v1/token?grant_type=pkce', { auth_code: code, code_verifier: v })); };
