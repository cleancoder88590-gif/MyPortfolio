# Overview

This is a full-stack web application showcasing a blockchain developer's professional portfolio. The project demonstrates expertise in blockchain development through an interactive and visually appealing website featuring a hero section with animated typewriter effects, image sliders, timeline components, and particle effects. The application is built with React and TypeScript on the frontend, Express.js on the backend, and includes database support through Drizzle ORM with PostgreSQL.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend uses a modern React stack with TypeScript for type safety and maintainability:

- **Framework**: React with TypeScript for robust component development
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Extensive shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **State Management**: TanStack Query for server state and data fetching
- **Form Handling**: React Hook Form for performant form management
- **Animations**: Custom CSS animations with intersection observers for scroll-triggered effects

The component architecture follows a modular approach with reusable UI components, custom hooks, and specialized components for features like typewriter effects, image sliders, and particle animations.

## Backend Architecture

The backend implements a REST API using Express.js with TypeScript:

- **Framework**: Express.js with TypeScript for type-safe server development
- **API Design**: RESTful endpoints with /api prefix for clear separation
- **Database Layer**: Storage abstraction pattern with both memory and database implementations
- **Middleware**: Custom logging and error handling middleware
- **Development**: Hot reloading with TSX for rapid development

The storage layer uses an interface-based design allowing for different implementations (currently in-memory storage with database integration prepared).

## Database and ORM

- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured for Neon Database)
- **Schema Management**: Centralized schema definitions in shared directory
- **Migrations**: Automated migration system with Drizzle Kit
- **Validation**: Zod schemas for runtime type validation

The database schema currently includes user management with plans for expansion. The shared schema approach ensures type consistency across frontend and backend.

## Development and Build System

- **Build Tool**: Vite for fast development and optimized production builds
- **Bundling**: ESBuild for server-side bundling
- **Development**: Concurrent client and server development with hot reloading
- **Type Checking**: TypeScript compiler for static type checking
- **Linting**: Configured for consistent code quality

The monorepo structure with shared types and schemas ensures consistency across the full stack while maintaining clear separation of concerns.

# External Dependencies

## Core Framework Dependencies
- **React Ecosystem**: React, React DOM, React Router (Wouter)
- **TypeScript**: Full TypeScript support across frontend and backend
- **Node.js Runtime**: Express.js server with modern ES modules

## UI and Styling
- **Radix UI**: Comprehensive set of unstyled, accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **shadcn/ui**: Pre-built component library built on Radix UI and Tailwind
- **Class Variance Authority**: Type-safe utility for creating UI component variants
- **Lucide React**: Modern icon library for consistent iconography

## Database and Data Management
- **Neon Database**: Serverless PostgreSQL database platform
- **Drizzle ORM**: Type-safe ORM for PostgreSQL with excellent TypeScript integration
- **Drizzle Kit**: Database migration and introspection tool

## State Management and Data Fetching
- **TanStack Query**: Powerful data synchronization for server state management
- **React Hook Form**: Performant forms with minimal re-renders
- **Zod**: Runtime type validation and schema validation

## Development Tools
- **Vite**: Next-generation frontend tooling with HMR
- **ESBuild**: Extremely fast JavaScript bundler
- **PostCSS**: CSS transformation with Tailwind CSS processing
- **TSX**: TypeScript execution environment for development

## Animation and Effects
- **Embla Carousel**: Lightweight carousel library for image sliders
- **Custom Canvas Animations**: Particle effects and interactive animations
- **CSS Animation Libraries**: Scroll-triggered animations with Intersection Observer API

## External Services (Ready for Integration)
- **Replit Integration**: Development environment optimization for Replit platform
- **Font Services**: Google Fonts integration for typography
- **Asset Management**: Support for external image hosting and CDN services