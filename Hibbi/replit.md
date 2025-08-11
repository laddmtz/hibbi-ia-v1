# Overview

HIBBI AI V1 is a free, web-based AI image generation application that creates artwork using text prompts without requiring any API keys. The application provides lightning-fast generation (2-5 seconds) with support for multi-language prompts. Users can input creative descriptions in any language, adjust technical settings optimized for speed, and view their generated images in an organized gallery format with download functionality.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with custom dark theme design system
- **State Management**: TanStack Query (React Query) for server state and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for image generation and retrieval
- **Development Setup**: tsx for TypeScript execution in development
- **Build Process**: esbuild for production bundling

## Data Storage Solutions
- **Database**: PostgreSQL with Neon serverless driver
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema updates
- **Storage Strategy**: Currently uses in-memory storage (MemStorage) as fallback with interface for database implementation

## Database Schema
- **Generated Images Table**: Stores completed image metadata including prompts, parameters, and image URLs
- **Generation Requests Table**: Tracks image generation requests with status tracking (pending, processing, completed, failed)
- **Shared Schema**: Centralized type definitions using Drizzle-Zod for validation

## Authentication and Authorization
- **Current State**: No authentication system implemented
- **Session Management**: Basic session setup with connect-pg-simple for PostgreSQL session store

## Development and Build Configuration
- **Monorepo Structure**: Shared code between client and server in `/shared` directory
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)
- **Development Tools**: Hot module replacement, error overlays, and Replit-specific tooling
- **Production Build**: Static client build with optimized server bundle

# External Dependencies

## AI Image Generation
- **Pollinations AI**: Free AI image generation service (no API key required)
- **Fallback**: Replicate API support for premium Stable Diffusion models when API key provided
- **Model**: Uses Flux model via Pollinations for fast, free generation
- **API Integration**: RESTful calls with 2-5 second generation times

## Database and Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting
- **Connection**: @neondatabase/serverless driver for database connectivity

## UI and Styling
- **Radix UI**: Comprehensive primitive component library for accessibility
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Inter font family for typography

## Development and Build Tools
- **Vite**: Fast build tool and development server
- **esbuild**: JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer
- **TypeScript**: Type checking and compilation

## Utility Libraries
- **date-fns**: Date manipulation and formatting
- **clsx & class-variance-authority**: Conditional CSS class management
- **cmdk**: Command palette component
- **embla-carousel-react**: Carousel/slider functionality
- **nanoid**: Unique ID generation
- **zod**: Schema validation and type inference