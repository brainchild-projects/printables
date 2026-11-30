import debounce from './debounce.js';

export default function logQuickCalls(prefix: string, wait: number = 100): VoidFunction {
  let counter = 0;

  const fn = debounce(() => {
    // eslint-disable-next-line
    console.log(`${prefix}:`, counter);
    counter = 0;
  }, wait);

  return () => {
    counter += 1;
    fn();
  };
}
