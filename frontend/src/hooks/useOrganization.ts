import { useMutation, useQuery } from '@tanstack/react-query';
import type { OrganizationModel } from '../common/models/organization.model';
import { ORGANIZATION_API } from '../api/organization';
import { MutationKey, QueryKey } from '../common/enums/queryKey';
import type { OrganizationPostSchema } from '../common/schemas/organizationPostSchema';
import type { OrganizationPatchSchema } from '../common/schemas/organizationPatchSchema';
import { useAuth } from './useAuth';

export const useOrganization = (id: number) => {
  return useQuery<OrganizationModel, Error>({
    queryKey: [...QueryKey.ORGANIZATION, id],
    queryFn: () => ORGANIZATION_API.getOrganization(id),
  });
};

export const useCreateOrganizationMutation = () => {
  const { refreshSession } = useAuth();
  return useMutation<OrganizationModel, Error, OrganizationPostSchema>({
    mutationKey: MutationKey.ORGANIZATION_CREATE,
    mutationFn: (schema: OrganizationPostSchema) =>
      ORGANIZATION_API.createOrganization(schema),
    onSuccess: async () => {
      await refreshSession();
    },
  });
};

export const useEditOrganizationMutation = (id: number) => {
  return useMutation<
    OrganizationModel,
    Error,
    Partial<OrganizationPatchSchema>
  >({
    mutationKey: [...MutationKey.ORGANIZATION_EDIT, id],
    mutationFn: (schema: OrganizationPatchSchema) =>
      ORGANIZATION_API.editOrganization(id, schema),
  });
};
