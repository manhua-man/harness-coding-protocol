# DESIGN.md (Design · 设)

<!-- Select the relevant surfaces below. Write decisions a contributor can apply, with project evidence. Omit these instructions, unused prompts and unsupported defaults. -->

## Experience to preserve

Describe the primary task, what users should perceive or control, and the trade-off that matters when designs compete. Link the approved purpose for audience and scope.

Name the existing design system, component library, assets or examples that guide this surface. Distinguish an approved experience from behavior merely observed in the current build.

For each important choice, connect a situation to the expected response, a failure to avoid and a way to check it. A small project may need only one example. Combine shared decisions once across surfaces and describe differences where they matter.

## Visual interfaces

For web, mobile, desktop, documentation and plugin interfaces, keep decisions specific to the supported screens.

- **Hierarchy and layout.** Identify the first useful screen, navigation, primary action, density, fixed elements and changes at narrow and wide sizes. Keep controls reachable with long text, enlarged text and mobile input. Avoid layout shift across states and decorative surfaces that hide the actual task.
- **Visual language.** Reference the authoritative palette, semantic colors, typography, spacing and shape tokens. Explain emphasis, text and numeric hierarchy, contrast and focus. Preserve the project's visual identity instead of introducing example colors, fonts or dimensions.
- **Components and states.** Name reusable controls, lists, dialogs and feedback patterns. Cover relevant default, hover, pressed, selected, focused, disabled, loading, empty, success and failure states. State how users dismiss, cancel, retry or recover.
- **Interaction and motion.** Explain what transitions communicate, when input is accepted and how interruption or reduced motion works. Avoid movement that obscures content, shifts controls or delays input.
- **Accessibility.** Check keyboard order, visible focus, touch targets, contrast, non-color cues and responsive text at supported sizes. Compare real screens before and after material changes.

For example, in a dense dashboard, compare the existing list, loading state and failed refresh at a narrow width. Check that the primary action stays reachable, long values remain distinguishable and recovery preserves the user's place.

Use existing components before adding a new surface. Identify project-specific anti-patterns, such as a decorative hero that displaces an operational task or an extra modal that hides the context needed for a decision.

## Games and interactive scenes

- **Readability in play.** Record art direction, scale, camera framing, occlusion and the cues that must remain visible under dense effects.
- **Control and timing.** Connect the player's input to anticipation, contact, feedback and recovery. State when the action can be interrupted. Use measured timing only when supported.
- **Feedback.** Describe how HUD, effects, sound and haptics distinguish relevant states. Note differences by input device and accessibility setting.

For example, if landing is the cue to act again, check a real landing at normal speed. Can the player recognize the moment with effects active and sound muted? A still frame alone cannot establish timing or sound.

## Command-line tools

Describe the path from help to success or recovery. Cover prompts, cancellation, progress and diagnostics. Point to the command contract for flags, output streams and exit codes.

Check representative terminal and automation transcripts. On failure, can a caller distinguish diagnostic text from data and identify a useful next step without an interactive prompt?

## APIs and SDKs

Show the shortest supported caller journey. Explain naming, defaults, compatibility and how callers discover the next step after an error. Link the existing schema or reference for signatures and wire formats.

Check an example consumer and its recovery path. A design preference alone cannot establish a new API guarantee.

## Content, assets and evidence

Use the project's voice, terminology and localization conventions. Make errors actionable and empty states specific. Record applicable brand, icon, image, video or audio usage, asset sources, attribution and licensing limits.

When Open Design is used, keep private `.od/` runtime data out of version control.

For each material change, point to the relevant comparison, input sequence, transcript or consumer example. Keep test commands in `AGENTS.md` and changing results with their existing evidence owner.

Preserve any project-maintained decision history without creating a routine change log.

## Structured tokens when applicable

When this file owns machine-readable design values, keep its project-defined YAML frontmatter at the top. Preserve metadata, unknown fields, aliases and comments. When tokens live in code, link their source directly.

For Open Design projects using `design-system-v1`, retain `name`, `version`, `od.schema`, `od.categories` and applicable token groups. Use supported project values only.

| Decision | Record when applicable |
| --- | --- |
| Color | Semantic roles for surfaces, text, focus, accent, success, warning and danger, with theme-specific contrasts |
| Typography | UI and monospace families, sizes, weights and hierarchy for labels, prose, code and figures |
| Layout | Spacing, radii, density and breakpoints that determine component behavior |
| Motion | Duration, easing, interruption and reduced-motion alternatives |

Omit unused categories and example values from new drafts. Leave existing metadata unchanged unless a specific token edit has been requested and approved.
