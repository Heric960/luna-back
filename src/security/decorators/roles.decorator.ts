import { SetMetadata } from "@nestjs/common";
import { ProfileRoles } from "src/users/enums/profileRoles.enum";

export const ROLES_KEY = 'roles';
export const Roles = (...roles: ProfileRoles[]) => SetMetadata(ROLES_KEY, roles);