// Domain logic: no HTTP here, so it can be tested on its own.
export const PRIORITIES = ['high', 'medium', 'low'];

export function createIssueStore() {
  const issues = [];
  return {
    list: () => [...issues],
    add(input) {
      const title = String(input?.title ?? '').trim();
      const priority = input?.priority;
      if (!title) throw new RangeError('Title is required.');
      if (!PRIORITIES.includes(priority)) throw new RangeError('Priority must be high, medium or low.');
      const issue = { id: issues.length + 1, title, priority };
      issues.push(issue);
      return issue;
    },
  };
}
