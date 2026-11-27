function prefersReducedMotion() {
  return globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

/**
 * @typedef {Element | null | undefined} MotionTarget
 */

/**
 * 规范化待查询的动效目标元素列表。
 *
 * @param {MotionTarget | MotionTarget[]} target
 * @returns {Element[]}
 */
function normalizeElements(target) {
  const candidates = Array.isArray(target) ? target : [target];

  return candidates.filter((element) => Boolean(element));
}

/**
 * 以浏览器实际运行的 CSS 动画作为组件阶段完成信号。
 * 默认只查询目标壳层元素自身（`subtree: false`），避免插槽内容中的
 * 无限循环动画阻塞容器生命周期。
 *
 * @returns {{cancel: () => void, wait: (target: MotionTarget | MotionTarget[], fallbackDuration: number, callback: () => void, options?: {fallbackWhenIdle?: boolean, subtree?: boolean}) => void}}
 */
export default function createMotionController() {
  let sequence = 0;
  let fallbackTimer;

  function cancel() {
    sequence += 1;

    if (fallbackTimer === undefined) {
      return;
    }

    globalThis.clearTimeout(fallbackTimer);
    fallbackTimer = undefined;
  }

  function scheduleFallback(currentSequence, fallbackDuration, callback) {
    fallbackTimer = globalThis.setTimeout(() => {
      fallbackTimer = undefined;

      if (sequence === currentSequence) {
        callback();
      }
    }, fallbackDuration);
  }

  function wait(
    target,
    fallbackDuration,
    callback,
    { fallbackWhenIdle = false, subtree = false } = {},
  ) {
    cancel();
    const currentSequence = sequence;

    if (prefersReducedMotion()) {
      callback();
      return;
    }

    const elements = normalizeElements(target);

    if (elements.length > 0 && elements.every((element) => typeof element.getAnimations === 'function')) {
      const animations = elements.flatMap((element) => (
        element.getAnimations({ subtree }).filter((animation) => (
          animation.playState !== 'finished'
        ))
      ));

      if (animations.length === 0) {
        if (fallbackWhenIdle) {
          scheduleFallback(currentSequence, fallbackDuration, callback);
        } else {
          callback();
        }

        return;
      }

      Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
        if (sequence === currentSequence) {
          callback();
        }
      });
      return;
    }

    scheduleFallback(currentSequence, fallbackDuration, callback);
  }

  return Object.freeze({ cancel, wait });
}
