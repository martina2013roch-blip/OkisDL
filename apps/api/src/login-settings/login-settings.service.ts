import { Injectable } from '@nestjs/common';
import { LOGIN_SETTINGS_DEFAULTS } from '@okisdl/types';
import type { LoginSettingsDto, LoginSettingsInput } from '@okisdl/types';
import type { LoginSettings } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

const SETTINGS_ID = 'default';

@Injectable()
export class LoginSettingsService {
  constructor(private readonly prisma: PrismaService) {}

  async get(): Promise<LoginSettingsDto> {
    return toDto(await this.ensureRow());
  }

  async update(input: LoginSettingsInput): Promise<LoginSettingsDto> {
    const row = await this.prisma.loginSettings.upsert({
      where: { id: SETTINGS_ID },
      create: { id: SETTINGS_ID, ...input },
      update: { ...input },
    });
    return toDto(row);
  }

  async setImage(data: Buffer, mimeType: string): Promise<LoginSettingsDto> {
    const row = await this.prisma.loginSettings.upsert({
      where: { id: SETTINGS_ID },
      create: {
        id: SETTINGS_ID,
        ...LOGIN_SETTINGS_DEFAULTS,
        imageData: data,
        imageMimeType: mimeType,
      },
      update: { imageData: data, imageMimeType: mimeType },
    });
    return toDto(row);
  }

  async clearImage(): Promise<LoginSettingsDto> {
    const row = await this.prisma.loginSettings.upsert({
      where: { id: SETTINGS_ID },
      create: { id: SETTINGS_ID, ...LOGIN_SETTINGS_DEFAULTS },
      update: { imageData: null, imageMimeType: null },
    });
    return toDto(row);
  }

  async getImage(): Promise<{ data: Buffer; mimeType: string } | null> {
    const row = await this.prisma.loginSettings.findUnique({ where: { id: SETTINGS_ID } });
    if (!row?.imageData || !row.imageMimeType) {
      return null;
    }
    return { data: Buffer.from(row.imageData), mimeType: row.imageMimeType };
  }

  /** Crea la fila con los valores de fábrica la primera vez que se consulta. */
  private async ensureRow(): Promise<LoginSettings> {
    return this.prisma.loginSettings.upsert({
      where: { id: SETTINGS_ID },
      create: { id: SETTINGS_ID, ...LOGIN_SETTINGS_DEFAULTS },
      update: {},
    });
  }
}

function toDto(row: LoginSettings): LoginSettingsDto {
  return {
    primaryColor: row.primaryColor,
    backgroundColor: row.backgroundColor,
    cardColor: row.cardColor,
    textColor: row.textColor,
    overlayText: row.overlayText,
    hasImage: Boolean(row.imageData && row.imageMimeType),
    updatedAt: row.updatedAt.toISOString(),
  };
}
