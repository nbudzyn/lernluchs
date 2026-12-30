import { expect, it } from "vitest";
import { topics } from "../../../src/verticals/topics/topics";
import { concepts } from "../../../src/verticals/topics/concepts";
import {
  sections,
  filterTopic,
} from "../../../src/verticals/topics/filterTopic";

it("covers every section in order with existing goal IDs and gives each goal concept text", () => {
  for (const topic of topics.items) {
    const ids = topic.subtopics.map((part) => part.id);
    const map = concepts[topic.id];
    if (ids.length > 1) expect.soft(map, topic.id).toBeDefined();
    for (const section of sections) {
      const text = topic.content[section];
      if (map)
        expect
          .soft(map[section]?.length, topic.id + section)
          .toBeGreaterThan(0);
      let previous = -1;
      for (const [index, [prefix, ...owners]] of (
        map?.[section] ?? []
      ).entries()) {
        const at = text.indexOf(prefix, previous + 1);
        const label = topic.id + " " + section + " " + prefix;
        expect.soft(at, label).toBeGreaterThan(previous);
        if (!index) expect.soft(at, label).toBe(0);
        expect.soft(owners.length, label).toBeGreaterThan(0);
        for (const owner of owners) expect.soft(ids, label).toContain(owner);
        previous = at;
      }
    }
    for (const goal of filterTopic(topic).goals)
      expect.soft(goal.fields.length, goal.id).toBeGreaterThan(4);
  }
});
