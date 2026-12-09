import type { UserModel } from "./user.model";

export interface OrganizationModel {
  id: number;
  name: string;
  nip: string;
  admin: UserModel;
  organizationUsers: UserModel[];
  createdAt: string;
  updatedAt: string;
}
