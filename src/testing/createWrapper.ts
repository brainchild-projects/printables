type FunctionToWrap = (...args: unknown[]) => unknown;

type Wrapper<F extends FunctionToWrap> = (fn: F) => F;

/**
 * Creates a wrapper function to allow you to execute code before and/or after it executes
 *
 * @export
 * @template F Any function to wrap
 * @param {(VoidFunction | null)} beforeIt function to call before the wrapped function
 * @param {VoidFunction} [afterIt] function to call after the wrapped function
 * @return {*}  {Wrapper<F>} a wrapper function
 */
export default function createWrapper<F extends FunctionToWrap>(beforeIt: VoidFunction | null, afterIt?: VoidFunction): Wrapper<F> {
  const wrapper = function (fn: F): F {
    const wrappedFn = function (...args: Parameters<F>) {
      if (beforeIt && typeof beforeIt === 'function') {
        beforeIt();
      }
      const result = fn(...args);
      if (afterIt !== undefined) {
        return Promise.resolve(result).then((res) => {
          afterIt();
          return res;
        });

      }

      return result;
    }

    return wrappedFn as F;
  };

  return wrapper;
}
