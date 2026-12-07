import type { ComponentType } from 'react';
import { Auctions } from './Auctions';
import { Coordination } from './Coordination';
import { Dilemma } from './Dilemma';
import { Mixing } from './Mixing';
import { Repetition } from './Repetition';
import { Threats } from './Threats';
import type { LessonProps } from './types';

/** Lesson id (see content/lessons.ts) -> its view. */
export const LESSON_VIEWS: Record<string, ComponentType<LessonProps>> = {
  dilemma: Dilemma,
  coordination: Coordination,
  mixing: Mixing,
  threats: Threats,
  repetition: Repetition,
  auctions: Auctions,
};
