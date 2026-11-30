/* eslint-disable no-console */
export default function logForTests(...params: Parameters<typeof console.log>) {
  console.log(...params);
}
/* eslint-enable no-console */
