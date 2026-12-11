// Stands in for `storybook/test` when stories are rendered outside Storybook:
// play functions never run here, so these only need to exist.
const noop = () => {};
export const fn = () => noop;
export const expect = () => new Proxy({}, { get: () => expect });
export const userEvent = new Proxy({}, { get: () => async () => {} });
export const within = () => new Proxy({}, { get: () => async () => null });
export const waitFor = async (cb) => cb?.();
export const spyOn = () => ({ mockImplementation: noop, mockRestore: noop });
