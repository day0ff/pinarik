import {MetaData} from "../meta";

export type RawUserType = {
    id: string;
    roles?: Array<{
        id: string;
        name: string;
        permissions?: Array<{
            id: string;
            name: string;
        }>;
    }>;
};

export type RmqMessage<T = any> = T & {
    meta: MetaData;
}

export type RmqMiddleware = {
    enrichHeaders?: (headers: Record<string, any>) => void;
}

export type RmqPublisherOptions = {
    enrichers?: RmqMiddleware;
}

export type RmqModuleOptions = {
    serviceName: string;
    publisherOptions: RmqPublisherOptions;
}