/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface Props {
  children: React.ReactNode;
  lang?: 'es' | 'en';
}

interface State {
  hasError: boolean;
}

/** Evita que un error de render deje la página en blanco. */
export default class ErrorBoundary extends React.Component<Props, State> {
  // El proyecto no incluye @types/react, así que React.Component se resuelve
  // como any; declaramos props/state explícitamente para que TS los conozca.
  declare props: Props;
  declare state: State;

  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Error de render en la aplicación', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    const es = this.props.lang !== 'en';
    return (
      <section className="mx-auto max-w-xl px-4 py-24 text-center" role="alert">
        <h1 className="font-display text-2xl font-bold text-white">
          {es ? 'No se pudo mostrar esta página' : 'This page could not be displayed'}
        </h1>
        <p className="mt-4 text-sm text-stone-400">
          {es
            ? 'Hubo un problema inesperado. Puedes recargar la página o volver al inicio.'
            : 'Something went wrong. You can reload the page or go back home.'}
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-8 inline-flex items-center justify-center rounded-sm bg-gold px-3 py-2 text-sm font-semibold text-black transition-colors duration-300 hover:bg-gold-hover"
        >
          {es ? 'Recargar página' : 'Reload page'}
        </button>
      </section>
    );
  }
}
