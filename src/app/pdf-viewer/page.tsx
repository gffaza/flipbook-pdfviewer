'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import './viewer.css';

export default function PDFViewer() {
    useEffect(() => {
        // Load jQuery first
        const jqueryScript = document.createElement('script');
        jqueryScript.src = '/dflip/js/libs/jquery.min.js';
        jqueryScript.async = false;

        jqueryScript.onload = () => {
            // Load DFlip after jQuery is loaded
            const dflipScript = document.createElement('script');
            dflipScript.src = '/dflip/js/dflip.min.js';
            dflipScript.async = false;
            document.body.appendChild(dflipScript);
        };

        document.body.appendChild(jqueryScript);

        // Cleanup function
        return () => {
            // Remove scripts on unmount if needed
            const scripts = document.querySelectorAll('script[src*="dflip"], script[src*="jquery"]');
            scripts.forEach(script => script.remove());
        };
    }, []);

    return (
        <div className="pdf-viewer-container">
            <div className="viewer-header">
                <div className="header-content">
                    <Link href="/" className="nav-button">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Home
                    </Link>
                    <h1>Recipe Book Viewer</h1>
                    <p>Enjoy an immersive 3D flipbook experience</p>
                </div>
            </div>

            <div className="viewer-wrapper">
                <div
                    className="_df_book"
                    id="recipe_flipbook"
                    source="/recipe.pdf"
                    webgl="true"
                    height="700"
                    backgroundcolor="#1a1a2e"
                />
            </div>

            <div className="viewer-footer">
                <p>Use arrow keys or click the edges to flip pages • Drag to rotate in 3D mode</p>
            </div>
        </div>
    );
}
