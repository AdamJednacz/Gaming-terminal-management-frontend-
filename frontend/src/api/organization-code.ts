import { ApiPaths } from '../common/enums/api';
import type { OrganizationCodeModel } from '../common/models/organizationCode.model';
import type { OrganizationCodePostSchema } from '../common/schemas/organizationCodePostSchema';
import { requests } from '../utils/requests';

const applyOrganizationCode = async (
  schema: OrganizationCodePostSchema,
): Promise<void> => {
  await requests.post<void, OrganizationCodePostSchema>(
    ApiPaths.ORGANIZATION_CODE_APPLY,
    schema,
  );
};

const getOrganizationCode = async (
  id: number,
): Promise<OrganizationCodeModel> => {
  const response = await requests.get<OrganizationCodeModel>(
    `${ApiPaths.ORGANIZATION_CODE_GET}/${id}`,
  );
  return response.data;
};

export const ORGANIZATION_CODE_API = {
  applyOrganizationCode,
  getOrganizationCode,
};
