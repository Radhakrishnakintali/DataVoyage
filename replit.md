# Overview

This is a full-stack web application built with a React frontend and Express.js backend. The application features a comprehensive analytics dashboard with interactive charts, utilizing modern web technologies for data visualization and user interface components. The system is designed with a modular architecture that separates client-side rendering from server-side API handling.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and component-based development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Framework**: Radix UI components with shadcn/ui design system for consistent, accessible interfaces
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Build Tool**: Vite for fast development and optimized production builds
- **Charts**: Recharts library for interactive data visualizations including line, bar, area, pie, scatter, and radar charts

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Database ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Storage**: Dual storage implementation with in-memory storage for development and PostgreSQL for production
- **Session Management**: Express sessions with PostgreSQL session store using connect-pg-simple
- **Development**: Hot module replacement and error overlay for enhanced developer experience

## Data Storage
- **Database**: PostgreSQL as the primary database with Neon serverless integration
- **Schema Management**: Drizzle Kit for database migrations and schema changes
- **Type Safety**: Automatic TypeScript type generation from database schema using Drizzle
- **Validation**: Zod schemas for runtime validation integrated with Drizzle

## Component Design System
- **Base Components**: Comprehensive UI component library based on Radix UI primitives
- **Theming**: CSS custom properties with light/dark mode support
- **Accessibility**: ARIA compliant components with keyboard navigation support
- **Responsive Design**: Mobile-first approach with breakpoint-specific layouts
- **Interactive Elements**: Charts with export functionality (CSV/Excel), printing capabilities, and customizable date ranges

## Development Workflow
- **Type Checking**: Strict TypeScript configuration with path mapping for clean imports
- **Code Quality**: ESLint and Prettier integration for consistent code formatting
- **Build Process**: Separate client and server builds with optimized production bundling
- **Development Server**: Integrated Vite dev server with Express API proxy

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Database Driver**: `@neondatabase/serverless` for optimized serverless connections

## UI and Visualization Libraries
- **Radix UI**: Complete set of accessible UI primitives for React applications
- **Recharts**: Composable charting library built on D3 for data visualization
- **React Grid Layout**: Responsive, draggable grid system for dashboard layouts
- **Embla Carousel**: Lightweight carousel component for content sliders

## Development and Build Tools
- **Vite**: Next-generation frontend build tool with hot module replacement
- **Replit Integration**: Custom Vite plugins for Replit development environment
- **TypeScript**: Static type checking and enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for server-side builds

## Utility Libraries
- **date-fns**: Modern JavaScript date utility library for date manipulation
- **clsx & tailwind-merge**: Conditional CSS class composition utilities
- **nanoid**: URL-safe unique string ID generator
- **XLSX**: Excel file generation and parsing for data export features

## Form and Validation
- **React Hook Form**: Performant forms with minimal re-renders
- **Hookform Resolvers**: Integration adapters for validation libraries
- **Zod**: TypeScript-first schema validation library

## Session and Security
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **Express**: Web application framework with middleware support