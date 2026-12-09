import { ApiPaths } from '../common/enums/api';
import type { OrganizationModel } from '../common/models/organization.model';
import type { OrganizationPatchSchema } from '../common/schemas/organizationPatchSchema';
import type { OrganizationPostSchema } from '../common/schemas/organizationPostSchema';
import { requests } from '../utils/requests';

const createOrganization = async (
  schema: OrganizationPostSchema,
): Promise<OrganizationModel> => {
  const response = await requests.post<
    OrganizationModel,
    OrganizationPostSchema
  >(ApiPaths.ORGANIZATION_CREATE, schema);
  return response.data;
};

const getOrganization = async (id: number): Promise<OrganizationModel> => {
  const response = await requests.get<OrganizationModel>(
    `${ApiPaths.ORGANIZATION_GET}/${id}`,
  );
  return response.data;
};

const editOrganization = async (
  id: number,
  schema: OrganizationPatchSchema,
): Promise<OrganizationModel> => {
  const response = await requests.patch<
    OrganizationModel,
    OrganizationPatchSchema
  >(`${ApiPaths.ORGANIZATION_GET}/${id}`, schema);
  return response.data;
};

export const ORGANIZATION_API = {
  createOrganization,
  getOrganization,
  editOrganization,
};
