import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1766279821588 implements MigrationInterface {
    name = 'Init1766279821588'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."user_profile_internalrole_enum" AS ENUM('0', '1', '2')`);
        await queryRunner.query(`CREATE TYPE "public"."user_profile_usertype_enum" AS ENUM('INDIVIDUAL', 'PROFESSIONAL', 'ENTERPRISE', 'GUEST')`);
        await queryRunner.query(`CREATE TABLE "user_profile" ("id" SERIAL NOT NULL, "userName" character varying NOT NULL, "fullName" character varying NOT NULL, "cpf_cnpj" character varying(14) NOT NULL, "internalRole" "public"."user_profile_internalrole_enum" NOT NULL DEFAULT '2', "userType" "public"."user_profile_usertype_enum" NOT NULL DEFAULT 'INDIVIDUAL', CONSTRAINT "UQ_ca7d5c171fd9f463e4854792c77" UNIQUE ("userName"), CONSTRAINT "UQ_ecd995638857aaabfd1f5c7ecaf" UNIQUE ("cpf_cnpj"), CONSTRAINT "PK_f44d0cd18cfd80b0fed7806c3b7" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."user_contact_type_enum" AS ENUM('PRIMARY_EMAIL', 'SECONDARY_EMAIL', 'MOBILE_PHONE', 'LANDLINE', 'OTHER')`);
        await queryRunner.query(`CREATE TABLE "user_contact" ("id" SERIAL NOT NULL, "value" character varying NOT NULL, "type" "public"."user_contact_type_enum" NOT NULL, "isPrimary" boolean NOT NULL DEFAULT false, "isVerified" boolean NOT NULL DEFAULT true, "label" character varying, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "userId" integer, CONSTRAINT "UQ_66f329461e5619ac0e2d04d0073" UNIQUE ("userId", "type"), CONSTRAINT "PK_894dc440ade508fba6831724ec6" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "user_sys" ("id" SERIAL NOT NULL, "email" character varying NOT NULL, "passwordHash" character varying NOT NULL, "isActive" boolean NOT NULL DEFAULT true, "createAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "profileId" integer, CONSTRAINT "UQ_bae348cb8e0ab2e812e93bf6d65" UNIQUE ("email"), CONSTRAINT "REL_74d0c8f88a63123cd80b8f4cdf" UNIQUE ("profileId"), CONSTRAINT "PK_00ca6647adb1275f039b89e0483" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "user_contact" ADD CONSTRAINT "FK_a5816d3d0385f99ead46fb40173" FOREIGN KEY ("userId") REFERENCES "user_sys"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_sys" ADD CONSTRAINT "FK_74d0c8f88a63123cd80b8f4cdfe" FOREIGN KEY ("profileId") REFERENCES "user_profile"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_sys" DROP CONSTRAINT "FK_74d0c8f88a63123cd80b8f4cdfe"`);
        await queryRunner.query(`ALTER TABLE "user_contact" DROP CONSTRAINT "FK_a5816d3d0385f99ead46fb40173"`);
        await queryRunner.query(`DROP TABLE "user_sys"`);
        await queryRunner.query(`DROP TABLE "user_contact"`);
        await queryRunner.query(`DROP TYPE "public"."user_contact_type_enum"`);
        await queryRunner.query(`DROP TABLE "user_profile"`);
        await queryRunner.query(`DROP TYPE "public"."user_profile_usertype_enum"`);
        await queryRunner.query(`DROP TYPE "public"."user_profile_internalrole_enum"`);
    }

}
