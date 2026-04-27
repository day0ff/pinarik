import { Injectable } from '@nestjs/common';
import { AsyncLocalStorage } from 'async_hooks';
import {MetaData} from "./types";

@Injectable()
export class MetaContext {
    private readonly storage = new AsyncLocalStorage<MetaData>();

    run(meta: MetaData, callback: () => any) {
        return this.storage.run(meta, callback);
    }

    get(): MetaData | undefined {
        return this.storage.getStore();
    }
}