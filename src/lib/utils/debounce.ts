// eslint-disable-next-line @typescript-eslint/no-explicit-any
function debounce<F extends (...args: any[]) => void>(fn: F, wait: number) {
  let timeout: ReturnType<typeof setTimeout>;

  return function <U>(this: U, ...args: Parameters<F>) {
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    const context = this;

    if (timeout !== undefined) {
      clearTimeout(timeout);
    }

    timeout = setTimeout(() => {
      clearTimeout(timeout);
      fn.apply(context, args);
    }, wait);
  }
}

export default debounce;
