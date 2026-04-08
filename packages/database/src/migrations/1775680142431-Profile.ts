import { MigrationInterface, QueryRunner } from "typeorm";

export class Profile1775680142431 implements MigrationInterface {
    name = 'Profile1775680142431'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`COMMENT ON TABLE "users" IS NULL`);
        await queryRunner.query(`CREATE TABLE "profile" ("id" SMALLSERIAL NOT NULL, "first_name" text, "last_name" text, "user_id" uuid NOT NULL, "avatar_id" smallint NOT NULL, CONSTRAINT "UQ_d752442f45f258a8bdefeebb2f2" UNIQUE ("user_id"), CONSTRAINT "REL_d752442f45f258a8bdefeebb2f" UNIQUE ("user_id"), CONSTRAINT "REL_1fcdd189c2fbbe91cb7dcb10e1" UNIQUE ("avatar_id"), CONSTRAINT "PK_3dd8bfc97e4a77c70971591bdcb" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "avatar" ("id" SMALLSERIAL NOT NULL, "name" text NOT NULL, CONSTRAINT "UQ_02e0adb3d4cc934380f04eb4dec" UNIQUE ("name"), CONSTRAINT "PK_50e36da9d45349941038eaf149d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`COMMENT ON COLUMN "users"."deleted_at" IS NULL`);
        await queryRunner.query(`ALTER TABLE "profile" ADD CONSTRAINT "FK_d752442f45f258a8bdefeebb2f2" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "profile" ADD CONSTRAINT "FK_1fcdd189c2fbbe91cb7dcb10e1c" FOREIGN KEY ("avatar_id") REFERENCES "avatar"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`INSERT INTO "avatar" ("name") VALUES ('bronze'), ('silver'), ('gold'), ('diamond')`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "profile" DROP CONSTRAINT "FK_1fcdd189c2fbbe91cb7dcb10e1c"`);
        await queryRunner.query(`ALTER TABLE "profile" DROP CONSTRAINT "FK_d752442f45f258a8bdefeebb2f2"`);
        await queryRunner.query(`COMMENT ON COLUMN "users"."deleted_at" IS 'If set, account is anonymized and inaccessible'`);
        await queryRunner.query(`DROP TABLE "avatar"`);
        await queryRunner.query(`DROP TABLE "profile"`);
        await queryRunner.query(`COMMENT ON TABLE "users" IS 'Stores user identity, credentials, and profile data'`);
    }

}
