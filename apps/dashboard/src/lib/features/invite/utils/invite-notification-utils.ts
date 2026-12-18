import { ROLE } from '@cio/utils/constants';

export const ROLE_LABEL_KEYS: Record<number, string> = {
  [ROLE.ADMIN]: 'course.navItem.people.roles.admin',
  [ROLE.TUTOR]: 'course.navItem.people.roles.tutor',
  [ROLE.STUDENT]: 'course.navItem.people.roles.student'
};
