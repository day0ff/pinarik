import {Global, Module} from "@nestjs/common";
import {MetaContext} from "./meta.context";

@Global()
@Module({
    providers: [MetaContext],
    exports: [MetaContext],
})
export class MetaModule {}