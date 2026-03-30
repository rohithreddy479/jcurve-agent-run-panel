import { events } from "./fixtures";

export function startMockStream(callback) {
  events.forEach((event, index) => {
    setTimeout(() => {
      callback(event);
    }, index * 1500); // increased delay for better UX
  });
}