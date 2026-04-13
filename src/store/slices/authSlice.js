// ============================================================
// EMS Pro — authSlice
//
// Backend response shape from this Spring Boot API:
// {
//   "success": true,
//   "message": "Login successful",
//   "data": {
//     "token": "eyJhbGci...",
//     "user": { "id": 1, "name": "Aarav", "email": "...", "role": "ADMIN" }
//   },
//   "timestamp": "..."
// }
//
// So we read:  response.data.token  and  response.data.user
// ============================================================

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { loginApi, registerApi } from '../../services/authService';
import { toast } from './notificationsSlice';

// ── Token extraction — reads from ApiResponse wrapper ────────
const extractToken = (apiData) => {
  if (!apiData) return null;

  // Spring Boot wraps response: { success, message, data: { token, user } }
  const token =
    apiData.data?.token        ||   // ← primary: nested data.token
    apiData.data?.accessToken  ||
    apiData.token              ||   // fallback: flat token
    apiData.accessToken        ||
    apiData.access_token       ||
    apiData.jwt                ||
    null;

  if (!token || token === 'undefined' || token === 'null') return null;
  return token;
};

// ── User extraction — reads from ApiResponse wrapper ─────────
const extractUser = (apiData, fallbackEmail = '') => {
  // Nested: { data: { user: { id, name, email, role } } }
  if (apiData?.data?.user) return apiData.data.user;

  // Flat user object directly in response
  if (apiData?.data) {
    const d = apiData.data;
    return {
      id:    d.id    || null,
      name:  d.name  || d.username || fallbackEmail,
      email: d.email || fallbackEmail,
      role:  d.role  || 'USER',
    };
  }

  // Absolute fallback
  return { name: fallbackEmail, email: fallbackEmail, role: 'USER' };
};

// ── loginUser thunk ───────────────────────────────────────────
export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials, { dispatch, rejectWithValue }) => {
    try {
      // authService returns response.data (the ApiResponse body)
      const apiData = await loginApi(credentials);

      console.log('[EMS] Raw login response:', apiData); // remove in production

      const token = extractToken(apiData);
      const user  = extractUser(apiData, credentials.email);

      if (!token) {
        return rejectWithValue(
          'Login succeeded but no token was returned. ' +
          'Check browser console → Network → /auth/login Response.'
        );
      }

      localStorage.setItem('ems_token', token);
      localStorage.setItem('ems_user', JSON.stringify(user));

      dispatch(toast(`Welcome back, ${user.name || user.email}!`, 'success'));
      return { token, user };

    } catch (err) {
      const body = err.response?.data;
      const msg  =
        body?.message ||
        body?.error   ||
        (typeof body === 'string' ? body : null) ||
        'Invalid credentials. Please try again.';
      return rejectWithValue(msg);
    }
  }
);

// ── registerUser thunk ────────────────────────────────────────
export const registerUser = createAsyncThunk(
  'auth/register',
  async (payload, { dispatch, rejectWithValue }) => {
    try {
      const apiData = await registerApi(payload);
      const token   = extractToken(apiData);
      const user    = extractUser(apiData, payload.email);

      if (token) {
        localStorage.setItem('ems_token', token);
        localStorage.setItem('ems_user', JSON.stringify(user));
      }

      dispatch(toast('Account created successfully!', 'success'));
      return { token: token || null, user };

    } catch (err) {
      const body = err.response?.data;
      const msg  = body?.message || body?.error || 'Registration failed.';
      return rejectWithValue(typeof msg === 'string' ? msg : JSON.stringify(msg));
    }
  }
);

// ── Rehydrate from localStorage ───────────────────────────────
const _rawToken = localStorage.getItem('ems_token');
const _rawUser  = localStorage.getItem('ems_user');

const storedToken =
  _rawToken && _rawToken !== 'undefined' && _rawToken !== 'null'
    ? _rawToken : null;

const storedUser = (() => {
  try { return _rawUser && _rawUser !== 'undefined' ? JSON.parse(_rawUser) : null; }
  catch { return null; }
})();

// ── Slice ─────────────────────────────────────────────────────
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token:  storedToken,
    user:   storedUser,
    status: 'idle',    // idle | loading | succeeded | failed
    error:  null,
  },
  reducers: {
    logout: (state) => {
      state.token  = null;
      state.user   = null;
      state.status = 'idle';
      state.error  = null;
      localStorage.removeItem('ems_token');
      localStorage.removeItem('ems_user');
    },
    clearAuthError: (state) => {
      state.error  = null;
      state.status = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending,   (s) => { s.status = 'loading'; s.error = null; })
      .addCase(loginUser.fulfilled, (s, { payload }) => {
        s.status = 'succeeded';
        s.token  = payload.token;
        s.user   = payload.user;
      })
      .addCase(loginUser.rejected,  (s, { payload }) => {
        s.status = 'failed';
        s.error  = payload;
      })
      .addCase(registerUser.pending,   (s) => { s.status = 'loading'; s.error = null; })
      .addCase(registerUser.fulfilled, (s, { payload }) => {
        s.status = 'succeeded';
        s.token  = payload.token;
        s.user   = payload.user;
      })
      .addCase(registerUser.rejected,  (s, { payload }) => {
        s.status = 'failed';
        s.error  = payload;
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;

export const selectToken      = (s) => s.auth.token;
export const selectUser       = (s) => s.auth.user;
export const selectIsLoggedIn = (s) => Boolean(s.auth.token);
export const selectAuthStatus = (s) => s.auth.status;
export const selectAuthError  = (s) => s.auth.error;
export const selectIsAdmin    = (s) => {
  const role = s.auth.user?.role;
  return role === 'ADMIN' || role === 'admin' || role === 'ROLE_ADMIN';
};

export default authSlice.reducer;
