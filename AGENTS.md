# 52 Project Journal agent instructions

Follow the [README](README.md) for the article lifecycle, local verification, and production deployment. This document describes how to track work; it does not grant permission to publish, merge, deploy, or change access.

## Backlog and issue hierarchy

- Search for an existing issue before creating one. State the intended outcome, scope, exclusions, and how to verify completion. Use existing project, type, and priority labels when they fit; keep unscheduled work out of release milestones.
- Use an epic for a meaningful outcome with independently deliverable or verifiable work. Use GitHub's native sub-issue relationship for that work, verify the relationship after changing it, and do not mirror it with labels. Use a checklist for steps that ship and are verified together. Open the parent to see its children; a parent with a parent of its own is still a sub-issue.
- For planning, start with the repository's open top-level filter, `is:issue is:open no:parent-issue`. This includes epics and standalone issues; do not use `epic` as a blanket label. A parent can span multiple publication milestones. Close it only when its agreed outcome is verified, and retain unrelated follow-ups.

## 52Project roadmap

- Use the existing shared **52Project 로드맵**, grouped under **52Project 블로그** for this repository. Only select open top-level epics and significant standalone issues for the roadmap. Keep ordinary backlog items and individual sub-issues in GitHub Issues.
- When creating, reopening, or reprioritizing selected work, add or restore its roadmap item in the same pass. Set or update `앱`, `Status`, and `다음 관문` to reflect the correct group, actual status, and next verifiable step. Verify the item appears in the correct group without resetting existing progress.
- Use **Todo** while scope or priority is under review and after agreement while the work is still queued. Use **In Progress** only when authorized work has actually started. If work is parked and no child is still active, the issue or epic may return to Todo.
- In the same pass as a status change, update the issue's existing project item and its top-level epic's item, if applicable. Derive the epic's status from its agreed outcome and active work across its children, not from one child's status alone. Do not add a board item just to track a sub-issue; native sub-issues remain hidden in the default roadmap view.
- Use **Done** only when the issue's agreed completion criteria are verified. Done does not imply public publication; verify and record publication separately unless it was itself an agreed completion criterion.
- When an item is completed, cancelled, or becomes a sub-issue, update its status as appropriate and verify it no longer appears as active. Archive a still-open issue's roadmap item if it no longer belongs on the roadmap; do not delete the issue. Preserve issue, milestone, and publication history. If roadmap access is unavailable, keep the issue change and report that project sync is pending rather than creating a duplicate project.
- Roadmap selection is independent from publication milestones. Moving roadmap items does not change public release scope.

## Publication tracking

- Keep unselected work in the backlog. Use a publication milestone for the actual selected scope, including unfinished work only when it explicitly blocks that publication. At scope freeze, return omitted work to the backlog unless it remains an explicit blocker. Do not relabel historical work or alter milestone scope merely to apply this convention.
- Do not equate implementation, merge, preview, or milestone closure with a live public update. Track merged-but-unpublished work with the existing approved `release/pending` label if available, otherwise in the issue or linked publication record. Keep private drafts and unpublished assets out of this public repository as described in the README.
- After an authorized deployment, record the exact source commit, deployment run, publication date, included issues, and verified public routes for the affected translations and assets. Check the public site before marking publication verified; when evidence is missing, state what remains unverified. Keep one authoritative publication record rather than a new label per release.
