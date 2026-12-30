# AI MUSIC STUDIO
## Complete Product Blueprint, Requirements & Development Roadmap

**Document type:** Product Requirements Document (PRD) + Technical Specification  
**Project status:** Planning / Initial Development  
**Working name:** Raspberry  
**Product category:** AI-powered music production, creation and learning platform  
**Primary inspiration:** BandLab, with additional AI-powered music analysis and educational capabilities.

---

# 1. PROJECT OVERVIEW

## 1.1 The Idea

The goal is to develop a modern, web-based music creation and learning platform that combines traditional digital audio workstation (DAW) functionality with artificial intelligence.

The platform should allow users to:

- Create original music from scratch.
- Record themselves singing, humming or playing instruments.
- Write lyrics and compose melodies.
- Upload existing audio recordings and analyse them.
- Understand the instruments, notes, chords and musical structures used in songs.
- Visualise music through interactive piano keyboards, guitar fretboards and other instrument representations.
- Receive AI-powered recommendations for lyrics, melodies, chords, beats and arrangements.
- Save, organise and manage music projects.
- Collaborate with other musicians in the future.

The overall experience should feel like an accessible online music studio, inspired by BandLab's music creation and collaboration environment, but with AI deeply integrated into the creative process.

## 1.2 Product Vision

Build an all-in-one platform where someone with little musical knowledge can start creating music, while experienced musicians can use AI to accelerate their songwriting and production workflow.

The platform should serve two primary purposes:

1. **Music creation:** Help people write, record, arrange and produce music.
2. **Music learning and analysis:** Help people understand how music is composed, which notes are being played, what instruments are involved and how different musical elements work together.

The platform should not be limited to being an AI chatbot or an audio player. It should be an interactive music workspace.

---

# 2. TARGET USERS

The platform should accommodate different types of users.

### 2.1 Beginners

People who want to learn music, understand instruments, experiment with melodies and create their first songs.

### 2.2 Songwriters

People who write lyrics, sing melodies, record voice notes and want assistance with composing complete songs.

### 2.3 Musicians

Guitarists, pianists, vocalists, drummers and other instrumentalists who want to record, analyse and organise their compositions.

### 2.4 Music Producers

People interested in arranging tracks, layering instruments, working with beats, analysing recordings and creating compositions.

---

# 3. CORE PRODUCT MODULES

The application will initially consist of six major modules.

## MODULE 1: USER AUTHENTICATION AND ACCOUNT MANAGEMENT

A complete authentication and user-management system.

### Features

- User registration.
- Email and password authentication.
- Email verification.
- Login and logout.
- Forgot password.
- Password reset through email.
- Secure password hashing.
- JWT-based authentication.
- Refresh token management.
- User profile management.
- Profile picture upload.
- User preferences and settings.
- Protected routes.
- Role-based access control.
- Account deletion.

### Future additions

- Google OAuth.
- Social profiles.
- Public musician profiles.
- Subscription management.

---

## MODULE 2: DASHBOARD AND MUSIC LIBRARY

The dashboard should act as the user's personal music workspace.

### Dashboard features

- Welcome section.
- Recently opened projects.
- Create new project button.
- Upload audio button.
- Search projects.
- Filter projects by type.
- Favourite projects.
- Project creation dates.
- Last modified dates.
- Project thumbnails.
- Project status.

### Project categories

- Original compositions.
- Imported audio.
- Songwriting drafts.
- Instrument practice.
- Collaborative projects.

### Project management

Users should be able to:

- Create projects.
- Rename projects.
- Delete projects.
- Duplicate projects.
- Archive projects.
- Open and edit projects.
- Save project versions.
- Organise projects into folders.

Each project should have a unique identifier and belong to a particular user.

---

## MODULE 3: MUSIC CREATION STUDIO

This is the primary workspace of the application.

The interface should take inspiration from BandLab's online music production environment.

The goal is to create a browser-based DAW where users can record, arrange, edit and combine multiple musical elements.

### 3.1 Studio Interface

The studio should contain:

**Top navigation:**
- Project name.
- Save button.
- Undo and redo.
- Playback controls.
- Tempo/BPM.
- Time signature.
- Export option.

**Left panel:**
- Instrument selection.
- Audio tracks.
- MIDI tracks.
- Loops and samples.
- Project assets.

**Central workspace:**
- Multitrack timeline.
- Audio waveforms.
- MIDI clips.
- Piano roll.
- Recording regions.
- Track arrangement.

**Right panel:**
- AI music assistant.
- Lyrics suggestions.
- Chord recommendations.
- Melody recommendations.
- Track properties.

### 3.2 Audio Recording

Users should be able to record directly through their browser.

Recording sources:

- Microphone.
- Guitar through an audio input interface.
- Other connected instruments.
- Uploaded recordings.

Features:

- Start and stop recording.
- Pause and resume.
- Playback.
- Recording history.
- Audio waveform generation.
- Multiple recording takes.
- Track naming.
- Track muting.
- Track solo.
- Volume adjustment.
- Basic trimming.

The application should request microphone permission explicitly.

### 3.3 Multitrack Editing

Users should be able to create multiple tracks inside one project.

Examples:

- Vocal track.
- Guitar track.
- Piano track.
- Bass track.
- Drum track.

Each track should have:

- Track name.
- Instrument type.
- Audio or MIDI content.
- Volume.
- Mute and solo.
- Timeline position.
- Track-specific settings.

### 3.4 Virtual Instruments

The platform should eventually provide virtual instruments.

Initial instruments:

- Piano.
- Guitar.
- Bass.
- Drums.

The piano should be playable through a mouse, keyboard or MIDI controller where supported.

The application should support MIDI-based note input and playback.

### 3.5 Piano Roll

An interactive piano roll is an important component.

Features:

- Vertical piano keyboard.
- Horizontal timeline.
- Musical note blocks.
- Note placement.
- Note deletion.
- Note duration adjustment.
- Note movement.
- Velocity adjustment.
- Playback synchronisation.
- Grid snapping.
- MIDI import and export.

Notes should display their musical names, such as C4, D4, E4 and F4.

### 3.6 Guitar Interface

Provide an interactive guitar fretboard.

Features:

- Six-string fretboard.
- Highlight selected notes.
- Display note names.
- Display chord shapes.
- Show string and fret positions.
- Guitar tuning configuration.
- Playback synchronisation.
- Chord diagrams.

---

## MODULE 4: AI SONGWRITING ASSISTANT

The AI assistant should act as a creative collaborator.

It should understand the current project context and help users develop their compositions.

### 4.1 Lyrics Assistance

Users should be able to:

- Generate lyrics from a theme.
- Continue existing lyrics.
- Suggest alternative lines.
- Rewrite lyrics.
- Improve rhyming.
- Suggest verses.
- Generate choruses.
- Generate bridges.
- Change the mood of lyrics.
- Maintain a particular writing style.

Example:

User enters:

"I want to write a song about missing someone who moved away."

AI provides:

- Three possible opening lines.
- A suggested verse.
- A chorus.
- Possible rhyming alternatives.

### 4.2 Melody Recommendations

AI should recommend:

- Possible melody directions.
- Musical note sequences.
- Chord progressions.
- Suitable scales.
- Key signatures.
- Melody variations.

Recommendations should ideally be represented as editable MIDI or structured note events, not just text.

### 4.3 Beat and Arrangement Suggestions

AI should recommend:

- BPM.
- Time signature.
- Drum patterns.
- Basslines.
- Instrument combinations.
- Musical arrangements.
- Intro, verse, chorus and bridge structures.

### 4.4 Context-Aware AI

The assistant should eventually be able to inspect the current project.

For example:

User:

"I have a guitar recording and a verse. What should I add?"

AI:

- Analyses the existing recording.
- Identifies possible chords and tempo.
- Suggests suitable bass and percussion.
- Recommends a chorus structure.
- Provides musical suggestions that can be added to the project.

All AI suggestions should be optional and editable by the user.

---

## MODULE 5: AUDIO UPLOAD AND MUSIC ANALYSIS

This module allows users to upload existing audio and understand its musical composition.

### 5.1 Supported Input

Initial support:

- MP3.
- WAV.
- M4A.
- Other formats supported by the processing pipeline.

Future support:

- Official YouTube integrations.
- Spotify metadata and permitted previews.
- MIDI files.
- Other supported audio sources.

Important: Spotify and YouTube links must respect platform APIs, licensing and content-access restrictions. A URL alone should not be treated as permission to download or analyse protected audio.

### 5.2 Audio Analysis

After uploading a recording, the system should process it and attempt to extract:

- Duration.
- BPM.
- Musical key.
- Time signature, where detectable.
- Lyrics.
- Vocal sections.
- Chord progression.
- Musical notes.
- Instrument information.
- Audio waveform.

Analysis results should include confidence scores where appropriate.

### 5.3 Instrument Separation

An advanced feature that allows users to separate an audio recording into individual stems.

Possible stems:

- Vocals.
- Drums.
- Bass.
- Guitar.
- Piano.
- Other instruments.

The user should be able to select an individual stem and listen to it separately.

The separated stems should also be available as tracks in the music studio.

### 5.4 Song Analysis Workspace

After processing, the user should receive an interactive page containing:

- Original audio player.
- Waveform.
- Lyrics with timestamps.
- Detected chords.
- Musical key and BPM.
- Instrument selection.
- Individual instrument tracks.
- Piano visualisation.
- Guitar fretboard visualisation.
- AI recommendations.

---

## MODULE 6: INTERACTIVE MUSIC VISUALISATION AND LEARNING

One of the major differentiating features.

The application should not only tell users what notes are being played. It should show them visually.

### 6.1 Piano Visualisation

When a piano performance or suitable audio-to-MIDI transcription is available:

- Display a virtual piano.
- Highlight keys when notes are played.
- Show falling notes.
- Display musical note names.
- Synchronise the animation with playback.
- Allow slow playback.
- Allow looping of selected sections.
- Show chords.
- Display the musical timeline.

### 6.2 Guitar Visualisation

- Interactive guitar fretboard.
- Highlight detected strings and frets.
- Show note names.
- Display chords.
- Show note progression over time.
- Allow playback synchronisation.
- Allow individual sections to be repeated.

### 6.3 Drum Visualisation

- Beat grid.
- Kick and snare representation.
- Hi-hat patterns.
- Drum sequence timeline.
- BPM synchronisation.

### 6.4 Bass Visualisation

- Display detected bass notes.
- Show musical note names.
- Display note duration.
- Visualise bassline progression.

### 6.5 Educational Features

Users should eventually be able to:

- Learn individual notes.
- Understand chords.
- Learn scales.
- Practise musical sequences.
- Slow down difficult sections.
- Repeat individual musical sections.
- Compare their playing with a reference sequence.

Important distinction: Audio-to-MIDI transcription should be treated as an approximation, especially for complex polyphonic recordings. The interface should let users correct detected notes.

---

# 4. PROJECT WORKFLOWS

## Workflow A: Creating Music From Scratch

1. User logs in.
2. Opens the dashboard.
3. Selects Create New Project.
4. Chooses a blank music project.
5. Opens the music studio.
6. Starts recording or creates a new instrument track.
7. Writes lyrics or records vocals.
8. AI analyses the recording.
9. Musical notes and possible chords are generated.
10. AI recommends lyrics, beats and arrangements.
11. User adds or modifies musical elements.
12. User saves the project.
13. User can return later and continue editing.

## Workflow B: Uploading and Analysing Music

1. User opens the Analyse section.
2. Uploads an audio file.
3. Backend stores the file.
4. A processing job is created.
5. Python AI service analyses the recording.
6. Results are stored in MongoDB.
7. Frontend receives processing updates.
8. An interactive analysis page is generated.
9. User explores instruments, notes, lyrics and chords.
10. User can import suitable results into the music studio.

## Workflow C: Learning an Instrument Through an Existing Song

1. User uploads a song.
2. Selects an instrument.
3. System attempts to isolate the selected instrument.
4. System generates a note or MIDI representation.
5. User opens the instrument visualisation.
6. Notes are highlighted in synchronisation with playback.
7. User slows down the recording.
8. User practises the sequence.

---

# 5. TECHNICAL ARCHITECTURE

The project will use a hybrid architecture.

The primary application will be built using MERN, while Python will handle specialised audio and AI processing.

## 5.1 Frontend

**Technologies:**

- React.js.
- Vite.
- Tailwind CSS.
- React Router.
- Zustand or Redux Toolkit.
- Socket.IO Client.
- Web Audio API.
- HTML Canvas / SVG.
- WaveSurfer.js or equivalent for waveform rendering.
- A suitable MIDI/piano-roll rendering library or custom components.

Responsibilities:

- User interface.
- Authentication flows.
- Dashboard.
- Music studio.
- Audio playback and recording.
- Piano roll and fretboard.
- AI assistant interface.
- Real-time processing updates.

## 5.2 Backend

**Technologies:**

- Node.js.
- Express.js.
- MongoDB.
- Mongoose.
- JWT.
- bcrypt.
- Socket.IO.
- Multer.
- Redis and BullMQ for background jobs, when introduced.
- Resend or another transactional email provider.

Responsibilities:

- Authentication.
- Authorisation.
- User management.
- Project management.
- Audio upload orchestration.
- Database operations.
- AI service communication.
- Job management.
- WebSocket events.
- Security and validation.

## 5.3 AI Service

**Technologies:**

- Python.
- FastAPI.
- Librosa.
- Whisper or compatible transcription service.
- Basic Pitch for audio-to-MIDI.
- Demucs for source separation.
- Music21 for music theory operations.
- An LLM API for songwriting assistance.

Responsibilities:

- Audio processing.
- Pitch extraction.
- BPM detection.
- Chord estimation.
- Audio transcription.
- Audio-to-MIDI conversion.
- Source separation.
- Music analysis.
- AI recommendations.

The Python service should expose internal APIs consumed by the Express backend.

## 5.4 Database

MongoDB with Mongoose.

Initial collections:

### Users

- _id
- name
- email
- passwordHash
- profilePicture
- role
- emailVerified
- createdAt
- updatedAt

### Projects

- _id
- userId
- title
- description
- projectType
- status
- coverImage
- settings
- createdAt
- updatedAt

### Tracks

- _id
- projectId
- trackName
- instrumentType
- trackType
- audioUrl
- midiData
- volume
- muted
- solo
- position

### Recordings

- _id
- userId
- projectId
- fileUrl
- fileName
- duration
- fileSize
- mimeType
- status
- createdAt

### Analyses

- _id
- recordingId
- bpm
- musicalKey
- timeSignature
- lyrics
- chords
- notes
- instruments
- confidence
- processingStatus

### Jobs

- _id
- userId
- recordingId
- jobType
- status
- progress
- error
- createdAt
- completedAt

### ProjectVersions

- _id
- projectId
- versionNumber
- projectSnapshot
- createdAt

### Collaborations (future)

- _id
- projectId
- userId
- permission
- invitedAt

Large audio files must be stored in object storage rather than directly in MongoDB. MongoDB should hold metadata and storage references.

---

# 6. API STRUCTURE

Base URL:

`/api/v1`

## Authentication

- POST /auth/register
- POST /auth/login
- POST /auth/logout
- GET /auth/me
- POST /auth/refresh
- POST /auth/verify-email
- POST /auth/forgot-password
- POST /auth/reset-password

## Projects

- GET /projects
- POST /projects
- GET /projects/:id
- PATCH /projects/:id
- DELETE /projects/:id
- POST /projects/:id/duplicate

## Tracks

- GET /projects/:id/tracks
- POST /projects/:id/tracks
- PATCH /tracks/:id
- DELETE /tracks/:id

## Recordings

- POST /recordings/upload
- GET /recordings
- GET /recordings/:id
- DELETE /recordings/:id

## Analysis

- POST /analysis/:recordingId
- GET /analysis/:jobId
- GET /analysis/:recordingId/results

## AI Assistant

- POST /ai/lyrics
- POST /ai/chords
- POST /ai/melody
- POST /ai/arrangement
- POST /ai/chat

The API must validate inputs, authenticate protected requests and verify resource ownership.

---

# 7. REAL-TIME COMMUNICATION

Socket.IO will be used for real-time communication.

Potential events:

- recording:started
- recording:stopped
- analysis:started
- analysis:progress
- analysis:completed
- analysis:failed
- project:updated
- track:updated

The first implementation should focus on audio-processing progress notifications.

Future collaboration features can use WebSockets for shared editing and presence.

Real-time collaboration will require additional conflict handling and synchronisation logic.

---

# 8. USER INTERFACE AND DESIGN DIRECTION

## 8.1 Overall Aesthetic

The application should have a modern, premium music-production interface.

Design inspiration:

- BandLab's music creation environment.
- Modern DAWs.
- Professional audio editing software.
- Contemporary SaaS dashboards.

The application should feel creative, immersive and professional.

### Design principles

- Dark-themed studio interface.
- Clean typography.
- Minimal unnecessary clutter.
- Clear visual hierarchy.
- Smooth transitions.
- Responsive layouts.
- Visually distinct audio and MIDI tracks.
- Accessible controls.

### Main navigation

1. Home.
2. My Studio.
3. Create.
4. Analyse.
5. AI Assistant.
6. Library.
7. Profile and Settings.

### Main screens

- Landing page.
- Registration.
- Login.
- Dashboard.
- Music project library.
- Music studio.
- Audio upload page.
- Analysis workspace.
- Instrument visualisation.
- AI assistant.
- User profile.
- Settings.

---

# 9. DEVELOPMENT ROADMAP

Development should happen incrementally.

Do not attempt to implement all AI and music-production features simultaneously.

## PHASE 1 — Application Foundation

Priority: Critical.

- Set up repository.
- Configure React and Vite.
- Configure Express.
- Connect MongoDB.
- Configure environment variables.
- Establish project structure.
- Implement basic API error handling.
- Build initial UI layout.

## PHASE 2 — Authentication

Priority: Critical.

- User model.
- Registration.
- Password hashing.
- Login.
- JWT authentication.
- Refresh token handling.
- Authentication middleware.
- Protected routes.
- Email verification.
- Password reset.

## PHASE 3 — Dashboard and Project Management

Priority: Critical.

- Dashboard.
- Project creation.
- Project listing.
- Project editing.
- Project deletion.
- Project ownership.
- Project persistence.
- Basic project workspace.

## PHASE 4 — Audio Upload and Playback

Priority: High.

- File uploads.
- Audio storage.
- Audio playback.
- Waveform generation.
- Basic audio controls.
- Track creation.
- Track management.

## PHASE 5 — Basic Music Studio

Priority: High.

- Multitrack timeline.
- Track controls.
- Piano keyboard.
- Basic piano roll.
- MIDI note input.
- Note playback.
- Basic guitar fretboard.
- Project saving.

Initially, use manually created or imported MIDI data to develop visualisations.

## PHASE 6 — Audio Analysis

Priority: High.

- Python FastAPI service.
- Audio processing pipeline.
- BPM detection.
- Pitch detection.
- Transcription.
- Chord estimation.
- Basic audio-to-MIDI.
- Processing jobs.
- Real-time progress notifications.

## PHASE 7 — AI Assistant

Priority: High.

- LLM integration.
- Lyrics generation.
- Lyrics continuation.
- Rhyme suggestions.
- Chord suggestions.
- Melody recommendations.
- Context-aware project assistance.

## PHASE 8 — Advanced Music Features

Priority: Medium.

- Source separation.
- Instrument-specific analysis.
- Advanced piano roll.
- Advanced guitar visualisation.
- Drum patterns.
- Basslines.
- MIDI export.
- Audio export and mixing.

## PHASE 9 — Collaboration and Social Features

Priority: Future.

- Share projects.
- Invite collaborators.
- Project permissions.
- Real-time collaboration.
- Comments.
- Public profiles.
- Community music library.

---

# 10. SECURITY AND ENGINEERING REQUIREMENTS

Security must be considered from the beginning.

Requirements:

- Never store plain-text passwords.
- Hash passwords using bcrypt or Argon2.
- Protect sensitive routes.
- Validate request bodies.
- Validate uploaded file types and sizes.
- Use secure cookies where appropriate.
- Configure CORS correctly.
- Implement rate limiting.
- Avoid exposing API keys.
- Restrict access to private project resources.
- Validate ownership before modifying or deleting projects.
- Secure communication between Express and Python services.
- Add appropriate upload and processing limits.
- Prevent unauthorised access to stored recordings.

Additional engineering requirements:

- Centralised error handling.
- Consistent API response formats.
- Logging.
- Unit testing.
- Integration testing.
- API documentation.
- Environment-specific configurations.
- Git-based version control.

---

# 11. IMPORTANT PRODUCT CONSTRAINTS

1. The project should prioritise learning and building a maintainable full-stack application.
2. MERN should remain the primary application architecture.
3. Python should be isolated as a specialised AI/audio-processing service.
4. AI-generated musical content should be editable.
5. Audio-analysis results should be treated as potentially imperfect.
6. Long-running processing should use asynchronous background jobs.
7. Audio files should not be stored directly in MongoDB.
8. External music platforms must be integrated through permitted APIs and access methods.
9. The application should be developed incrementally.
10. Advanced features must not compromise the stability of core functionality.

---

# 12. MVP DEFINITION

The first usable version should include:

- User registration and login.
- Protected dashboard.
- Project creation and management.
- Audio upload.
- Audio playback.
- Waveform visualisation.
- Lyrics editor.
- Basic BPM and pitch analysis.
- Basic chord estimation.
- Interactive piano keyboard.
- Falling piano notes using structured MIDI events.
- AI lyric recommendations.
- AI chord recommendations.
- Project persistence.

The first version does not need complete professional-grade music production capabilities.

Its purpose is to establish a functional foundation that can be expanded.

---

# 13. LONG-TERM VISION

The long-term vision is to evolve this platform into a comprehensive online music environment.

Potential additions:

- Full multitrack DAW.
- Virtual instruments.
- MIDI controller support.
- Advanced effects and audio mixing.
- AI-generated instrumental arrangements.
- Music collaboration.
- Music education.
- Song sharing.
- Community features.
- Project templates.
- Sample and loop libraries.
- Mobile application.
- Subscription plans.

The platform should eventually allow a user to go from a simple hummed melody to a structured, editable musical composition with the help of AI.

---

# 14. GUIDANCE FOR AI CODING ASSISTANTS

When working on this project, follow these instructions:

1. Treat this document as the primary product specification.
2. Do not redesign the overall product direction without explicit approval.
3. Preserve the hybrid architecture: React + Node.js/Express + MongoDB + Python/FastAPI.
4. Explain the purpose of major architectural decisions.
5. Build features incrementally.
6. Do not generate the entire application in one step.
7. Use modular, maintainable code.
8. Keep frontend, backend and AI service responsibilities separate.
9. Implement proper error handling and validation.
10. Never hardcode secrets or API keys.
11. Provide clear setup instructions.
12. Include API testing instructions.
13. Explain database schemas and relationships.
14. Avoid unnecessary dependencies.
15. Make sure new features integrate with existing functionality.
16. Do not claim a feature works until it has actually been implemented and tested.
17. Prioritise functional features over decorative mockups.
18. Keep the interface consistent with the established music-studio design direction.

### Recommended implementation sequence

Start with:

**MongoDB connection → User model → Authentication APIs → Authentication middleware → React authentication screens → Dashboard → Project CRUD.**

Do not start advanced audio processing until the application foundation is functional.

---

# 15. SUCCESS CRITERIA

The project will be considered a successful initial release when:

- A user can create and authenticate an account.
- A user can create and manage music projects.
- A user can upload and play audio.
- A user can view audio waveforms.
- A user can write and save lyrics.
- A user can view basic musical analysis.
- A user can interact with an animated piano visualisation.
- A user can receive AI songwriting suggestions.
- All relevant project data persists between sessions.
- The application has a working frontend, backend and AI-service integration.

**Final Product Vision:**

An AI-powered online music studio where people can create music, analyse existing songs, learn instruments, experiment with musical ideas and collaborate — all within one integrated platform.

