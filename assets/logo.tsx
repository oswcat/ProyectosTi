import React from 'react';
import { proyectosTiLogo } from './images';

/**
 * Renders the Proyectos TI logo as a standard image element.
 * It accepts standard HTML img attributes like `className`.
 */
// FIX: Update component props to accept all valid `img` element attributes, including `style`.
// Also, prevent `src` and `alt` from being overridden by spreading props first.
export const Logo: React.FC<Omit<React.ComponentProps<'img'>, 'src' | 'alt'>> = (props) => (
  <img 
    {...props}
    src={proyectosTiLogo} 
    alt="Proyectos TI Logo"
  />
);