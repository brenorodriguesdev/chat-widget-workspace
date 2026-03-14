// Query params for listing; optional tenantId/secretId filters later.
export interface ListConversationsDto {
  tenantId?: string;
  secretId?: string;
}
