# Instagram event post assistant: requirements

## Purpose

Help a competitive downhill skateboarder consistently create engaging Instagram feed posts about races and events. The athlete should be able to provide photos and a few key details, then review and schedule a post that sounds authentic and recognizes the right people and sponsors.

## Intended workflow

1. Set up a reusable brand profile and save sponsor details.
2. Upload event photos and provide a few facts or rough notes.
3. Generate a draft caption and a proposed set of mentions, tags, location, and collaborators.
4. Review and edit the draft and resolve any missing or uncertain details.
5. Choose a publishing time and schedule the post, or complete any unsupported steps manually.

## Functional requirements

### Brand profile and defaults

- Save and edit the athlete's preferred voice, including tone, level of formality, humor, and competitive or reflective style.
- Save the athlete's story, values, and the themes they want associated with their brand.
- Save caption preferences, such as length, emoji use, hashtags, and preferred calls to action.
- Save phrases, claims, and marketing styles to avoid.
- Allow the athlete to provide example captions that do or do not sound like them.
- Apply these defaults when generating each post, while allowing event-specific overrides.

### Sponsors and contacts

- Maintain a reusable list of the athlete's sponsors, Instagram handles, and relevant mention requirements or commitments.
- Allow event-specific organizers, event sponsors, photographers, and other relevant accounts to be added or selected.
- Allow the athlete to choose which accounts to mention, tag in photos, or invite as collaborators for each post. These are distinct actions.
- Flag missing or uncertain handles for review. Do not invent handles or assume a sponsor belongs in every post.

### Event details and media

- Accept one or more photos for an event post and allow the athlete to review and order them.
- Capture the event name and allow entry of the location, date, result, and short free-form notes.
- Support downhill skateboarding details such as qualifying, race runs, track or weather conditions, memorable moments, and acknowledgments, when supplied.
- Keep the input lightweight: the athlete can use short notes rather than polished prose.
- Allow optional identification of the event's sponsors, organizers, photographers, and requested collaborators.

### Draft generation and review

- Generate an engaging caption based on the supplied facts and the saved brand profile.
- Include relevant acknowledgments and mentions based on the selected people and sponsors.
- Suggest suitable hashtags and, where useful, a call to action consistent with the brand profile.
- Suggest a photo order when useful, while leaving the final choice to the athlete.
- Show the caption, photo order, location, mentions, photo tags, collaborators, and intended publishing time for review.
- Allow the athlete to edit the caption and all proposed post details before scheduling.
- Flag missing or ambiguous information rather than inventing results, event details, claims, or handles.
- Clearly distinguish a caption mention, a photo tag, a location, and a collaborator invitation.

### Scheduling and publishing

- Let the athlete select a date and time for an approved post, with the time zone visible.
- Provide a way to see drafts and scheduled posts and their current status.
- Allow editing or rescheduling before publication where supported by the chosen publishing method.
- Report whether scheduling or publishing succeeded, failed, or requires a manual step.
- Preserve the draft and provide a clear next step if publication fails or an action is unsupported.
- Support a manual handoff to Instagram or Meta Business Suite if full automation is unavailable.

## Quality requirements

- **Authenticity:** Captions should reflect the athlete's saved voice and event notes, not generic marketing copy.
- **Accuracy:** Generated text must not present invented race results, experiences, sponsor obligations, or account handles as facts.
- **Low effort:** Creating a draft should require only photos and a small amount of event information; saved defaults should minimize repetition.
- **Control:** The athlete can inspect and change generated content before it is scheduled. The desired level of automation remains to be confirmed.
- **Privacy and security:** Protect account credentials and stored photos; use an authorized Instagram connection if direct publishing is implemented.

## Platform dependencies and constraints

- Meta Business Suite supports scheduling Instagram posts. A custom integration's support for the athlete's account type, publishing, multi-photo posts, location, photo tags, and collaborator invitations must be verified before committing to full automation.
- Collaborator invitations require the other account to accept. The solution must not represent an invitation as an accepted collaboration.
- Where a publishing method cannot perform an action, the solution should identify the manual step instead of implying it was completed.

## Open decisions

- Should this be a custom tool, a workflow built from existing tools, or a comparison of both?
- Is the Instagram account a creator, business, or personal account?
- Should every post require approval, or should the athlete be able to choose automatic publishing?
- What devices should the workflow support, and where should photos and drafts be stored?
- What budget, setup effort, and ongoing costs are acceptable?
- Which existing captions best represent the athlete's voice, and what sponsor commitments and handles should be saved?

## Initial scope

Focus first on photo-based event feed posts, reusable brand and sponsor defaults, draft generation, review, and a workable scheduling handoff. Direct publishing and the degree of automation depend on the selected approach and verified platform support. Stories, reels, analytics, and broader campaign planning are not yet defined requirements.
