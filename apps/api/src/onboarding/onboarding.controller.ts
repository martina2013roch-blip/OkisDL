import { BadRequestException, Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { validateOnboardingAnswers } from '@okisdl/types';
import type { OnboardingDraftResponse } from '@okisdl/types';
import { OnboardingService } from './onboarding.service';

@Controller('onboarding')
export class OnboardingController {
  constructor(private readonly onboarding: OnboardingService) {}

  /**
   * Recibe las respuestas del wizard. Se validan en el servidor con la misma
   * función que usa la web: nunca se confía en lo que envía el navegador.
   */
  @Post('drafts')
  @HttpCode(HttpStatus.CREATED)
  async createDraft(@Body() body: unknown): Promise<OnboardingDraftResponse> {
    const result = validateOnboardingAnswers(body);
    if (!result.ok) {
      throw new BadRequestException({ message: 'invalid_answers', issues: result.issues });
    }
    return this.onboarding.saveDraft(result.value);
  }
}
