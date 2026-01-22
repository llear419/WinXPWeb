# replit.md

## Overview

This is a Windows XP desktop simulator built as a full-stack web application. It recreates the nostalgic Windows XP experience with draggable desktop icons, a functional taskbar with start menu, and windowed applications including Notepad, File Explorer, Internet Explorer, Minesweeper, and error dialogs. Files are persisted to a PostgreSQL database, allowing users to create and edit text files that survive across sessions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state, React Context for window management
- **Styling**: Tailwind CSS with custom Windows XP theme variables defined in CSS
- **UI Components**: shadcn/ui component library (New York style) with Radix UI primitives
- **Animations**: Framer Motion for window open/close/minimize transitions
- **Drag & Drop**: react-draggable for desktop icons and windows
- **Build Tool**: Vite with path aliases (@/, @shared/, @assets/)

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript compiled with tsx
- **API Pattern**: RESTful JSON API with typed routes defined in shared/routes.ts
- **Validation**: Zod schemas for request/response validation, shared between client and server

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: shared/schema.ts (shared between frontend and backend)
- **Schema Push**: `npm run db:push` uses drizzle-kit to sync schema to database
- **Connection**: Uses DATABASE_URL environment variable

### Key Design Patterns
- **Shared Types**: The `shared/` directory contains schema definitions and API route types used by both client and server
- **Window Manager**: React Context pattern manages multiple window instances with z-index stacking, minimize/maximize states
- **File System Abstraction**: Virtual file system stored in database with parent-child relationships for folder structure
- **Component Architecture**: Desktop environment composed of WindowProvider context, Taskbar, XPWindow, and DesktopIcon components

### Build Process
- **Development**: `npm run dev` runs tsx directly on server/index.ts with Vite middleware for HMR
- **Production**: `npm run build` uses custom script (script/build.ts) that runs Vite for client and esbuild for server, bundling select dependencies for faster cold starts

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connection via DATABASE_URL environment variable
- **Drizzle ORM**: Type-safe database queries with PostgreSQL dialect
- **connect-pg-simple**: PostgreSQL session store (available but sessions not currently implemented)

### Third-Party Services
- No external APIs currently integrated, though dependencies exist for:
  - OpenAI and Google Generative AI (not implemented)
  - Stripe (not implemented)
  - Nodemailer (not implemented)

### Key Frontend Libraries
- **react-draggable**: Window and icon drag functionality
- **framer-motion**: Smooth animations for window state changes
- **date-fns**: Clock display in system tray
- **embla-carousel-react**: Carousel component from shadcn/ui
- **lucide-react**: Icon library

### Development Tools
- **Vite**: Development server with HMR and production bundler
- **drizzle-kit**: Database schema migrations and push
- **esbuild**: Server-side bundling for production