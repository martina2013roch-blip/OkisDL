import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module';
import { LoginSettingsModule } from './login-settings/login-settings.module';
import { OnboardingModule } from './onboarding/onboarding.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, HealthModule, OnboardingModule, LoginSettingsModule],
})
export class AppModule {}
