import { canUseDOM, canUseEventListeners } from '../other/dom.ts';
import { type SupportEvent } from '../other/types.ts';

type TimingInterface = (timeFraction: number) => number;

type DrawInterface = (progress: number) => void;

interface AnimateArgumentsInterface {
  /**
   * Duration
   */
  duration: number;

  /**
   * Animation timing function
   */
  timing: TimingInterface;

  /**
   * Callback that receives the progress [0, 1]
   */
  draw: DrawInterface;
}

/**
 * JS animation helper
 */
export function animate({ duration, timing, draw }: AnimateArgumentsInterface): void {
  if (!canUseDOM) {
    return;
  }

  const start = window.performance.now();

  // eslint-disable-next-line no-shadow
  window.requestAnimationFrame(function animate(time) {
    let timeFraction = (time - start) / duration;

    if (timeFraction > 1) {
      timeFraction = 1;
    }

    const progress = timing(timeFraction);

    draw(progress);

    if (timeFraction < 1) {
      window.requestAnimationFrame(animate);
    }
  });
}

// WebKitAnimationEvent and WebKitTransitionEvent do not exist in the global scope
declare const WebKitAnimationEvent: AnimationEvent;
declare const WebKitTransitionEvent: TransitionEvent;

export const animationEvent: SupportEvent<'animationend'> = /*#__PURE__*/ (() => {
  const obj: SupportEvent<'animationend'> = {
    supported: false,
    name: 'animationend',
  };

  if (canUseDOM) {
    if (typeof AnimationEvent !== 'undefined') {
      obj.supported = true;
    } else if (typeof WebKitAnimationEvent !== 'undefined') {
      obj.supported = true;

      // webkitAnimationEnd is not in the event map, but it corresponds to animationend
      obj.name = 'webkitAnimationEnd' as unknown as 'animationend';
    }
  }

  return obj;
})();

export const transitionEvent: SupportEvent<'transitionend'> = /*#__PURE__*/ (() => {
  const obj: SupportEvent<'transitionend'> = {
    supported: false,
    name: 'transitionend',
  };

  if (canUseDOM) {
    if (typeof TransitionEvent !== 'undefined') {
      obj.supported = true;
    } else if (typeof WebKitTransitionEvent !== 'undefined') {
      obj.supported = true;

      // webkitTransitionEnd is not in the event map, but it corresponds to transitionend
      obj.name = 'webkitTransitionEnd' as unknown as 'transitionend';
    }
  }

  return obj;
})();

/**
 * Waits for an animation on the element to end
 *
 * @param listener Callback called when waiting ends
 * @param fallbackTime How long to wait, in ms, if the event is not supported
 * @param el Element
 */
export function waitAnimationEnd(
  listener: (ev?: AnimationEvent) => any,
  fallbackTime: number,
  el?: GlobalEventHandlers,
): number | undefined {
  if (canUseEventListeners) {
    if (animationEvent.supported && el) {
      el.addEventListener(animationEvent.name, listener);
    } else {
      return window.setTimeout(listener, fallbackTime);
    }
  }
}

/**
 * Stops waiting for an animation on the element to end
 *
 * @param listener Callback called when waiting ends
 * @param handle the value returned by ```waitAnimationEnd```
 * @param el Element
 */
export function cancelWaitAnimationEnd(
  listener: (ev?: AnimationEvent) => any,
  handle?: number,
  el?: GlobalEventHandlers,
): void {
  if (canUseEventListeners) {
    if (animationEvent.supported && el) {
      el.removeEventListener(animationEvent.name, listener);
    } else {
      window.clearTimeout(handle);
    }
  }
}

/**
 * Waits for a transition on the element to end
 *
 * @param listener Callback called when waiting ends
 * @param fallbackTime How long to wait, in ms, if the event is not supported
 * @param el Element
 */
export function waitTransitionEnd(
  el: GlobalEventHandlers,
  listener: (ev?: TransitionEvent) => any,
  fallbackTime: number,
): number | undefined {
  if (canUseEventListeners) {
    if (transitionEvent.supported && el) {
      el.addEventListener(transitionEvent.name, listener);
    } else {
      return window.setTimeout(listener, fallbackTime);
    }
  }
}

/**
 * Stops waiting for a transition on the element to end
 *
 * @param listener Callback called when waiting ends
 * @param handle The value returned by ```waitTransitionEnd```
 * @param el Element
 */
export function cancelWaitTransitionEnd(
  listener: (ev?: TransitionEvent) => any,
  handle?: number,
  el?: GlobalEventHandlers,
): void {
  if (canUseEventListeners) {
    if (transitionEvent.supported && el) {
      el.removeEventListener(transitionEvent.name, listener);
    } else {
      window.clearTimeout(handle);
    }
  }
}
