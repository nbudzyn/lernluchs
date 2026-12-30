export { topicReferences } from "./topicReferences";
import { topics } from "./topics";
export function topicSnapshot() {
  return structuredClone(topics);
}
