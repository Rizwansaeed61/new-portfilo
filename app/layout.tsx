import type {Metadata} from 'next';
import {Outfit, JetBrains_Mono} from 'next/font/google';
import './globals.css'; // Global styles

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Jenny Scott | Professional Product Designer',
  description: 'Portfolio of Jenny Scott, a highly professional Product Designer and UI/UX Specialist based in the USA.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${outfit.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var originalFetch = window.fetch;
                  if (originalFetch) {
                    var customFetch = originalFetch;
                    try {
                      Object.defineProperty(window, 'fetch', {
                        get: function() { return customFetch; },
                        set: function(val) { customFetch = val; },
                        configurable: true,
                        enumerable: true
                      });
                    } catch (inner) {
                      Object.defineProperty(Window.prototype, 'fetch', {
                        get: function() { return customFetch; },
                        set: function(val) { customFetch = val; },
                        configurable: true,
                        enumerable: true
                      });
                    }
                  }
                } catch (e) {
                  console.warn('Fetch getter/setter polyfill failed:', e);
                }
              })();
            `
          }}
        />
      </head>
      <body suppressHydrationWarning className="bg-[#15120E] text-[#F9F7F2] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}

