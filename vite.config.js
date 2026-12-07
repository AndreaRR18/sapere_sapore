/**
 * Vite Configuration for Sapore è Sapere Static Website
 * 
 * This configuration sets up Vite to serve the static HTML/CSS website
 * with development server and build capabilities.
 * 
 * Usage:
 *   npm run dev    - Start development server
 *   npm run build  - Build for production
 *   npm run preview - Preview production build
 */

import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  // Project root
  root: '.',
  
  // Base public path
  base: './',
  
  // Development server configuration
  server: {
    port: 3000,
    open: '/index.html'
  },
  
  // Build configuration for multi-page static site
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    
    rollupOptions: {
      // Define all HTML files as entry points
      input: {
        index: resolve(import.meta.dirname, 'index.html'),
        chef: resolve(import.meta.dirname, 'chef.html'),
        menu: resolve(import.meta.dirname, 'menu.html'),
        vini: resolve(import.meta.dirname, 'vini.html'),
        contatti: resolve(import.meta.dirname, 'contatti.html'),
        privacy: resolve(import.meta.dirname, 'privacy.html'),
        notfound: resolve(import.meta.dirname, '404.html')
      }
    }
  },
  
  // No public directory: every asset is referenced from HTML/CSS and so is
  // resolved and fingerprinted by the bundler. Pointing publicDir at 'assets'
  // made Vite serve that tree at the root as well, which both warned in dev
  // ("use /images/... instead of /assets/images/...") and shipped every image
  // twice in dist/ — once raw, once hashed.
  publicDir: false
});
