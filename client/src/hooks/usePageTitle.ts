import { useEffect } from 'react';

const SITE_NAME = 'Emoji Express';

export const usePageTitle = (title?: string) => {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Mood tracker`;
  }, [title]);
};
