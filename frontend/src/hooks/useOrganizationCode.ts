import { useMutation, useQuery } from '@tanstack/react-query';
import type { OrganizationCodeModel } from '../common/models/organizationCode.model';
import { MutationKey, QueryKey } from '../common/enums/queryKey';
import { ORGANIZATION_CODE_API } from '../api/organization-code';
import type { OrganizationCodePostSchema } from '../common/schemas/organizationCodePostSchema';
import { useAuth } from './useAuth';

export const useOrganizationCode = (id: number) => {
  return useQuery<OrganizationCodeModel, Error>({
    queryKey: [...QueryKey.ORGANIZATION_CODE],
    queryFn: () => ORGANIZATION_CODE_API.getOrganizationCode(id),
  });
};

export const useApplyCodeMutation = () => {
  const { refreshSession } = useAuth();
  return useMutation<void, Error, OrganizationCodePostSchema>({
    mutationKey: MutationKey.ORGANIZATION_CODE,
    mutationFn: (schema: OrganizationCodePostSchema) =>
      ORGANIZATION_CODE_API.applyOrganizationCode(schema),
    onSuccess: async () => {
      await refreshSession();
    },
  });
};
