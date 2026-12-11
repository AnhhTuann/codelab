import { useLearning } from '../context/LearningContext';
import {
  getCourseLocalized,
  getLessonLocalized,
  UI_DICTIONARY,
} from './translations';

export function useI18n() {
  const { language, setLanguage } = useLearning();
  const t = UI_DICTIONARY[language];
  return {
    language,
    setLanguage,
    t,
    localizeCourse: (course: Parameters<typeof getCourseLocalized>[0]) =>
      getCourseLocalized(course, language),
    localizeLesson: (lesson: Parameters<typeof getLessonLocalized>[0]) =>
      getLessonLocalized(lesson, language),
  };
}
