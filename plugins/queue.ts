import { definePlugin } from "nitro";

export default definePlugin((nitroApp) => {
  nitroApp.hooks.hook("vercel:queue", ({ message, metadata }) => {
    console.log("[sandbox] vercel:queue", JSON.stringify(message), metadata.topicName);
  });
});
