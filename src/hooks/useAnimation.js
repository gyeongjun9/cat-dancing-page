import { useCallback, useState } from 'react';

/**
 * 애니메이션 재생 상태를 관리하는 커스텀 훅
 * @param {boolean} initial - 초기 재생 상태
 */
export function useAnimation(initial = true) {
  const [isPlaying, setIsPlaying] = useState(initial);

  const toggle = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const play = useCallback(() => setIsPlaying(true), []);
  const pause = useCallback(() => setIsPlaying(false), []);

  return { isPlaying, toggle, play, pause };
}
