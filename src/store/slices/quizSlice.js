import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { adminAPI, publicAPI } from '../../services/api';

export const fetchAdminQuizzes = createAsyncThunk(
  'quiz/fetchAdminQuizzes',
  async (_, { rejectWithValue }) => {
    try {
      const response = await adminAPI.getQuizzes();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchPublicQuizzes = createAsyncThunk(
  'quiz/fetchPublicQuizzes',
  async (_, { rejectWithValue }) => {
    try {
      const response = await publicAPI.getAllQuizzes();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchQuizById = createAsyncThunk(
  'quiz/fetchQuizById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await publicAPI.getQuizById(id);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const createQuiz = createAsyncThunk(
  'quiz/createQuiz',
  async (data, { rejectWithValue }) => {
    try {
      const response = await adminAPI.createQuiz(data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateQuiz = createAsyncThunk(
  'quiz/updateQuiz',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await adminAPI.updateQuiz(id, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteQuiz = createAsyncThunk(
  'quiz/deleteQuiz',
  async (id, { rejectWithValue }) => {
    try {
      await adminAPI.deleteQuiz(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const submitQuiz = createAsyncThunk(
  'quiz/submitQuiz',
  async ({ id, answers }, { rejectWithValue }) => {
    try {
      const response = await publicAPI.submitQuiz(id, { answers });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  adminQuizzes: [],
  publicQuizzes: [],
  currentQuiz: null,
  currentResult: null,
  isLoading: false,
  error: null,
};

const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    clearCurrentQuiz: (state) => {
      state.currentQuiz = null;
    },
    clearCurrentResult: (state) => {
      state.currentResult = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminQuizzes.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAdminQuizzes.fulfilled, (state, action) => {
        state.isLoading = false;
        state.adminQuizzes = action.payload.quizzes;
      })
      .addCase(fetchAdminQuizzes.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchPublicQuizzes.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPublicQuizzes.fulfilled, (state, action) => {
        state.isLoading = false;
        state.publicQuizzes = action.payload.quizzes;
      })
      .addCase(fetchPublicQuizzes.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchQuizById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchQuizById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentQuiz = action.payload.quiz;
      })
      .addCase(fetchQuizById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(createQuiz.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createQuiz.fulfilled, (state, action) => {
        state.isLoading = false;
        state.adminQuizzes.unshift(action.payload.quiz);
      })
      .addCase(createQuiz.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(updateQuiz.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateQuiz.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.adminQuizzes.findIndex(q => q._id === action.payload.quiz._id);
        if (index !== -1) {
          state.adminQuizzes[index] = action.payload.quiz;
        }
      })
      .addCase(updateQuiz.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(deleteQuiz.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteQuiz.fulfilled, (state, action) => {
        state.isLoading = false;
        state.adminQuizzes = state.adminQuizzes.filter(q => q._id !== action.payload);
      })
      .addCase(deleteQuiz.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(submitQuiz.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(submitQuiz.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentResult = action.payload;
      })
      .addCase(submitQuiz.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCurrentQuiz, clearCurrentResult, clearError } = quizSlice.actions;
export default quizSlice.reducer;

