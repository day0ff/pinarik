import {createSlice} from "@reduxjs/toolkit";
import {REHYDRATE} from "redux-persist";
import {initialState} from "./constants.ts";

export const tasksSlice = createSlice({
    name: "tasks",
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder.addCase(REHYDRATE, (state, action: any) => {
            if (!action.payload?.tasks) return;
            state.items = action.payload.tasks;
        })
    },
});

export const {} = tasksSlice.actions;

export default tasksSlice.reducer;