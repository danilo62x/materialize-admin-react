/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

declare module '@materializecss/materialize' {
  export function AutoInit(context?: Element): void
  const _default: { AutoInit: (context?: Element) => void; [key: string]: any }
  export default _default
}
