# LumaLearn - Emotional Intelligence Check-In

## Overview

LumaLearn is a five-page emotional intelligence assessment web application that guides users through a quiz-based check-in experience. The app features a calm, Apple-inspired design with soft gradients, minimal UI, and gamification elements like progress tracking and mood comparisons. Users complete a 7-question emotional intelligence quiz, listen to curated audio content, and track their mood before and after the experience.

The application is structured as a single-page application (SPA) with client-side routing, designed for future integration with a backend database while currently using in-memory storage for the MVP.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Routing**
- React 18 with TypeScript for type-safe component development
- Wouter for lightweight client-side routing (pages: Landing → SignUp → Quiz → Listen → CheckIn)
- Single-page application pattern with no server-side rendering

**UI Component System**
- shadcn/ui component library with Radix UI primitives for accessible, composable components
- Tailwind CSS for utility-first styling with custom design tokens
- Custom CSS variables for theming (lilac/purple color scheme: `#F4E7FF`, `#7C3AED`)
- Responsive design with mobile-first breakpoints

**State Management**
- React Context API (AppContext) for global application state
- Local component state for UI interactions
- TanStack Query (React Query) for future server state management
- Structured to easily migrate to external state management if needed

**Design System**
- Apple-inspired aesthetic: minimal, calm, premium feel
- Gradient backgrounds (lilac to near-white)
- Floating card-based layout with `rounded-3xl` corners and soft shadows
- Progress tracking with step indicators (Step X of 5) and animated progress bars
- Gamification through visual feedback, confetti effects, and mood comparisons

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript
- HTTP server (no WebSocket requirements in current scope)
- RESTful API design with `/api/*` routes

**API Structure**
- Authentication routes: `/api/auth/signup`, `/api/auth/signin` (simulated for MVP)
- Quiz results routes: `/api/quiz-results/*` for CRUD operations
- Middleware: JSON body parsing, request logging, error handling

**Data Storage Strategy**
- Currently: In-memory storage via `MemStorage` class implementing `IStorage` interface
- Future: Designed for seamless migration to Supabase/PostgreSQL
- Storage abstraction pattern allows swapping implementations without changing business logic

**Data Models**
- Users: `{ id, name, email, password, createdAt }`
- Quiz Results: `{ id, userId, answers (JSON), score, moodBefore, moodAfter, comparison, createdAt }`
- Quiz state types for frontend: `QuizAnswer`, `AppState`

### Build & Development

**Build System**
- Vite for fast frontend builds with HMR (Hot Module Replacement)
- esbuild for optimized server bundling
- Separate client and server build outputs
- Static file serving in production

**Development Tools**
- TypeScript strict mode for type safety
- Path aliases: `@/*` (client), `@shared/*` (shared types)
- Drizzle ORM configured for PostgreSQL (ready for database integration)
- ESM module system throughout

## External Dependencies

### UI & Styling
- **Radix UI**: Headless component primitives (accordion, dialog, dropdown, etc.)
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **class-variance-authority**: Type-safe component variants
- **Lucide React**: Icon library for consistent iconography

### Forms & Validation
- **React Hook Form**: Form state management with validation
- **Zod**: Schema validation for forms and API requests
- **@hookform/resolvers**: Zod resolver for React Hook Form

### Data & State
- **TanStack Query**: Server state management and caching
- **Drizzle ORM**: TypeScript ORM for future database operations
- **drizzle-zod**: Generate Zod schemas from Drizzle tables

### Database (Configured but not yet connected)
- **@neondatabase/serverless**: Neon Postgres serverless driver
- **PostgreSQL**: Relational database (via Drizzle config)
- Connection string expected in `DATABASE_URL` environment variable

### Session Management
- **express-session**: Session middleware (prepared for future auth)
- **connect-pg-simple**: PostgreSQL session store (when database is connected)

### Development
- **Replit plugins**: Runtime error overlay, cartographer, dev banner for Replit environment
- **Vite plugins**: React plugin, runtime error modal

### Assets
- Audio file: "Why You Feel Safer Alone" located at `/audio/why-you-feel-safer-alone.mp3`
- Logo image: LumaLearn logo at `/images/lumalearn-logo.png`
- Custom fonts loaded via Google Fonts

### Deployment
- Configured for Vercel deployment
- Environment variables required: `DATABASE_URL` (when database is provisioned)
- Production build outputs to `dist/` directory