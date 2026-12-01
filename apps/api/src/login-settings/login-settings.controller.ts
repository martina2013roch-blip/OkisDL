import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Post,
  Put,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { IMAGE_MAX_BYTES, detectImageMimeType, validateLoginSettingsInput } from '@okisdl/types';
import type { LoginSettingsDto } from '@okisdl/types';
import type { Response } from 'express';
import { AdminKeyGuard } from './admin-key.guard';
import { LoginSettingsService } from './login-settings.service';

interface UploadedImage {
  buffer: Buffer;
  size: number;
  originalname: string;
}

@Controller('login-settings')
export class LoginSettingsController {
  constructor(private readonly settings: LoginSettingsService) {}

  /** Público: la pantalla de entrada necesita leer el diseño. */
  @Get()
  get(): Promise<LoginSettingsDto> {
    return this.settings.get();
  }

  @Get('admin-check')
  @UseGuards(AdminKeyGuard)
  check(): { ok: true } {
    return { ok: true };
  }

  @Put()
  @UseGuards(AdminKeyGuard)
  update(@Body() body: unknown): Promise<LoginSettingsDto> {
    const result = validateLoginSettingsInput(body);
    if (!result.ok) {
      throw new BadRequestException({ message: 'invalid_settings', issues: result.issues });
    }
    return this.settings.update(result.value);
  }

  @Post('image')
  @UseGuards(AdminKeyGuard)
  @UseInterceptors(FileInterceptor('image', { limits: { fileSize: IMAGE_MAX_BYTES } }))
  upload(@UploadedFile() file?: UploadedImage): Promise<LoginSettingsDto> {
    if (!file || !file.buffer || file.buffer.length === 0) {
      throw new BadRequestException('missing_image');
    }

    const mimeType = detectImageMimeType(file.buffer);
    if (!mimeType) {
      throw new BadRequestException('unsupported_image');
    }

    if (file.buffer.length > IMAGE_MAX_BYTES) {
      throw new BadRequestException('image_too_large');
    }

    return this.settings.setImage(file.buffer, mimeType);
  }

  @Delete('image')
  @UseGuards(AdminKeyGuard)
  removeImage(): Promise<LoginSettingsDto> {
    return this.settings.clearImage();
  }

  /** Público: devuelve la imagen guardada como archivo binario. */
  @Get('image')
  async image(@Res() response: Response): Promise<void> {
    const image = await this.settings.getImage();
    if (!image) {
      throw new NotFoundException('image_not_found');
    }

    response.setHeader('Content-Type', image.mimeType);
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.setHeader('Cache-Control', 'public, max-age=60');
    response.send(image.data);
  }
}
