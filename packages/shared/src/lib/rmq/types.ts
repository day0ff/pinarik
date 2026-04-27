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

export type RmqModuleOptions = {
    serviceName: string;
}