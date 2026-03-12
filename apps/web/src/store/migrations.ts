import type {PersistedState} from 'redux-persist';

export const migrations = {
    1: (state: PersistedState) => {
        return state
    },
}