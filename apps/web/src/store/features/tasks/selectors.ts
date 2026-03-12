import {createSelector} from "@reduxjs/toolkit";
import type {RootState} from "store/types.ts";
import type {
    TasksStateType,
} from "./types.ts";

export const tasksSelector = createSelector((state: RootState) => state, (state: RootState): TasksStateType => state.tasks);
