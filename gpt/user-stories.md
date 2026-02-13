# User Stories — MVP (Frozen)

This document is the frozen, agreed-upon set of user stories for the MVP. It reflects all architectural decisions discussed so far, including AI-driven characters, user-driven keywords, safe destructive operations, and a fixed project structure.

---

## 1. Project & Storage

### US-1.1 — Create a project
As a writer, I want to create a new project so that I can start writing a novel.

**Acceptance criteria**
- Project is created in the default storage folder (`%APPDATA%/app-name`).
- A default **Volume 1** is automatically created.
- The project has a stable, immutable ID.

---

### US-1.2 — Open an existing project
As a writer, I want to open an existing project from disk so that I can continue my work.

**Acceptance criteria**
- Projects are discovered from the configured storage root.
- Volumes, chapters, keywords, characters, and derived data load correctly.

---

### US-1.3 — Change storage folder
As a writer, I want to change where projects are stored so that I can control my files.

**Acceptance criteria**
- Storage root can be changed from settings.
- The app warns about relinking or moving projects.
- Projects are reloaded from the new root.

---

## 2. Structure: Volumes & Chapters

### US-2.1 — Fixed hierarchy
As a writer, I want my novel to always be structured as volumes containing chapters so that the structure is predictable and extensible.

**Acceptance criteria**
- Every project always has at least one volume.
- Chapters always belong to exactly one volume.

---

### US-2.2 — Manage volumes
As a writer, I want to add, rename, reorder, and delete volumes so that I can organize multi-volume novels.

**Acceptance criteria**
- Volume order is explicit and stable.
- Deleting a volume requires handling its chapters (move or delete).

---

### US-2.3 — Manage chapters
As a writer, I want to create, rename, reorder, move, and delete chapters so that I can shape my narrative.

**Acceptance criteria**
- Chapter IDs are stable.
- Reordering chapters does not break references.
- Deleting a chapter removes all derived data from it.

---

## 3. Writing & Editing

### US-3.1 — Write chapters with WYSIWYG editor
As a writer, I want to write chapters in a clean WYSIWYG editor so that writing feels natural.

**Acceptance criteria**
- Supports paragraphs, headings, bold, and italic.
- Auto-save is enabled.
- Undo/redo is supported.

---

### US-3.2 — Edit past chapters safely
As a writer, I want to edit earlier chapters so that I can revise my story.

**Acceptance criteria**
- Editing marks the chapter as dirty.
- AI-derived data is invalidated for that chapter.
- Manual links (keywords) are preserved unless affected text is removed.

---

## 4. Characters & Aliases (AI-driven)

### US-4.1 — Automatic character detection
As a writer, I want characters to be detected automatically from my text so that I don’t have to manage them manually.

**Acceptance criteria**
- Characters appear without user creation.
- Characters can be provisional or confirmed.
- No silent duplication of characters occurs.

---

### US-4.2 — Alias detection
As a writer, I want alternate names and identities to be detected as aliases so that undercover or renamed characters are handled correctly.

**Acceptance criteria**
- Aliases are linked to canonical characters.
- Alias usage is chapter-aware.
- Aliases update as chapters are edited or deleted.

---

### US-4.3 — Character sheets
As a writer, I want to see a character sheet so that I can track appearances and aliases.

**Acceptance criteria**
- Lists appearances by chapter (latest first).
- Clicking an appearance navigates to the chapter.
- Shows aliases and character status (provisional / orphaned).

---

### US-4.4 — Chapter deletion impact on characters
As a writer, I want deleting a chapter to update characters correctly so that no ghost data remains.

**Acceptance criteria**
- Mentions from the deleted chapter are removed.
- Characters persist if mentioned elsewhere.
- Characters with zero mentions become orphaned.

---

## 5. Keywords (User-driven core feature)

### US-5.1 — Create keyword from selected text
As a writer, I want to create a keyword from selected text so that I can define concepts, lore, or references.

**Acceptance criteria**
- Keyword is created with minimal data (label + optional description).
- Selected text is highlighted and linked.
- Keyword has a stable ID.

---

### US-5.2 — Link existing keyword to text
As a writer, I want to link an existing keyword to selected text so that the same concept can appear with different phrasing.

**Acceptance criteria**
- Selected text becomes highlighted.
- Link references the keyword ID.
- Variant text may be stored as a reference text.

---

### US-5.3 — Browse and manage keywords
As a writer, I want to browse all keywords so that I can understand my story’s concepts.

**Acceptance criteria**
- Keyword list with search.
- Keyword detail shows description, reference texts, and linked chapters.

---

### US-5.4 — Keyword auto-suggestions
As a writer, I want the app to suggest keyword links so that I don’t miss references.

**Acceptance criteria**
- Suggestions match existing reference texts.
- Suggestions never auto-link.
- Suggestions are disposable and regenerable.

---

## 6. Destructive Operations & Safety

### US-6.1 — Delete a keyword safely
As a writer, I want to delete a keyword so that all its references are removed cleanly.

**Acceptance criteria**
- App shows all impacted chapters.
- App previews exact text ranges that will change.
- On confirmation:
  - The keyword is deleted.
  - All references to it are removed.

---

### US-6.2 — Delete a chapter safely
As a writer, I want to delete a chapter so that all derived references are cleaned up.

**Acceptance criteria**
- Character mentions from that chapter are removed.
- Keyword occurrences from that chapter are removed.
- Timeline events from that chapter are removed.
- No dangling references remain.

---

### US-6.3 — Future: merge/split keywords
As a writer (future), I want to merge or split keywords so that my concept model evolves.

**Acceptance criteria (future)**
- References can be repointed.
- Impact preview is shown before applying changes.
- No data loss occurs.

---

## 7. Timeline & Events

### US-7.1 — Automatic timeline extraction
As a writer, I want important events to be extracted automatically so that I can track story progression.

**Acceptance criteria**
- Events are chapter-scoped.
- Event order is inferred but flexible.
- Events update when chapters change or are deleted.

---

## 8. AI Assistant

### US-8.1 — Context-aware coherence checks
As a writer, I want to ask questions about story coherence so that I can catch inconsistencies.

**Acceptance criteria**
- AI uses only project story data.
- Knowledge is time-bounded by chapter.
- Character and keyword information is included as context.

---

## 9. Maintenance & Regeneration

### US-9.1 — Regenerate story data
As a writer, I want to regenerate AI-derived data so that I can recover from errors.

**Acceptance criteria**
- All derived data can be deleted and rebuilt.
- Manual data (keywords and their links) is preserved.

