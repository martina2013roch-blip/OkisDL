import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import type { OnboardingAnswers, OnboardingDraftResponse } from '@okisdl/types';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OnboardingService {
  constructor(private readonly prisma: PrismaService) {}

  /** Guarda un borrador anónimo del wizard y devuelve su identificador. */
  async saveDraft(answers: OnboardingAnswers): Promise<OnboardingDraftResponse> {
    const draft = await this.prisma.onboardingDraft.create({
      data: { answers: answers as unknown as Prisma.InputJsonValue },
      select: { id: true },
    });
    return { id: draft.id };
  }
}
