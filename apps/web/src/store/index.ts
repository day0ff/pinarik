import {configureStore, combineReducers} from "@reduxjs/toolkit";
import {createMigrate, persistReducer, persistStore} from "redux-persist";
import storage from "redux-persist/lib/storage";
import {IS_DEV, NOT_PERSIST} from "app/constants.ts";
import tasks from "store/features/tasks";
import {tasksTransform} from "./features/tasks/transform.ts";
import {migrations} from "./migrations.ts";

// ---- PERSIST CONFIG ----
const persistConfig = {
    key: 'root',
    storage,
    version: 1,
    migrate: createMigrate(migrations, {
        debug: IS_DEV,
    }),
    transforms: [tasksTransform],
    whitelist: ['tasks'],
};

export const rootReducer = combineReducers({
    tasks,
});

// @ts-ignore
const persistedReducer = persistReducer(persistConfig, rootReducer);

// ---- STORE ----
export const store = configureStore({
    // @ts-ignore
    reducer: NOT_PERSIST ? rootReducer : persistedReducer,
    devTools: IS_DEV && {
        serialize: {
            options: {
                undefined: true,
                function: (fn: any) => fn.toString()
            }
        },
    },
});

export const persistor = NOT_PERSIST ? null : persistStore(store);