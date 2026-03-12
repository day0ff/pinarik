import {createTransform} from "redux-persist";
import {initialState} from "./constants.ts";
import type {TasksStateType} from "./types.ts";

// Partial persist for "tasks" slice

export const tasksTransform = createTransform(
    // save only these parts
    ({...inboundState}: TasksStateType) => ({
        ...initialState,
        ...inboundState,
    }),
    // restore with defaults for missing parts
    (outboundState: any) => ({
        ...outboundState,
    }),
    {whitelist: ['tasks']}
);