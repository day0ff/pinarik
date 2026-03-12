import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {Provider} from "react-redux";
import {PersistGate} from "redux-persist/integration/react";
import {store, persistor} from "store";
import Index from 'app';
import {NOT_PERSIST} from "app/constants.ts";

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <Provider store={store}>
            {NOT_PERSIST || !persistor ? (
                <Index/>
            ) : (
                <PersistGate loading={null} persistor={persistor}>
                    <Index/>
                </PersistGate>
            )}
        </Provider>
    </StrictMode>,
)
