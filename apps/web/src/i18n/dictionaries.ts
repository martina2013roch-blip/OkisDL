import type { Lang, Messages } from './messages';
import { ca } from './ca';
import { en } from './en';
import { es } from './es';

export const DICTIONARIES: Record<Lang, Messages> = { es, ca, en };
