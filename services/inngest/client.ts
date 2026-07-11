// import { Inngest, EventSchemas } from "inngest";

// type Events = {
//   "clerk/user.created": {};
// };

// export const inngest = new Inngest({
//   id: "naija-board",
//   schemas: new EventSchemas().fromRecord<Events>(),
// });



import { Inngest, eventType, staticSchema } from "inngest";

// Define the payload structure you expect from Clerk (you can expand this later)
type ClerkUserCreatedData = {
  id: string;
  email_addresses?: Array<{ email_address: string }>;
  first_name?: string;
  last_name?: string;
};

// Create the typed event helper
export const clerkUserCreated = eventType("clerk/user.created", {
  schema: staticSchema<ClerkUserCreatedData>(),
});

// Initialize the client
export const inngest = new Inngest({
  id: "naija-board",
});