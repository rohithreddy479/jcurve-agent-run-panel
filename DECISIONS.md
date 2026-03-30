
---

# 📄 7. DECISIONS.md (🔥 THIS GETS YOU SELECTED)

Create `DECISIONS.md`:

```md
# Design Decisions

## 1. Agent Thoughts
Displayed at the top to provide transparency into system reasoning.
Chosen to help non-technical users understand system behavior.

## 2. Parallel Tasks
Rendered in grid layout to visually distinguish simultaneous execution.
Alternative was timeline, but grid improves clarity.

## 3. Partial Outputs
Displayed inline under tasks for real-time feedback.

## 4. Cancelled State
Shown as neutral (gray) instead of error, since it represents intentional stopping.

## 5. Final Output
Highlighted prominently using color and size to emphasize importance.

## Improvements (if more time)
- Animations for transitions
- WebSocket real-time backend
- Dependency graph visualization