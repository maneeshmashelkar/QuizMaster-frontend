import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { adminAPI, userAPI } from '../../services/api';

export const registerAdmin = createAsyncThunk(
  'auth/registerAdmin',
  async (data, { rejectWithValue }) => {
    try {
      const response = await adminAPI.register(data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const loginAdmin = createAsyncThunk(
  'auth/loginAdmin',
  async (data, { rejectWithValue }) => {
    try {
      const response = await adminAPI.login(data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (data, { rejectWithValue }) => {
    try {
      const response = await userAPI.register(data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (data, { rejectWithValue }) => {
    try {
      const response = await userAPI.login(data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  adminToken: localStorage.getItem('adminToken') || null,
  userToken: localStorage.getItem('userToken') || null,
  adminData: JSON.parse(localStorage.getItem('adminData') || 'null'),
  userData: JSON.parse(localStorage.getItem('userData') || 'null'),
  userRole: localStorage.getItem('userRole') || null,
  isLoading: false,
  error: null,
};

const clearAllAuth = () => {
  localStorage.removeItem('adminToken');
  localStorage.removeItem('adminData');
  localStorage.removeItem('userToken');
  localStorage.removeItem('userData');
  localStorage.removeItem('userRole');
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logoutAdmin: (state) => {
      clearAllAuth();
      state.adminToken = null;
      state.adminData = null;
      state.userToken = null;
      state.userData = null;
      state.userRole = null;
    },
    logoutUser: (state) => {
      clearAllAuth();
      state.userToken = null;
      state.userData = null;
      state.adminToken = null;
      state.adminData = null;
      state.userRole = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerAdmin.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerAdmin.fulfilled, (state, action) => {
        clearAllAuth();
        state.isLoading = false;
        state.adminToken = action.payload.token;
        state.adminData = action.payload.admin;
        state.userToken = null;
        state.userData = null;
        state.userRole = 'admin';
        localStorage.setItem('adminToken', action.payload.token);
        localStorage.setItem('adminData', JSON.stringify(action.payload.admin));
        localStorage.setItem('userRole', 'admin');
      })
      .addCase(registerAdmin.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(loginAdmin.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        clearAllAuth();
        state.isLoading = false;
        state.adminToken = action.payload.token;
        state.adminData = action.payload.admin;
        state.userToken = null;
        state.userData = null;
        state.userRole = 'admin';
        localStorage.setItem('adminToken', action.payload.token);
        localStorage.setItem('adminData', JSON.stringify(action.payload.admin));
        localStorage.setItem('userRole', 'admin');
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        clearAllAuth();
        state.isLoading = false;
        state.userToken = action.payload.token;
        state.userData = action.payload.user;
        state.adminToken = null;
        state.adminData = null;
        state.userRole = 'user';
        localStorage.setItem('userToken', action.payload.token);
        localStorage.setItem('userData', JSON.stringify(action.payload.user));
        localStorage.setItem('userRole', 'user');
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        clearAllAuth();
        state.isLoading = false;
        state.userToken = action.payload.token;
        state.userData = action.payload.user;
        state.adminToken = null;
        state.adminData = null;
        state.userRole = 'user';
        localStorage.setItem('userToken', action.payload.token);
        localStorage.setItem('userData', JSON.stringify(action.payload.user));
        localStorage.setItem('userRole', 'user');
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { logoutAdmin, logoutUser, clearError } = authSlice.actions;
export default authSlice.reducer;

