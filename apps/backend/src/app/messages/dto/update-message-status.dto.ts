import { IsIn, IsString } from 'class-validator';

const STATUSES = ['pending', 'sending', 'sent', 'delivered', 'read', 'error'] as const;

export class UpdateMessageStatusDto {
  @IsString()
  @IsIn(STATUSES)
  status: (typeof STATUSES)[number];
}
