---
name: keel-prove
description: Prove the first screen by doing the primary action, on a phone width, including the empty state.
---

# Prove

Run this after a build, before you publish or apply with the link.

## Do the action

Open the first screen. Perform the primary action from the plan, with your hands, once. Watching it render is not the test.

Then:

- Clear the inputs. The empty state must say what to do, not crash and not sit blank.
- Type nonsense. It must fail in the interface, not in a stack trace.
- Narrow the window to a phone. The page must not scroll sideways. Controls must be easy to hit.
- If something moves with A and D, hold forward and press A. It must turn left.

## The sentence test

Say the plan's one sentence out loud to someone who was not in the session. If you have to explain the screen first, the screen is wrong. Fix the screen. Do not add a tour.

## Not evidence

- The dev preview loaded.
- There are no red boxes on your machine.
- You intend to test after you add one more feature.
