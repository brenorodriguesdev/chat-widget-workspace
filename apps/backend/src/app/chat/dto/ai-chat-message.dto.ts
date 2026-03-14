import {
  IsOptional,
  IsArray,
  IsObject,
  IsString,
  IsUUID,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class AttachmentMetadataDto {
  @IsString()
  id: string;

  @IsString()
  name: string;

  @IsString()
  type: string;

  @IsOptional()
  size?: number;

  @IsOptional()
  @IsString()
  url?: string;
}

export class AudioMetadataDto {
  @IsString()
  id: string;

  @IsOptional()
  durationSeconds?: number;

  @IsOptional()
  @IsString()
  url?: string;

  @IsOptional()
  @IsString()
  mimeType?: string;
}

export class AiChatMessageDto {
  @IsUUID()
  conversationId: string;

  @IsString()
  message: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AttachmentMetadataDto)
  attachments?: AttachmentMetadataDto[];

  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => AudioMetadataDto)
  audio?: AudioMetadataDto;

  @IsOptional()
  @IsString()
  tenantId?: string;

  @IsOptional()
  @IsString()
  secretId?: string;
}
