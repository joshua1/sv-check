import { createORPCClient } from '@orpc/client';
import { RPCLink } from '@orpc/client/fetch';

// 1. Create your standard oRPC client
const baseClient = createORPCClient(new RPCLink({ url: 'http://localhost:3000' }));

// 2. Wrap it for hooks support
export const orpc = withHooks(baseClient);

// 3. Usage anywhere in your app (nested paths work!)
await orpc.planet.find(
  { id: 1 }, 
  {
    onSuccess: (planet) => console.log("Found planet:", planet.name),
    onError: (err) => alert("Error finding planet: " + err.message)
  }
);
