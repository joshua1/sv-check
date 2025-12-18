type Hooks<T> = {
  onSuccess?: (data: T) => void;
  onError?: (error: any) => void;
  onResponse?: () => void;
};

/**
 * Wraps a Rivet/oRPC actor client to support local lifecycle hooks
 */
function withHooks<TClient>(client: TClient) {
  return new Proxy(client as any, {
    get(target, prop) {
      const originalMethod = target[prop];

      // Only wrap functions (actions)
      if (typeof originalMethod !== 'function') return originalMethod;

      return async (data: any, hooks?: Hooks<any>) => {
        try {
          // 1. Execute the actual remote RPC call
          const result = await originalMethod.call(target, data);

          // 2. Execute local hooks
          hooks?.onSuccess?.(result);
          hooks?.onResponse?.();
          
          return result;
        } catch (error) {
          // 3. Execute local error hook
          hooks?.onError?.(error);
          hooks?.onResponse?.();
          throw error;
        }
      };
    },
  }) as {
    // This type helper allows you to call actions with the extra hooks parameter
    [K in keyof TClient]: TClient[K] extends (arg: infer A) => Promise<infer R>
      ? (arg: A, hooks?: Hooks<R>) => Promise<R>
      : TClient[K];
  };
}
