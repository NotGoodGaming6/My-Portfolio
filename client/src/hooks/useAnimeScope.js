import { useEffect, useRef } from 'react';
import { createScope } from 'animejs';

const useAnimeScope = (animationFn, deps = []) => {
  const root = useRef(null);
  const scope = useRef(null);

  useEffect(() => {
    if (!root.current) return;

    scope.current = createScope({ root: root.current }).add((self) => {
      animationFn(self);
    });

    return () => {
      if (scope.current) {
        scope.current.revert();
      }
    };
  }, deps);

  return root;
};

export default useAnimeScope;
