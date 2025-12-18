type Hooks<T> = {
  onSuccess?: (data: T) => void;
  onError?: (error: any) => void;
};

/**
 * Recursively wraps an oRPC client to support lifecycle hooks on any procedure
 */
function withHooks<T>(client: T): any {
  return new Proxy(client as any, {
    get(target, prop) {
      const value = target[prop];

      // If the property is a function, it's an oRPC procedure
      if (typeof value === 'function') {
        return async (input: any, hooks?: Hooks<any>) => {
          try {
            // Call the original oRPC procedure with provided input
            const result = await value(input);
            
            // Execute local onSuccess hook
            hooks?.onSuccess?.(result);
            return result;
          } catch (error) {
            // Execute local onError hook
            hooks?.onError?.(error);
            throw error;
          }
        };
      }

      // If it's an object, it's a nested router; wrap it recursively
      if (value !== null && typeof value === 'object') {
        return withHooks(value);
      }

      return value;
    },
  });
}
