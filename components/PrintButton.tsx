"use client";

export function PrintButton() {
  return <button type="button" className="button button-dark" onClick={() => window.print()}>Print / Save PDF <span aria-hidden="true">→</span></button>;
}
