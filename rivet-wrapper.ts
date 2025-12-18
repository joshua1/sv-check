// 1. Initialize your standard client
const rawActor = rivetClient.getActor("my-actor");

// 2. Wrap it with hooks
const myActor = withHooks(rawActor);

// 3. Now you can use it exactly like Better-Auth!
await myActor.sendMessage(
  { text: 'hello' }, 
  {
    onSuccess: (data) => {
      console.log('Message sent successfully!', data);
    },
    onError: (err) => {
      console.error('Failed to send:', err);
    }
  }
);
