# 52 Project Journal agent instructions

Follow the [README](README.md) for the article lifecycle, local verification, and production deployment. This document describes how to track work; it does not grant permission to publish, merge, deploy, or change access.

## Root-cause bug fixes

- Minimize the change **scope**, not the number of changed lines. Fix the cause in the normal process, shared contract, or authoritative state owner instead of adding symptom-specific exceptions. Make necessary structural corrections and remove superseded workarounds or duplicate paths; avoid unrelated refactoring.
- If a fix exposes another related failure, immediately reassess the shared cause and design rather than stacking more patches. Verify the affected entry paths, state transitions, and shared invariants (including legitimate failure/recovery paths). Existing verification and approval gates still apply; a change to agreed product scope or behavior requires approval.

## Backlog and issue hierarchy

- Search for an existing issue before creating one. State the intended outcome, scope, exclusions, and how to verify completion. Use existing project, type, and priority labels when they fit; keep unscheduled work out of release milestones.
- Use an epic for a meaningful outcome with independently deliverable or verifiable work. Use GitHub's native sub-issue relationship for that work, verify the relationship after changing it, and do not mirror it with labels. Use a checklist for steps that ship and are verified together. Open the parent to see its children; a parent with a parent of its own is still a sub-issue.
- For planning, start with the repository's open top-level filter, `is:issue is:open no:parent-issue`. This includes epics and standalone issues; do not use `epic` as a blanket label. A parent can span multiple publication milestones. Close it only when its agreed outcome is verified, and retain unrelated follow-ups.

## 52Project roadmap

- Use the existing shared **52Project 로드맵**, grouped under **52Project 블로그** for this repository. Select open top-level epics and significant standalone issues for the roadmap. Do not add routine backlog items automatically. Register a sub-issue only when its owner, verification, or next gate needs to be tracked separately from its epic.
- Keep registration and display separate. The default roadmap shows only selected top-level epics and significant standalone issues. The In Progress view also shows registered sub-issues whose `Status` is `In Progress`.
- When creating, reopening, or reprioritizing selected work, add or restore its roadmap item in the same pass. Set or update `앱`, `Status`, and `다음 관문` to reflect the correct group, actual status, and next verifiable step. Verify its app group in the project and confirm it appears only in the applicable views, without resetting existing progress.
- Use **Todo** while scope or priority is under review and after agreement while the work is still queued. Use **In Progress** only when authorized work has actually started. If work is parked and no child is still active, the issue or epic may return to Todo.
- When work starts, waits for verification, is parked, or completes, update `Status` and `다음 관문` on the issue's existing project item and its top-level epic's item, when applicable, in the same pass. Each keeps its own status and next verifiable step; do not copy one item's state to the other. An active issue waiting on required verification can stay In Progress while unstarted siblings stay Todo. Clear the next gate when none remains. Keep an epic In Progress while authorized work toward it is active.
- Use **Done** only when the issue's agreed completion criteria are verified, including all required gates for an epic. Done does not imply public publication; verify and record publication separately unless it was itself an agreed completion criterion.
- When work is completed, cancelled, or removed from roadmap tracking, verify it no longer appears as active. Do not archive a tracked item merely because it is or becomes a sub-issue. Archive an open project item only if the work is no longer selected for roadmap tracking; preserve the GitHub issue and restore its project item if it is selected again. Preserve issue, milestone, and publication history. If roadmap access is unavailable, keep the issue change and report that project sync is pending rather than creating a duplicate project.
- Roadmap selection is independent from publication milestones. Moving roadmap items does not change public release scope.

## Execution handoffs

At intake, record the outcome, scope and exclusions, dependencies, and verifiable completion. Scope agreement does not authorize implementation. For active work, verify the next authorized execution actually started before marking a handoff complete; reconcile by issue and predecessor run to avoid duplicate starts. Isolate a blocked gate and record the conditions for retry; continue independent, authorized work. Keep missed handoffs recovered by checks, actual requester nudges, and verified environment-block duration separate in the existing record. Apply this to every managed issue as it is touched, without bulk board changes or additional reports.

## Publication tracking

- Keep unselected work in the backlog. Use a publication milestone for the actual selected scope, including unfinished work only when it explicitly blocks that publication. At scope freeze, return omitted work to the backlog unless it remains an explicit blocker. Do not relabel historical work or alter milestone scope merely to apply this convention.
- Do not equate implementation, merge, preview, or milestone closure with a live public update. Track merged-but-unpublished work with the existing approved `release/pending` label if available, otherwise in the issue or linked publication record. Keep private drafts and unpublished assets out of this public repository as described in the README.
- After an authorized deployment, record the exact source commit, deployment run, publication date, included issues, and verified public routes for the affected translations and assets. Check the public site before marking publication verified; when evidence is missing, state what remains unverified. Keep one authoritative publication record rather than a new label per release.
