// Vite `?raw` imports (used by the Storybook docs pages) resolve to the file's text.
declare module '*?raw' {
  const text: string;
  export default text;
}
