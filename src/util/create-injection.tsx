import { createContext, useContext } from "react";

export function createInjection<T, TArgs extends unknown[]>(
  hook: (...args: TArgs) => T,
) {
  const ctx = createContext<T>(undefined as never);
  return {
    init: hook,
    provider: (props: { value: T; children: React.ReactNode }) => (
      <ctx.Provider value={props.value}>{props.children}</ctx.Provider>
    ),
    initAndProvide: (props: TArgs["length"] extends 0 ? { children: React.ReactNode } : { args: TArgs, children: React.ReactNode }) => {
      const provider = hook(...((props as never as { args: TArgs}).args ?? []));
      return <ctx.Provider value={provider}>{props.children}</ctx.Provider>;
    },
    use: (): T => {
      const c = useContext(ctx);
      if (!c) throw new Error(`No '${hook.name}' Provider Found`);
      return c;
    },
  };
}
