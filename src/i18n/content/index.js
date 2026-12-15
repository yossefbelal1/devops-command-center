import { careerEn } from './careerEn';
import { playbookEn } from './playbookEn';
import { resourcesEn } from './resourcesEn';
import { hiveboxEn } from './hiveboxEn';
import { roadmapEn } from './roadmapEn';
import { quizEnM1toM4 } from './quizEnM1toM4';
import { quizEnM5toM7 } from './quizEnM5toM7';

export default {
  career: careerEn,
  playbook: playbookEn,
  resources: resourcesEn,
  hivebox: hiveboxEn,
  roadmap: roadmapEn,
  quiz: {
    ...quizEnM1toM4,
    ...quizEnM5toM7
  }
};
