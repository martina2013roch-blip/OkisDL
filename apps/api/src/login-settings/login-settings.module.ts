import { Module } from '@nestjs/common';
import { LoginSettingsController } from './login-settings.controller';
import { LoginSettingsService } from './login-settings.service';

@Module({
  controllers: [LoginSettingsController],
  providers: [LoginSettingsService],
})
export class LoginSettingsModule {}
