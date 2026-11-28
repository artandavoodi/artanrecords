# Artanrecords

## Development Registration

Every major and minor development change must follow the canonical [Control Center development-registration policy](https://github.com/artandavoodi/control-center/blob/main/docs/development-registration.md). Commit in the owning repository; never copy code, tokens or vectors to register a change. Private repository history remains private until its authorized connector is available.

## Artist addresses and hosting boundary

Canonical artist addresses use `/{username}/`. Stable artist IDs and approval
records do not change. Registered `/artists/{id}/` and `/artists/{username}/`
addresses redirect to their canonical root address and stay out of the sitemap.
Root usernames must never overwrite an institutional route; the build rejects
collisions and publishes the reserved route list for the browser resolver.
Only the anonymous, published artist snapshot may resolve a public artist page.
Missing, hidden and unpublished profiles use the same shared not-found view.

GitHub Pages serves prebuilt profiles normally. Its custom-404 fallback can
render newly published profiles without rebuilding, but cannot change the HTTP
404 response to 200. Before broad artist onboarding, deploy a server-side route
resolver that returns 200 for published profiles, 404 for unavailable profiles,
503 for backend failures and permanent redirects for legacy addresses. Do not
describe the browser fallback as server rendering or complete SEO readiness.
The shared 404 CSS, graphic and shell are pinned from the public Neuroartan
owners through `tools/sync-foundation.mjs --not-found-only`.

## Brand export ownership

The approved Artanrecords symbol and wordmark exports are owned by
`docs/assets/brand/logo/` in this repository. Run `node tools/sync-brand.mjs`
to update the registered artist and Artan.live consumers, then run it with
`--check` to verify exact matches. Differing consumer artwork is preserved
outside the public repositories under `~/.codex/backups/artanrecords-brand/`
before replacement. Documentation and Studio use `tools/sync-surfaces.mjs`
and its checksum manifest; never hand-edit their mirrored brand exports.

## Partnership publication

Public partnership content is owned by `docs/assets/data/partnerships.json` and
rendered by `tools/site/partnerships.mjs`. Silver, Gold and Platinum describe
service scope, not artist quality or automatic acceptance. Percentage publication
remains disabled pending documented legal/accounting review; do not add working
percentages to public assets or infer agreement terms from a tier name.
Run `node tools/test-partnerships.mjs` after building. Studio accounts and private
profiles use the approved shared account identity. Private release submissions
and invited agreement signing have separate reviewed workflows; neither delivers
music or activates access on its own. Distributor delivery, financial reporting
and payouts remain unconnected.
The preferred-partnership intake field still requires coordinated Apps Script
configuration, sheet-header migration and a verified hosted submission before use.

## Implementation reference

Public browser regression runs all three Chromium views on Linux and all three
WebKit views on macOS, following Playwright's closest-to-Safari guidance:
https://playwright.dev/docs/browsers#webkit. Native wheel/snap assertions remain
enabled; Linux WebKit's unresponsive injected wheel is not treated as a Safari
result. The `browsers` check requires both browser families to succeed.

After each completed and verified requested iteration, commit and push the
website changes to GitHub. Keep unfinished work and hosted verification gates
open rather than treating a push as proof of end-to-end completion.

Palette priority begins with Primary 1 and Secondary 1. Additional registered
colors are accents, not replacements for that hierarchy. Process illustrations
remain JSON-owned, transparent and decorative; motion pauses offscreen and
respects reduced-motion preferences. Article-navigation disclosures start closed
on mobile/tablet and open on desktop; this does not change enquiry forms or FAQ
accordions into open-by-default content.

The modular foundation and local commands are documented in
[planning/architecture.md](planning/architecture.md).
Confirmed domain roles: artandavoodi.com is the artistic website; artan.live is
the broader public hub. Confirmed catalogue data takes precedence over the
historical working track names below; Salim includes Nari, Steady and House.
Public pages are generated from registered fragments and JSON, not hand-authored
individually. DNS and GitHub Pages configuration remain a separate launch step.

> **Official website and digital infrastructure for Artanrecords — releases, catalog, artists, archives, and label operations.**

**Domain:** `artanrecords.com`  
**Founder:** Artan Davoodi  
**Artist guidance:** `docs.artanrecords.com`  
**Artist platform:** `studio.artanrecords.com`

---

## About Artanrecords

**Artanrecords** is an independent record label and artist-services platform for selected artists, recordings and creative collaborations.

The project exists to establish a durable, independent structure for music releases, catalog management, artistic presentation, public communication, metadata, archives, distribution, collaborations, and the long-term preservation of the work.

It is not intended to function merely as a record-label website.

Artanrecords is being built as an evolving artistic infrastructure capable of supporting the complete lifecycle of a body of work:

**creation → documentation → release → distribution → communication → preservation**

The guiding principle is:

> **Build the infrastructure around the art without allowing the infrastructure to dictate the art.**

---

# Project Purpose

This repository is the primary technical home of **artanrecords.com**.

It should progressively support:

- Artanrecords identity and positioning
- official website infrastructure
- catalog management
- releases
- artists
- release metadata
- track metadata
- credits
- artwork
- distribution links
- press materials
- archives
- structured data
- search-engine discoverability
- public label information
- collaboration infrastructure
- deployment
- technical documentation
- long-term digital ownership
- future label operations

The repository should remain intentionally simple until additional architectural complexity becomes necessary.

---

# Strategic Position

Artanrecords functions as:

> **An independent label and shared release infrastructure for artists.**

Its responsibility is to administer agreed release services, present approved artists and recordings, and provide clear guidance. Artist websites are artist-owned destinations, not the identity of the label. Studio account and financial services remain subject to their documented activation gates.

The architecture should nevertheless be capable of expanding over time without requiring the foundation to be rebuilt.

Potential future functions may include:

- record label
- catalog archive
- release platform
- publishing and rights infrastructure
- licensing and synchronization
- collaboration platform
- artist development
- physical editions
- limited releases
- audiovisual projects
- live projects
- scores
- archival projects
- selected future artists

These capabilities should not be implemented merely because they are possible.

**Build the foundation first.**

---

# Identity

## Artanrecords

Artanrecords is the label and infrastructure identity.

**Official domain:**  
`artanrecords.com`

## Artan Davoodi

The primary public artist identity is:

**Artan Davoodi**

This spelling should remain consistent across:

- Artanrecords
- Spotify
- Apple Music
- TIDAL
- Deezer
- YouTube
- SoundBetter
- distributor metadata
- websites
- press
- structured data
- search engines
- releases
- credits

Do not unnecessarily fragment the artist identity between **Artan**, **Artan Davoudi**, **Artan Davoodi**, or other variations.

**Davoodi** is the correct surname spelling.

The legal name **Saeed Davoodi** remains separate from the artistic identity and should be used only where legally or administratively required.

---

# Domains

Two primary domains serve different purposes.

## `artan.live`

**Artist-first**

Represents Artan Davoodi directly:

- artist identity
- biography
- music
- selected works
- performances
- artistic news
- personal artistic presentation
- direct artist presence

## `artanrecords.com`

**Label / catalog / infrastructure-first**

Represents:

- Artanrecords
- releases
- catalog
- artists
- credits
- metadata
- archives
- press infrastructure
- release assets
- distribution links
- label information
- collaboration infrastructure
- future label operations

The two properties should be deeply connected without becoming redundant copies of each other.

---

# Contact Architecture

Current official Artanrecords email architecture:

### Founder / Direct

`davoodi@artanrecords.com`

## Shared interaction rules
Section snapping is desktop-only: wide viewport, fine pointer and hover.
Mobile/tablet views use natural scrolling. Public legal notice dates belong to
`docs/assets/data/pages.json`, not individual generated pages.

Used for direct communication with Artan Davoodi, selected professional relationships, strategic communication, and founder-level correspondence.

### General Contact

`contact@artanrecords.com`

Primary public gateway for:

- general inquiries
- business communication
- website inquiries
- organizational correspondence
- inquiries that do not belong to a specialized channel

### Collaboration

`collaborate@artanrecords.com`

Dedicated gateway for potential creative and professional collaborations, including:

- artists
- composers
- musicians
- producers
- performers
- filmmakers
- visual artists
- photographers
- designers
- interdisciplinary projects
- selected creative partnerships

The conceptual architecture is:

**davoodi@ → person**  
**contact@ → organization**  
**collaborate@ → opportunity**

Additional addresses should only be introduced when actual operational demand exists.

Potential future functions may justify addresses for:

- press
- licensing
- releases
- administration
- submissions

Avoid unnecessary mailbox proliferation.

---

# Artistic Philosophy

Artan Davoodi's current musical language centers on:

**Neoclassical / minimalist / cinematic composition**

The work favors restraint rather than spectacle.

Core qualities include:

- simplicity
- intimacy
- silence
- fragility
- impermanence
- memory
- solitude
- emotional restraint
- physical acoustic presence
- space between notes
- deliberate incompleteness
- organic imperfections

The music should not be reduced to generic *relaxing piano*, background music, or commercial cinematic music.

Its identity is fundamentally compositional and artistic.

A central principle is:

> **Say as much as possible with as little as necessary.**

Simplicity does not mean removing meaning.

It means removing what prevents the essential idea from being heard.

---

# Sonic Identity

The current production language favors:

- intimate felt and upright piano
- close acoustic presence
- restrained space
- dry recording characteristics
- mechanical piano artifacts
- hammer noise
- key releases
- damper and pedal sounds
- sympathetic resonance
- natural decay
- sparse voicing
- open intervals
- suspended harmonic states
- restrained dynamics
- deliberate imperfections
- silence as compositional structure

Mechanical artifacts are not automatically defects.

They may become part of the composition.

Silence is likewise not empty space.

It functions structurally.

Recordings should not automatically be polished toward generic cinematic perfection.

---

# Production Philosophy

The production hierarchy is:

**Composition → Performance → Recording Character → Production → Polish**

This hierarchy should not be reversed.

Technology exists to reveal the composition rather than become its identity.

The working environment has included:

- Logic Pro
- Kontakt 8
- felt piano instruments
- Casio CTK-3200 MIDI controller
- Behringer XENYX X2222USB
- acoustic and dynamic microphone recording
- guitar
- vocal recording

These tools are implementation details rather than components of the Artanrecords identity.

---

# Harmonic Language

The current compositional vocabulary may include:

- chromatic mediants
- modal borrowing
- minor subdominants
- Neapolitan relationships
- diminished tension
- half-cadential suspension
- open fifths
- omitted thirds
- added ninths
- major seventh tensions
- #11 colors
- unresolved harmonic movement
- avoidance of predictable tonic resolution

Theory remains subordinate to emotional architecture.

---

# Current Primary Project — Amber

**Amber** is the current primary artistic project.

It is conceived as a conceptual neoclassical / ambient piano cycle.

Current architecture:

### 01 — Ochre

Warmth, organic decay, materiality, earth before frost.

### 02 — Drift

Movement without anchoring, gradual cooling, emotional detachment.

### 03 — Brittle

**Key:** G minor

Fracture, exposed nerve, glass-like instability.

### 04 — Haze

**Key:** E-flat major

Mist, diffusion, obscured contours, watercolor-like harmonic bleeding.

### 05 — Frost

**Key:** C minor

Crystalline stasis, rime, immobility, cold resolution without conventional comfort.

### 06 — Coda / Concluding Resolution

The closing movement of the conceptual cycle.

The album moves from:

**warmth → materiality → movement → fracture → diffusion → frost → resolution**

---

# Compositional Architecture

Individual works may be structured through chapters rather than conventional verse/chorus forms.

A typical architecture can include:

### Chapter I
Prelude / opening / atmosphere

### Chapter II
Development / motion

### Chapter III
Crest / emotional or dynamic expansion

### Chapter IV
Bridge / dissolution / suspension

### Chapter V
Postlude / decay

Composition documentation may contain:

- Chapter Name
- Chapter Feeling Title
- Chapter Feeling
- Arrangement Role
- progression count
- harmonic progression
- rests
- breaths
- performance intention

Structural performance notation may include:

`[Micro Rest]`

`[Rest / Held Breath]`

`[Grand Pause / Caesura / Tempo Arrest]`

`[Let Ring]`

Detailed composition and production remain separate from the technical responsibility of this repository, but their architecture informs release presentation, liner information, archival metadata, and catalog structure.

---

# Catalog Context

## Salim

**Salim** is an important previous work connected to Artan Davoodi's father.

Its public narrative centers on:

- memory
- absence
- love
- inheritance
- traces left behind

The personal origin of the record is fundamental to its meaning and should not be reduced to marketing language.

Known track context includes:

1. Vahed
2. River
3. I'll Come Back Endlessly
4. Steady Hands
5. House of Warmth
6. Silent
7. Return

## Gone

A previous release titled **Gone** also forms part of the catalog.

A historical metadata/final-mix issue associated with the release has been resolved and should not be treated as an active operational problem.

---

# Release Data Architecture

Releases should eventually exist as structured data rather than manually duplicated page content.

A release record should be capable of representing:

- release title
- artist
- release type
- artwork
- release date
- catalog number
- UPC
- ISRC
- track listing
- composers
- performers
- production credits
- recording credits
- mastering credits
- copyright
- publishing
- liner notes
- lyrics where applicable
- platform URLs
- distributor information
- press assets
- release description
- artwork credits

Missing information must never be invented.

Unknown metadata should remain explicitly unknown until verified.

The release data model should eventually allow website pages, structured data, archives, press resources, and other systems to derive information from the same authoritative source.

---

# Public Artist Positioning

A working description of the artistic identity is:

> **Artan Davoodi is a composer and producer working across neoclassical, minimalist, and cinematic music. His work is rooted in simplicity, intimate sound, restrained textures, silence, and emotional space.**

This should be treated as positioning rather than immutable copy.

Platform-specific language should adapt naturally while preserving the underlying identity.

Public communication should remain:

- concise
- composed
- mature
- artist-led
- direct
- understated
- intentional

Avoid:

- exaggerated self-promotion
- generic artist clichés
- empty superlatives
- artificial mystery
- corporate jargon
- desperate promotional language
- unnecessary explanations

The work should speak with confidence without loudly announcing its importance.

---

# Artistic Background

Music was present from childhood.

Artan's father was a professional musician and producer, creating an early connection between music, recording, and everyday life.

Early experimentation included violin and keyboard.

During adolescence in Iran, music files were exchanged between mobile phones using infrared technology before streaming became commonplace.

Early creative experimentation also included:

- keyboard beats
- lyric writing
- mobile-phone vocal recording
- experimentation with acoustic spaces

Before knowing the technical concept of reverb, Artan discovered that recording inside a bathroom changed the spatial character of his voice and intentionally used the room as part of the recording.

The underlying principle remains relevant:

> **Use available space, texture, and limitations as part of the music.**

---

# Artistic References

Important established references include:

## Pink Floyd

Particularly:

- *Wish You Were Here*
- *The Division Bell*

Relevant qualities include:

- emotional simplicity
- conceptual depth
- mature lyricism
- rich arrangements without unnecessary complexity
- David Gilmour's guitar language

## Manchester Orchestra

**The Valley of Vision**

Relevant qualities include:

- intimate sound
- human songwriting
- conceptual simplicity
- emotional directness

## Joep Beving

**A Heartfelt Silence** from *Prehension*

Relevant qualities include:

- minimal piano
- restraint
- carefully placed notes
- emotional weight
- stillness
- simplicity

These references provide artistic context and should never position Artan Davoodi as an imitation of another artist.

---

# Live Performance

An established career milestone is Artan's first professional performance in Denmark.

He performed Pink Floyd's **Mother** with a professional/full band.

The experience subsequently contributed to another performance opportunity.

Returning to live performance remains part of the longer-term artistic direction.

---

# Forward Direction

Long-term artistic ambitions include:

- completing increasingly coherent bodies of work
- returning to live performance
- collaborating with like-minded artists
- simplifying the artistic process
- developing independent artistic infrastructure
- maintaining ownership and coherence around the work
- creating music where meaning survives without unnecessary ornamentation
- allowing Artanrecords eventually to support aligned collaborations and artistic work

Artanrecords should not prematurely become a conventional multi-artist commercial label.

The foundation comes first.

---

# Website Principles

The Artanrecords website should be:

- minimal
- fast
- accessible
- responsive
- semantically structured
- search-engine discoverable
- metadata-rich
- maintainable
- visually restrained
- technically durable

Aesthetic minimalism must never come at the expense of machine readability.

Important public content should not depend exclusively on client-side JavaScript where doing so would compromise indexing, accessibility, linkability, or resilience.

Appropriate static generation, server rendering, or equivalent indexable architecture should be preferred for essential public information.

---

# SEO & Discoverability

The website should support:

- unique page titles
- meta descriptions
- canonical URLs
- Open Graph metadata
- social previews
- structured data
- sitemap
- robots configuration
- accessible heading hierarchy
- semantic links
- artist schema
- music/release schema where appropriate
- image metadata
- durable URLs

Artanrecords should contribute to a coherent searchable entity surrounding:

**Artan Davoodi**

Search engines should be able to understand relationships between:

- Artan Davoodi
- Artanrecords
- `artan.live`
- `artanrecords.com`
- albums
- tracks
- streaming profiles
- official social profiles
- press references

Consistent naming and structured metadata should reinforce these relationships.

Avoid keyword stuffing and low-quality SEO tactics.

---

# Website Information Architecture

The final information architecture should be determined deliberately before unnecessary implementation.

Potential core areas include:

- Home
- Releases
- Catalog
- Artists
- About
- Archive
- Contact

Additional sections should exist only where content and operational requirements justify them.

Possible future areas include:

- Press
- Licensing
- Collaborations
- Live
- Scores
- Projects

Navigation should remain restrained.

---

# Repository Philosophy

This repository should remain the primary maintainable codebase for the Artanrecords website unless technical scale later justifies separation.

Do not create multiple repositories simply for organizational appearance.

Repository responsibilities may eventually distinguish between:

- production website
- reusable components
- design system
- content/data
- deployment infrastructure
- documentation

Initially, these concerns may coexist within a well-structured repository.

The architecture should remain understandable to a future developer without requiring access to historical conversations.

---

# Repository Governance

Maintain:

- clear README documentation
- version control
- environment documentation
- deployment documentation
- domain/DNS documentation
- metadata conventions
- release-data schema
- predictable asset organization
- backup strategy
- dependency documentation
- production/staging separation when required

No critical operational knowledge should exist exclusively inside private conversations.

Important architectural decisions should eventually be documented in the repository.

---

# Technical Architecture Principles

The technical implementation should prioritize:

### Durability

Avoid unnecessary dependence on fragile services or short-lived technical trends.

### Portability

Content, metadata, and catalog information should remain exportable and transferable.

### Performance

Pages should remain lightweight and fast.

### Accessibility

Semantic HTML, keyboard navigation, readable contrast, alternative text, and appropriate document hierarchy should be fundamental.

### Progressive Enhancement

Core information should remain accessible independently of unnecessary JavaScript behavior.

### Maintainability

Prefer straightforward systems over unnecessary abstraction.

### Ownership

Artanrecords should retain control of its domain, code, catalog data, metadata, assets, and archival information wherever practical.

---

# Visual Identity

The visual system should emerge from the same principles as the music:

- restraint
- space
- materiality
- silence
- texture
- imperfection
- reduction
- precision

Avoid generic aesthetics associated with:

- corporate entertainment companies
- streaming startups
- EDM labels
- generic luxury record labels
- trend-driven creative agencies

Artanrecords should feel like an **artistic institution before it feels like a commercial brand**.

Individual releases should be allowed to develop their own visual worlds rather than being forced into an excessively rigid master template.

---

# Content Philosophy

Content exists to extend the work rather than manufacture constant visibility.

Appropriate material may include:

- finished releases
- performance fragments
- studio/process material
- composition fragments
- release imagery
- notation
- manuscripts
- acoustic details
- short artistic observations
- archival material
- live material

Not every production moment needs to become content.

The private space necessary to create meaningful work should remain protected.

---

# Social Media Strategy

A broader music-focused social presence can develop after the music and release infrastructure are ready.

Instagram is expected to be an important channel.

The sequence should remain:

**work → release infrastructure → release → communication → sustained presence**

rather than:

**content → content → content → unfinished work**

Music remains the priority.

---

# YouTube

The official YouTube presence should function as a home for:

- original music
- releases
- performances
- evolving artistic work

The primary identity is not **content creator**.

It is:

**composer / artist**

Video strategy should support the music rather than force music into algorithmic content conventions.

---

# Distribution & Platforms

Current or established platform infrastructure has included:

- Spotify
- Apple Music
- Deezer
- TIDAL
- YouTube
- SoundBetter
- DistroKid

**DistroKid** has been used for distribution.

Artist identity consolidation remains important across all services.

Platform biographies and descriptions should remain consistent in identity while adapting naturally to the conventions of each platform rather than being duplicated word-for-word.

---

# Public Relations

Artanrecords should maintain authoritative facts and infrastructure from which communication materials can be produced.

Public-relations work may include:

- announcements
- artist statements
- press releases
- editorial pitches
- biographies
- release descriptions
- EPK materials
- platform copy
- website copy
- media responses
- public corrections
- catalog narratives

Communication strategy remains distinct from the technical infrastructure of this repository.

---

# Release Communication

Do not over-explain music.

A release campaign should provide enough context to open a door without prescribing what a listener is supposed to feel.

Prefer:

**image → idea → invitation**

over:

**marketing claim → explanation → sales language**

Ambiguity is part of the artistic work and should be preserved.

---

# Communication Principles

External communication should generally remain:

- concise
- decisive
- composed
- professional
- clear
- appropriately confident
- free from unnecessary deference
- free from inflated corporate language

Artan should communicate as the owner of his work.

Confidence should not become hostility or artificial dominance.

Communication should always remain appropriate to its recipient and context.

---

# Archival Strategy

Artanrecords should progressively become the authoritative archive of Artan Davoodi's music.

Preserve:

- masters
- meaningful alternate masters
- artwork
- metadata
- credits
- project documentation
- release dates
- ISRC information
- UPC information
- press materials
- photographs
- videos
- liner notes
- source recordings where appropriate
- significant versions

The archive should make it possible to reconstruct the complete history of a release years or decades later.

---

# Source of Truth

Artanrecords should progressively become the authoritative source for:

- label identity
- catalog
- releases
- credits
- official metadata
- release assets
- public label information
- archival records

Composition and production documentation may remain within dedicated music-production systems.

Public communication may be developed separately.

When information crosses systems, the latest **confirmed** information should be preserved.

Never silently overwrite established facts.

---

# Strategic Priorities

The current hierarchy is:

### 1. Music

Complete the artistic work.

### 2. Amber

Amber is the current primary music project.

### 3. Release Infrastructure

Build a reliable permanent home for finished work.

### 4. Identity Consistency

Maintain **Artan Davoodi** coherently across platforms.

### 5. Catalog Integrity

Keep metadata, credits, artwork, releases, and archives accurate.

### 6. Public Communication

Communicate finished work with restraint and precision.

### 7. Discoverability

Ensure the work can be found and correctly understood online.

### 8. Expansion

Broader label functions should develop only after the foundation works reliably.

---

# Decision Framework

Before implementing a new feature, page, campaign, service, repository, account, integration, or workflow, ask:

1. Does this serve the music?
2. Does it strengthen ownership or independence?
3. Does it make the catalog more durable?
4. Does it improve discoverability or accessibility?
5. Does it reduce future operational friction?
6. Does it preserve the artistic identity?
7. Is it actually necessary now?

If not:

**defer it.**

---

# Development Workflow

Strategic planning may consider the complete architecture.

Implementation should proceed:

> **One meaningful step at a time.**

Do not make assumptions about:

- framework
- hosting
- deployment
- DNS
- repository state
- package manager
- CMS
- database
- development environment
- infrastructure provider

Verify the actual environment before making implementation decisions.

---

# Initial Development Roadmap

The first development phase follows:

**Identity**

↓

**Information Architecture**

↓

**Repository**

↓

**Technical Architecture**

↓

**Domain / Deployment**

↓

**Core Website**

↓

**Catalog System**

↓

**Release Infrastructure**

↓

**SEO / Structured Data**

↓

**Public Launch**

Do not rush into visual implementation before the information architecture and technical ownership model are clear.

> **The website should be beautiful because its structure is clear—not beautiful at the expense of structure.**

---

# Long-Term Vision

Artanrecords should become more than a domain, repository, website, or logo.

It should become the durable structure through which the work survives:

**music, masters, releases, identity, history, collaborations, performances, and whatever comes next.**

Technology will change.

Streaming platforms will change.

Distributors may change.

Social networks may disappear.

The underlying catalog and artistic identity should remain:

**owned, organized, portable, discoverable, and intact.**

That is the strategic reason **Artanrecords** exists.

---

## Artanrecords

**Official website and digital infrastructure for Artanrecords — releases, catalog, artists, archives, and label operations.**

`artanrecords.com`

**Contact**  
`contact@artanrecords.com`

**Collaborations**  
`collaborate@artanrecords.com`

**Founder**  
Artan Davoodi  
`davoodi@artanrecords.com`
