const OSINT_TOOLS = [
    // --- 1. IP & NETWORK INTELLIGENCE ---
    { id: 'ip-lookup', name: 'IP Lookup', category: 'IP & Network Intelligence', icon: '🌐', desc: 'Geolocate and analyze IP addresses (ISP, ASN).', api: 'https://ipapi.co/{query}/json/', apiType: 'fetch', placeholder: '8.8.8.8' },
    { id: 'my-ip', name: 'My IP Detector', category: 'IP & Network Intelligence', icon: '🕵️‍♂️', desc: 'Detect your current public IP address.', api: 'https://api.ipify.org?format=json', apiType: 'fetch-self', placeholder: 'Auto-detected' },
    { id: 'reverse-ip', name: 'Reverse IP', category: 'IP & Network Intelligence', icon: '🔄', desc: 'Find domains hosted on the same IP.', api: 'https://api.hackertarget.com/reverseiplookup/?q={query}', apiType: 'text', placeholder: '8.8.8.8' },
    { id: 'dns-lookup', name: 'DNS Lookup', category: 'IP & Network Intelligence', icon: '🗄️', desc: 'Extract domain A, AAAA, MX, TXT records.', api: 'https://networkcalc.com/api/dns/lookup/{query}', apiType: 'fetch', placeholder: 'example.com' },
    { id: 'mx-records', name: 'MX Records Check', category: 'IP & Network Intelligence', icon: '📬', desc: 'Check mail exchange records for a domain.', api: 'https://api.hackertarget.com/mtr/?q={query}', apiType: 'redirect-mx', placeholder: 'example.com' },
    { id: 'subdomain-finder', name: 'Subdomain Finder', category: 'IP & Network Intelligence', icon: '🔍', desc: 'Enumerate subdomains via passive DNS.', api: 'https://api.hackertarget.com/hostsearch/?q={query}', apiType: 'text', placeholder: 'example.com' },
    { id: 'port-scanner', name: 'Port Scanner', category: 'IP & Network Intelligence', icon: '🚪', desc: 'Check for open ports on user-provided domain.', api: 'https://api.hackertarget.com/nmap/?q={query}', apiType: 'text', placeholder: 'example.com' },
    { id: 'ping-tool', name: 'Ping Tool', category: 'IP & Network Intelligence', icon: '📡', desc: 'Check if a host is alive globally.', api: 'https://api.hackertarget.com/nping/?q={query}', apiType: 'text', placeholder: 'example.com' },
    { id: 'traceroute', name: 'Traceroute Visualizer', category: 'IP & Network Intelligence', icon: '🛣️', desc: 'Trace network path to destination.', api: 'https://api.hackertarget.com/mtr/?q={query}', apiType: 'text', placeholder: 'example.com' },
    { id: 'bgp-lookup', name: 'BGP Toolkit', category: 'IP & Network Intelligence', icon: '🌐', desc: 'BGP Route Viewer and ASN info.', api: 'https://api.hackertarget.com/aslookup/?q={query}', apiType: 'text', placeholder: 'AS15169 or IP' },

    // --- 2. USERNAME & SOCIAL OSINT ---
    { id: 'username-search', name: 'Username Checker', category: 'Username & Social OSINT', icon: '👤', desc: 'Scan multi-platform for username usage.', api: 'https://whatsmyname.app/?q={query}', apiType: 'redirect', placeholder: 'username' },
    { id: 'social-finder', name: 'Social Profile Finder', category: 'Username & Social OSINT', icon: '🕵️', desc: 'Cross-reference username on dark/clear web.', api: 'https://snusbase.com/', apiType: 'redirect', placeholder: 'username' },
    { id: 'email-to-user', name: 'Email to Username', category: 'Username & Social OSINT', icon: '📧', desc: 'Find usernames associated with an email.', api: 'https://epieos.com/?q={query}', apiType: 'redirect', placeholder: 'target@example.com' },
    { id: 'profile-meta', name: 'Public Metadata', category: 'Username & Social OSINT', icon: '🖼️', desc: 'Viewer for public profile metadata.', api: 'https://unavatar.io/{query}', apiType: 'image', placeholder: 'username or email' },
    { id: 'bio-links', name: 'Bio Link Extractor', category: 'Username & Social OSINT', icon: '🔗', desc: 'Extract Linktree/Bio links from social handlers.', api: 'https://linktr.ee/{query}', apiType: 'redirect', placeholder: 'username' },
    { id: 'tinder-osint', name: 'Dating App OSINT', category: 'Username & Social OSINT', icon: '🔥', desc: 'Check username on public dating platforms (legal text search).', api: 'https://tinder.com/@{query}', apiType: 'redirect', placeholder: 'username' },

    // --- 3. DOMAIN & WEBSITE ANALYSIS ---
    { id: 'whois-lookup', name: 'WHOIS Lookup', category: 'Domain & Website Analysis', icon: '📋', desc: 'Domain ownership and registration details.', api: 'https://networkcalc.com/api/whois/{query}', apiType: 'fetch', placeholder: 'example.com' },
    { id: 'tech-detector', name: 'Tech Stack Detector', category: 'Domain & Website Analysis', icon: '🏗️', desc: 'Analyze the technology powering a website.', api: 'https://builtwith.com/{query}', apiType: 'redirect', placeholder: 'example.com' },
    { id: 'ssl-checker', name: 'SSL Certificate Checker', category: 'Domain & Website Analysis', icon: '🔒', desc: 'Analyze SSL/TLS chains and validity.', api: 'https://api.certspotter.com/v1/issuances?domain={query}&include_subdomains=true&expand=dns_names', apiType: 'fetch', placeholder: 'example.com' },
    { id: 'website-screenshot', name: 'Website Screenshot', category: 'Domain & Website Analysis', icon: '📸', desc: 'Capture a full-page head-less screenshot.', api: 'https://image.thum.io/get/{query}', apiType: 'image', placeholder: 'https://example.com' },
    { id: 'broken-links', name: 'Broken Link Checker', category: 'Domain & Website Analysis', icon: '💔', desc: 'Analyze broken hyperlinks on page.', api: 'https://drlinkcheck.com/check?url={query}', apiType: 'redirect', placeholder: 'example.com' },
    { id: 'robots-txt', name: 'Robots.txt Analyzer', category: 'Domain & Website Analysis', icon: '🤖', desc: 'Check site crawling rules.', api: 'https://{query}/robots.txt', apiType: 'cors-fetch', placeholder: 'example.com' },
    { id: 'sitemap-extract', name: 'Sitemap Extractor', category: 'Domain & Website Analysis', icon: '🗺️', desc: 'Extract structured URLs from domain XML.', api: 'https://{query}/sitemap.xml', apiType: 'cors-fetch', placeholder: 'example.com' },
    { id: 'wayback-machine', name: 'Archive Viewer', category: 'Domain & Website Analysis', icon: '🕰️', desc: 'View historical versions of a website.', api: 'https://web.archive.org/web/*/{query}', apiType: 'redirect', placeholder: 'example.com' },

    // --- 4. LINK & THREAT ANALYSIS ---
    { id: 'url-expander', name: 'URL Expander', category: 'Link & Threat Analysis', icon: '🪢', desc: 'Unshorten links to reveal true destination.', api: 'https://unshorten.it/', apiType: 'redirect', placeholder: 'https://bit.ly/xyz' },
    { id: 'redirect-chain', name: 'Redirect Chain Analyzer', category: 'Link & Threat Analysis', icon: '⛓️', desc: 'Trace full HTTP redirect chains safely.', api: 'https://wheregoes.com/trace/{query}/', apiType: 'redirect', placeholder: 'https://example.com' },
    { id: 'phishing-detect', name: 'Phishing Detection Tool', category: 'Link & Threat Analysis', icon: '🎣', desc: 'Check URLs against phishing databases.', api: 'https://www.phishtank.com/', apiType: 'redirect', placeholder: 'https://suspicious.com' },
    { id: 'malware-scanner', name: 'Malware Link Scanner', category: 'Link & Threat Analysis', icon: '🦠', desc: 'Scan link securely via VirusTotal API.', api: 'https://www.virustotal.com/gui/domain/{query}', apiType: 'redirect', placeholder: 'example.com' },
    { id: 'safe-preview', name: 'Safe Link Preview', category: 'Link & Threat Analysis', icon: '🛡️', desc: 'Render webpage safely without executing JS.', api: 'https://urlscan.io/search/#{query}', apiType: 'redirect', placeholder: 'example.com' },
    { id: 'file-hash', name: 'File Hash Threat Check', category: 'Link & Threat Analysis', icon: '#️⃣', desc: 'Check MD5/SHA256 hashes against malware DBs.', api: 'https://www.virustotal.com/gui/file/{query}', apiType: 'redirect', placeholder: 'Hash String' },

    // --- 5. IMAGE & VIDEO OSINT ---
    { id: 'exif-extractor', name: 'Image EXIF Extractor', category: 'Image & Video OSINT', icon: '📷', desc: 'Read hidden metadata (GPS, Camera) from images.', api: 'local', apiType: 'exif-local', placeholder: 'Upload Image' },
    { id: 'reverse-image', name: 'Reverse Image Search', category: 'Image & Video OSINT', icon: '🖼️', desc: 'Find image origins via Google Lens/TinEye.', api: 'https://images.google.com/searchbyimage?image_url={query}', apiType: 'redirect', placeholder: 'Image URL' },
    { id: 'image-hash', name: 'Image Hash Generator', category: 'Image & Video OSINT', icon: '🔢', desc: 'Generate unique hashes for image files.', api: 'local', apiType: 'hash-local', placeholder: 'Upload Image' },
    { id: 'deepfake-detect', name: 'Deepfake Detector', category: 'Image & Video OSINT', icon: '🎭', desc: 'UI Concept: Run error level analysis (ELA) on images.', api: 'local', apiType: 'ela-local', placeholder: 'Upload Image' },
    { id: 'video-meta', name: 'Video Metadata Extractor', category: 'Image & Video OSINT', icon: '🎥', desc: 'Extract basic container metadata from video files.', api: 'local', apiType: 'video-local', placeholder: 'Upload Video' },
    { id: 'youtube-data', name: 'YouTube Viewer Data', category: 'Image & Video OSINT', icon: '▶️', desc: 'Extract thumbnail and hidden tags from YouTube.', api: 'https://mattw.io/youtube-metadata/', apiType: 'redirect', placeholder: 'YouTube URL' },

    // --- 6. EMAIL INTELLIGENCE ---
    { id: 'email-breach', name: 'Email Breach Checker', category: 'Email Intelligence', icon: '⚠️', desc: 'Check if email appeared in data leaks.', api: 'https://haveibeenpwned.com/account/{query}', apiType: 'redirect', placeholder: 'target@example.com' },
    { id: 'email-format', name: 'Email Format Generator', category: 'Email Intelligence', icon: '📝', desc: 'Generate assumed email permutations for a name/domain.', api: 'local', apiType: 'email-gen', placeholder: 'First Last Domain' },
    { id: 'domain-email', name: 'Domain Email Finder', category: 'Email Intelligence', icon: '🏢', desc: 'Find public emails associated with a company domain.', api: 'https://hunter.io/search/{query}', apiType: 'redirect', placeholder: 'example.com' },
    { id: 'email-verify', name: 'Email Validator', category: 'Email Intelligence', icon: '✅', desc: 'Verify if an inbox actually exists.', api: 'https://hunter.io/email-verifier/{query}', apiType: 'redirect', placeholder: 'target@example.com' },
    { id: 'email-header', name: 'Header Analyzer', category: 'Email Intelligence', icon: '🧾', desc: 'Analyze raw email headers for sender spoofing.', api: 'https://mxtoolbox.com/EmailHeaders.aspx', apiType: 'redirect', placeholder: 'Paste Header Here' },
    { id: 'disposable-email', name: 'Disposable Check', category: 'Email Intelligence', icon: '🗑️', desc: 'Check if email is a burner/temporary box.', api: 'https://open.kickbox.com/v1/disposable/{query}', apiType: 'fetch', placeholder: 'target@example.com' },

    // --- 7. GEOLOCATION TOOLS ---
    { id: 'ip-geo-map', name: 'IP Geolocation Map', category: 'Geolocation Tools', icon: '📍', desc: 'Visualize IP location accurately on Leaflet map.', api: 'https://ipapi.co/{query}/json/', apiType: 'fetch-map', placeholder: '8.8.8.8' },
    { id: 'coordinate-find', name: 'Coordinate Finder', category: 'Geolocation Tools', icon: '🧭', desc: 'Get accurate map locations from Lat,Long.', api: 'local', apiType: 'coord-map', placeholder: 'Lat, Long' },
    { id: 'phone-lookup', name: 'Phone Geolocation', category: 'Geolocation Tools', icon: '📱', desc: 'Lookup carrier and approximate country location.', api: 'https://numverify.com/', apiType: 'redirect', placeholder: '+1 555-0100' },
    { id: 'wifi-locate', name: 'Wi-Fi BSSID Locator', category: 'Geolocation Tools', icon: '📶', desc: 'Find approximate location via Wi-Fi MAC address.', api: 'https://wigle.net/', apiType: 'redirect', placeholder: '00:11:22:...' },

    // --- 8. DATA & ANALYTICS ---
    { id: 'search-history', name: 'Search History Dashboard', category: 'Data & Analytics', icon: '📊', desc: 'Review your past OSINT query logs.', api: 'local', apiType: 'history-ui', placeholder: '' },
    { id: 'export-pdf', name: 'Export Target Report', category: 'Data & Analytics', icon: '📄', desc: 'Export compiled footprint into PDF.', api: 'local', apiType: 'pdf-export', placeholder: 'Target Subject Name' },
    { id: 'activity-charts', name: 'Activity Visualizer', category: 'Data & Analytics', icon: '📈', desc: 'View usage analytics via charts.', api: 'local', apiType: 'chart-ui', placeholder: '' },
    { id: 'data-breach-db', name: 'Dark Web DB Index Search', category: 'Data & Analytics', icon: '🗄️', desc: 'Search public breach index titles.', api: 'https://ahmia.fi/search/?q={query}', apiType: 'redirect', placeholder: 'Keyword' },

    // --- 9. SAFE TRACKING FEATURE (LEGAL) ---
    { id: 'safe-tracker', name: 'Custom Link Shortener (Track)', category: 'Safe Tracking Feature (Legal)', icon: '🔗', desc: 'Create safe, shortened links with user-consent click tracking.', api: 'local', apiType: 'tracker-ui', placeholder: 'https://destination.com' },
    { id: 'tracker-stats', name: 'Tracker Click Stats', category: 'Safe Tracking Feature (Legal)', icon: '👁️', desc: 'View legally collected analytics (Counts, Approx Region).', api: 'local', apiType: 'tracker-stats', placeholder: 'Tracking ID' },
];

function getOSINTCategories() {
    const cats = {};
    OSINT_TOOLS.forEach(t => {
        if (!cats[t.category]) cats[t.category] = [];
        cats[t.category].push(t);
    });
    return cats;
}
