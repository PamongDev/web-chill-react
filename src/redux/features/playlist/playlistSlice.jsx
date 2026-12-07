
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import {
    getWatchlist,
    addToWatchlist,
    removeFromWatchlist
} from "../../../api/userDataService";

// Mengambil seluruh Watchlist
export const fetchWatchlist = createAsyncThunk(
    "playlist/fetchWatchlist",
    async (_, { rejectWithValue }) => {
        try {
            return await getWatchlist();
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Gagal mengambil Watchlist"
            );
        }
    }
);

// Menambahkan konten ke Watchlist
export const addWatchlistItem = createAsyncThunk(
    "playlist/addWatchlistItem",
    async (contentId, { rejectWithValue }) => {
        try {
            await addToWatchlist(contentId);

            // Ambil ulang data agar state sesuai backend
            return await getWatchlist();
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Gagal menambahkan konten"
            );
        }
    }
);

// Menghapus konten dari Watchlist
export const removeWatchlistItem = createAsyncThunk(
    "playlist/removeWatchlistItem",
    async (contentId, { rejectWithValue }) => {
        try {
            await removeFromWatchlist(contentId);

            return contentId;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Gagal menghapus konten"
            );
        }
    }
);

const playlistSlice = createSlice({
    name: "playlist",

    initialState: {
        watchlist: [],
        isLoading: false,
        error: null,
        isLoaded: false
    },

    reducers: {
        clearPlaylist: (state) => {
            state.watchlist = [];
            state.isLoading = false;
            state.error = null;
            state.isLoaded = false;
        }
    },

    extraReducers: (builder) => {
        builder
            // Fetch
            .addCase(fetchWatchlist.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchWatchlist.fulfilled, (state, action) => {
                state.watchlist = action.payload;
                state.isLoading = false;
                state.isLoaded = true;
            })
            .addCase(fetchWatchlist.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
                state.isLoaded = true;
            })

            // Add
            .addCase(addWatchlistItem.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(addWatchlistItem.fulfilled, (state, action) => {
                state.watchlist = action.payload;
                state.isLoading = false;
            })
            .addCase(addWatchlistItem.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            // Remove
            .addCase(removeWatchlistItem.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(removeWatchlistItem.fulfilled, (state, action) => {
                state.watchlist = state.watchlist.filter(
                    (item) => String(item.id) !== String(action.meta.arg)
                );
                state.isLoading = false;
            })
            .addCase(removeWatchlistItem.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            });
    }
});

export const { clearPlaylist } = playlistSlice.actions;

export default playlistSlice.reducer;
