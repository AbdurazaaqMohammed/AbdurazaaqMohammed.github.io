const MP_PAGES = {
	'overview': {
		title: 'MP Manager - Abdurazaaq Mohammed',
		html: (u) => `
					<div class="doc-header">
						<h2>MP Manager</h2>
						<p class="doc-intro">MP Manager is a free, open source file manager for Android. It browses and manages local, root and network storage in two panes, and ships a complete APK toolchain: signing, decompiling, dex and resource editing, patching and dumping. It runs on Android 6.0 and above, has no ads, and requires no account.</p>
						<p>I built it as an alternative to MT Manager. The app uses a dual-pane Material Design layout.</p>
						<div class="doc-actions">
							<a class="doc-download" href="https://github.com/AbdurazaaqMohammed/MP-Manager/releases">Download MP Manager <span aria-hidden="true">↗</span></a>
							<a href="https://github.com/AbdurazaaqMohammed/MP-Manager">GitHub <span aria-hidden="true">↗</span></a>
							<a href="https://t.me/MP_Manager_Discussion">Telegram discussion <span aria-hidden="true">↗</span></a>
						</div>
					</div>
					<section id="topics" class="doc-section docs-topics">
						<h3>Explore the documentation</h3>
						<div class="topic-list">
						<div class="topic-row">
							<h4><a href="${u('file-manager')}">File Manager <span aria-hidden="true">→</span></a></h4>
							<p>The core of the app: dual pane browsing, bookmarks, filtering and sorting, content search, archive handling, properties and checksums, recycle bin and root access.</p>
							<details class="topic-details"><summary>Included features</summary>
							<ul class="feature-list">
								<li>Dual pane navigation with per-pane home folders</li>
								<li>Advanced search inside files and archives</li>
								<li>Browse ZIP, APK, RAR, Zstandard and backup archives directly</li>
								<li>Root, Shizuku and Dhizuku access to Android/data and system folders</li>
								<li>Recycle bin, batch rename, conflict handling and checksums</li>
							</ul>
							</details>
						</div>
						<div class="topic-row">
							<h4><a href="${u('network')}">Network <span aria-hidden="true">→</span></a></h4>
							<p>Browse remote storage in either pane. Save connections as profiles and pin them to the sidebar.</p>
							<details class="topic-details"><summary>Included features</summary>
							<ul class="feature-list">
								<li>FTP server with FTPS (explicit and implicit TLS)</li>
								<li>FTP, SFTP, WebDAV and SMB clients in one dialog</li>
								<li>SFTP server with password authentication</li>
								<li>SMB server discovery on the local network</li>
								<li>Copy and move between local and network panes</li>
							</ul>
							</details>
						</div>
						<div class="topic-row">
							<h4><a href="${u('media')}">Media <span aria-hidden="true">→</span></a></h4>
							<p>Audio, video and images open in the app, so previewing a file does not mean switching apps.</p>
							<details class="topic-details"><summary>Included features</summary>
							<ul class="feature-list">
								<li>Audio and video player with a background mini player</li>
								<li>Image viewer with swipe navigation</li>
								<li>Image editor: crop, rotate, flip, resize, batch operations</li>
								<li>EXIF editing including date taken and modified time</li>
								<li>Full-screen PDF viewer, SVG and SVGZ images, and native Lottie previews</li>
							</ul>
							</details>
						</div>
						<div class="topic-row">
							<h4><a href="${u('apk-tools')}">APK Tools <span aria-hidden="true">→</span></a></h4>
							<p>Install, inspect, sign, decompile, edit, patch, and dump APK files.</p>
							<details class="topic-details"><summary>Included features</summary>
							<ul class="feature-list">
								<li>Install, sign and merge split APKs (AntiSplit)</li>
								<li>Dex editor, ARSC editor and manifest quick edit</li>
								<li>Privacy audit, APK protection checks, JADX, and multi-DEX browser</li>
								<li>AAPT2 APK optimization profiles</li>
								<li>LSPatch integrated mode for Xposed modules</li>
								<li>IL2CPP dumper, Jiagu unpacker and native library patcher</li>
								<li>APK data multiplexing to shrink patched outputs</li>
							</ul>
							</details>
						</div>
						<div class="topic-row">
							<h4><a href="${u('editors')}">Editors <span aria-hidden="true">→</span></a></h4>
							<p>Text, hex, and comparison tools for code, resources, archives, and DEX files.</p>
							<details class="topic-details"><summary>Included features</summary>
							<ul class="feature-list">
								<li>Text editor with syntax highlighting and AXML decoding</li>
								<li>Custom syntax import, JSON translation, and code formatting</li>
								<li>Hex editor with data type search and multiple encodings</li>
								<li>Compare text, ZIP/APK, resources.arsc and dex files</li>
								<li>Export and import dex comparison results (.mtcr)</li>
							</ul>
							</details>
						</div>
						<div class="topic-row">
							<h4><a href="${u('tools')}">Tools <span aria-hidden="true">→</span></a></h4>
							<p>Use system, media, and developer tools inside the app.</p>
							<details class="topic-details"><summary>Included features</summary>
							<ul class="feature-list">
								<li>Command Shell, Smart App Ops, SetEdit</li>
								<li>SQLite viewer and editor, Partition dumper, Boot image tools</li>
								<li>System image mounting, ARM64 disassembler, OTA payload inspector</li>
								<li>File Crypto, Web Preview Studio, Logcat reader, and OCR</li>
								<li>Theme editor, Tasks panel, and customizable bottom bar</li>
								<li>Plugins and downloadable tool packs</li>
							</ul>
							</details>
						</div>
						<div class="topic-row">
							<h4><a href="${u('ai-mcp')}">AI and MCP <span aria-hidden="true">→</span></a></h4>
							<p>A built-in Model Context Protocol server that lets AI tools drive the app's file, archive and APK engines from a conversation, with a strict access policy.</p>
							<details class="topic-details"><summary>Included features</summary>
							<ul class="feature-list">
								<li>Streamable HTTP and SSE endpoints on the device</li>
								<li>File, ZIP and APK tool groups</li>
								<li>Java decompilation and native library analysis</li>
								<li>Path rule access policy and optional bearer token</li>
							</ul>
							</details>
						</div>
					</div>
					</section>
					<section id="screenshots" class="doc-section">
						<h3>App screenshots</h3>
						<div class="overview-screens">
							<button type="button" class="screenshot-thumb" aria-label="View first MP Manager screenshot"><img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/Ss1.png" alt="MP Manager screenshot 1" loading="lazy" width="190" height="410"></button>
							<button type="button" class="screenshot-thumb" aria-label="View second MP Manager screenshot"><img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/Ss2.png" alt="MP Manager screenshot 2" loading="lazy" width="190" height="410"></button>
						</div>
					</section>
					<section id="whats-new" class="doc-section">
						<h3>What's planned for 1.1.4</h3>
						<p>The planned update adds Privacy Audit, SFTP, Web Preview Studio, File Crypto, a full-screen PDF viewer, an ARM64 disassembler, and new editor and theme tools. It also improves file access, DEX comparison, performance, and Android 15 installer support. See the <a href="${u('changelog')}">changelog</a>.</p>
					</section>
					<section id="roadmap" class="doc-section">
						<h3>Roadmap</h3>
						<p>The app is under active development. These are the areas currently being worked on.</p>
						<div class="todo-grid">
							<div class="todo-item">
								<svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
								Add a patcher to support multiple patch formats like APK Editor and Lucky Patcher
							</div>
							<div class="todo-item">
								<svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
								Add improvements to APK optimization
							</div>
						</div>
					</section>
					<div class="pager">
						<span></span>
						<a href="${u('file-manager')}"><span class="pager-label">Next</span><span class="pager-title">File Manager</span></a>
					</div>`
	},
	'file-manager': {
		title: 'File Manager - MP Manager',
		html: (u) => `
					<div class="doc-header">
						<h2>File Manager</h2>
						<p class="doc-intro">How MP Manager browses, organizes and modifies files. Everything on this page works in both panes, and most of it also works inside archives and on root or network storage.</p>
					</div>
					<section class="doc-section">
						<h3>Navigation</h3>
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><rect x="3" y="4" width="8" height="16" rx="2"/><rect x="13" y="4" width="8" height="16" rx="2"/></svg>
								</div>
								<h3>Dual pane navigation</h3>
								<p>Browse two folders side by side, so a source and a destination can stay open at the same time.</p>
								<ul class="feature-list">
									<li>Separate home folder for each pane</li>
									<li>Back and forward buttons, parent folder and new file/folder buttons</li>
									<li>Button to sync both panes to the same folder</li>
									<li>Pull down to refresh; panes sync on folder changes</li>
									<li>Optionally highlight the active pane with an animated border</li>
									<li>Toolbar gestures for quick actions</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
								</div>
								<h3>Bookmarks, pinning and history</h3>
								<p>Keep frequently used folders one tap away.</p>
								<ul class="feature-list">
									<li>Bottom drawer with bookmarks and navigation history tabs</li>
									<li>Organize bookmarks into groups, edit and delete by long press</li>
									<li>Reorder bookmarks with drag and drop, saved instantly</li>
									<li>Menu actions and home screen shortcut creation for bookmarks</li>
									<li>Pin folders and SAF trees to the sidebar</li>
									<li>Optionally show bookmarks and groups in the sidebar</li>
								</ul>
								<div class="feature-screens">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/bookmarks.png" alt="Bookmarks and history drawer">
								</div>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
								</div>
								<h3>Filtering, sorting and hidden files</h3>
								<p>Control what the list shows and in what order.</p>
								<ul class="feature-list">
									<li>Filter the current folder as you type</li>
									<li>Sort by name, size, date or type, with reverse order</li>
									<li>Apply a sort to the current folder only or everywhere</li>
									<li>Show or hide system dot folders and edit the manual hide list</li>
									<li>Show folder size next to the last modified date, configurable (always, only in archives, never)</li>
								</ul>
								<div class="feature-screens">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/filter.png" alt="Filter the current folder">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/sort.png" alt="Sort dialog">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/hidefiles.png" alt="File hiding">
								</div>
							</div>
						</div>
					</section>
					<section class="doc-section">
						<h3>Search</h3>
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
								</div>
								<h3>Advanced search</h3>
								<p>Search the current folder by name, optionally recursing into subfolders, with a persistent results pane that stays open while you work.</p>
								<ul class="feature-list">
									<li>Match case and regular expressions</li>
									<li>Search text inside file contents, including inside ZIP and APK archives</li>
									<li>Minimum and maximum file size filters</li>
									<li>Recent searches saved for reuse</li>
									<li>Content search over a whole folder reports matches per file, with an exclusion path list</li>
									<li>Save edits made from search results back into the APK</li>
								</ul>
								<div class="feature-screens">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/search.png" alt="Search dialog">
								</div>
							</div>
						</div>
					</section>
					<section class="doc-section">
						<h3>File operations</h3>
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
								</div>
								<h3>Copy, move and rename</h3>
								<p>Everyday operations with progress reporting, batch support and predictable conflict handling.</p>
								<ul class="feature-list">
									<li>Create, rename, copy, move and delete files and folders with progress</li>
									<li>Copy and move are parallel and use a native pipe with root or Shizuku</li>
									<li>Rename many files at once with prefix, suffix, numbering and find/replace templates, with a preview</li>
									<li>Resolve conflicts with replace, skip or rename, or keep both, applied to all remaining files</li>
									<li>Keep the original modification date when copying</li>
									<li>Recycle bin: deleted files can be restored from the sidebar</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v13"/></svg>
								</div>
								<h3>Sharing and opening</h3>
								<p>Files move in and out of the app without friction.</p>
								<ul class="feature-list">
									<li>Share files, folders (auto compressed to ZIP) or a mixed selection</li>
									<li>Files received from other apps can be saved from the share menu</li>
									<li>The MIME type detected from contents is shown before opening or sharing</li>
									<li>Set or clear a default app per file type, or open with a custom app</li>
									<li>MP Manager can serve as a file picker for other apps</li>
									<li>Copy a file's full path by long pressing the title</li>
								</ul>
							</div>
						</div>
					</section>
					<section class="doc-section">
						<h3>Archives and built-in viewers</h3>
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M21 8V21H3V8"/><path d="M1 3h22v5H1z"/><path d="M10 12h4"/></svg>
								</div>
								<h3>Archive handling</h3>
								<p>Archives are browsed like folders, including nested ones, without extracting first.</p>
								<ul class="feature-list">
									<li>Formats: ZIP, APK, RAR, Zstandard (.zst), plus EPUB, DOCX, CBZ, JAR, AAR, PAK and other zip based containers</li>
									<li>MIUI and Android backup (.bak) archives recognized and handled by original extension</li>
									<li>Browse archive and APK payload entries without extracting. Copy selected entries out.</li>
									<li>Cached password prompt for protected ZIP files</li>
									<li>Create archives from multiple files and folders</li>
									<li>Rename, sign and backup entries inside APKs</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M18 22V4H6a2 2 0 0 0-2 2v16l3-2 2 2 2-2 2 2 2-2 3 2z"/></svg>
								</div>
								<h3>Viewers</h3>
								<p>Common formats open inside the app.</p>
								<ul class="feature-list">
									<li>PDF viewer with an Open with button</li>
									<li>Font preview for TTF and related formats</li>
									<li>HTML viewing, image and media playback (see Media)</li>
									<li>Shell scripts can be viewed, edited or executed with output and exit code, optionally with root</li>
									<li>Tapping an editor backup like example.txt.bak opens a Restore dialog; this can be switched to opening the original file type in Settings → Behavior</li>
								</ul>
							</div>
						</div>
					</section>
					<section class="doc-section">
						<h3>Properties and checksums</h3>
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
								</div>
								<h3>File properties</h3>
								<p>Inspect a file from a single dialog and copy any value with a long press.</p>
								<ul class="feature-list">
									<li>Type, size, last modified date, inline editing of name and date</li>
									<li>Compute, verify and compare checksums; ZIP entries show CRC32</li>
									<li>With root: edit permissions, owner, group and special flags</li>
									<li>Signature details shown on press for signed files</li>
									<li>Symlinks are marked with a link icon; the target can be viewed, edited and jumped to</li>
									<li>Folder properties show recursive file and folder counts</li>
								</ul>
								<div class="feature-screens">
									<img src="https://github.com/user-attachments/assets/d8094e02-0c77-4c4e-ae82-d32468af1674" alt="Properties">
								</div>
							</div>
						</div>
					</section>
					<section class="doc-section">
						<h3>Elevated access</h3>
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M12 22v-4"/><path d="M5 17H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h2l2-3h6l2 3h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2"/></svg>
								</div>
								<h3>Root, Shizuku and Dhizuku</h3>
								<p>Manage files that are normally off limits, including Android/data, obb and media on Android 11+.</p>
								<ul class="feature-list">
									<li>Root, Shizuku and Dhizuku backends, selectable in settings</li>
									<li>Native mpio daemon and multi-core parallel copy for fast root transfers</li>
									<li>With Shizuku, read locations like /storage/emulated and system folders</li>
									<li>Editors write back through root when needed</li>
									<li>Root directory is added to the sidebar in elevated mode</li>
								</ul>
								<div class="feature-screens">
									<img src="https://github.com/user-attachments/assets/87aa9d8d-d2ae-4430-a407-7bf69771e0a7" alt="Viewing /Android/data and /data/data with root">
								</div>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
								</div>
								<h3>Storage Access Framework</h3>
								<p>Reach app data without root through DocumentsProviders.</p>
								<ul class="feature-list">
									<li>Tools → Documents providers lists installed providers</li>
									<li>Open a provider in a pane like a regular folder, with the full pane UI</li>
									<li>Useful for /Android/data and locations injected by patchers</li>
									<li>Pin provider trees to the sidebar</li>
								</ul>
							</div>
						</div>
					</section>
					<section class="doc-section">
						<h3>Settings and appearance</h3>
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
								</div>
								<h3>Customization</h3>
								<p>The app adapts to how you work rather than the other way around.</p>
								<ul class="feature-list">
									<li>System, light, dark and black themes with Material You dynamic colors and accent color</li>
									<li>Custom fonts for the app and dialogs, adjustable list size, date and time format</li>
									<li>Per-pane startup folders, haptic feedback settings</li>
									<li>Customizable long-press file menu and bottom bar with buttons and shortcuts</li>
									<li>Create, import, export, and duplicate themes. Set runtime accent colors and 3D icons.</li>
									<li>Reorder sidebar sections and tools</li>
									<li>Export and import settings</li>
									<li>Languages: English, Russian, Simplified Chinese, Spanish, Indonesian, Arabic, Persian, Thai, Turkish, Vietnamese, German, French, Hindi, Italian, Japanese, Korean, and Portuguese</li>
								</ul>
								<div class="feature-screens">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/sidebar.png" alt="Sidebar with storage info">
								</div>
							</div>
						</div>
					</section>
					<div class="pager">
						<a href="${u('overview')}"><span class="pager-label">Previous</span><span class="pager-title">Overview</span></a>
						<a href="${u('network')}"><span class="pager-label">Next</span><span class="pager-title">Network</span></a>
					</div>`
	},
	'network': {
		title: 'Network - MP Manager',
		html: (u) => `
					<div class="doc-header">
						<h2>Network</h2>
						<p class="doc-intro">Open Network connections from the sidebar to use FTP, SFTP, WebDAV, and SMB. Saved profiles use Android Keystore encryption and can be pinned to the Storage section. Browse remote folders in either pane.</p>
					</div>
					<section class="doc-section">
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01"/><path d="M6 18h.01"/></svg>
								</div>
								<h3>FTP server</h3>
								<p>Turn the device into an FTP server so a computer can access its storage.</p>
								<ul class="feature-list">
									<li>Custom port, username and password</li>
									<li>Optional FTPS with explicit or implicit TLS</li>
									<li>Foreground notification keeps it running and stops it easily</li>
									<li>Save connection settings as profiles</li>
									<li>Copy or share the device IP</li>
									<li>Full server errors are shown when a connection fails</li>
								</ul>
								<div class="feature-screens">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/ftps.png" alt="FTP server dialog">
								</div>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
								</div>
								<h3>FTP client</h3>
								<p>Connect to an FTP server with optional FTPS and browse remote folders in either pane.</p>
								<ul class="feature-list">
									<li>Upload files from the device</li>
									<li>Save connection details as profiles and pin them under sidebar Storage</li>
									<li>Existing FTP profiles remain compatible</li>
								</ul>
								<div class="feature-screens">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/ftpc.png" alt="FTP client dialog">
								</div>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>
								</div>
								<h3>SFTP client and server</h3>
								<p>Connect to SFTP servers with a password or a private key. Set an optional host-key fingerprint to check the server identity.</p>
								<ul class="feature-list">
									<li>The client can save profiles and pin them to the sidebar.</li>
									<li>The server uses password authentication and shares a selected folder.</li>
									<li>Read the <a href="https://github.com/AbdurazaaqMohammed/MP-Manager/blob/main/docs/SFTP.md">SFTP guide</a> for setup and security details.</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="12" cy="12" r="10"/></svg>
								</div>
								<h3>WebDAV</h3>
								<p>Connect to a WebDAV server by entering an HTTP(S) collection URL.</p>
								<ul class="feature-list">
									<li>Supports HTTPS</li>
									<li>Browse, create, rename and delete entries</li>
									<li>Copy or move files and folders between a WebDAV location and the other pane</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><rect x="2" y="9" width="4" height="6" rx="1"/><rect x="18" y="9" width="4" height="6" rx="1"/><path d="M6 12h12"/><path d="M12 5v7"/></svg>
								</div>
								<h3>SMB</h3>
								<p>Connect to Windows and Samba shares with automatic server discovery.</p>
								<ul class="feature-list">
									<li>Accepts smb://server/share with optional custom port and domain/workgroup</li>
									<li>Discovers local servers via advertisements, Windows WS-Discovery and a bounded SMB2/3 scan</li>
									<li>SMB1 is not supported</li>
									<li>Server reported quotas and volume space are shown when available</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
								</div>
								<h3>Safety and limitations</h3>
								<p>Remote files are handled predictably.</p>
								<ul class="feature-list">
									<li>Saved credentials are encrypted with the Android Keystore</li>
									<li>Existing destinations are never silently overwritten</li>
									<li>Moves remove the source only after a successful transfer</li>
									<li>Opening a network file downloads a local copy for the built-in viewers; edits are not synced back automatically</li>
									<li>Network locations use the normal file list icons and customizable menu, without downloading thumbnails</li>
								</ul>
							</div>
						</div>
					</section>
					<div class="pager">
						<a href="${u('file-manager')}"><span class="pager-label">Previous</span><span class="pager-title">File Manager</span></a>
						<a href="${u('media')}"><span class="pager-label">Next</span><span class="pager-title">Media</span></a>
					</div>`
	},
	'media': {
		title: 'Media - MP Manager',
		html: (u) => `
					<div class="doc-header">
						<h2>Media</h2>
						<p class="doc-intro">Audio, video, images, and PDF files open inside MP Manager. The app can preview SVG, SVGZ, and Lottie files. Media operations respect recycle-bin and backup settings.</p>
					</div>
					<section class="doc-section">
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><polygon points="10 9 15 12 10 15 10 9"/></svg>
								</div>
								<h3>Audio and video player</h3>
								<p>Play audio and video files without leaving the app.</p>
								<ul class="feature-list">
									<li>Instant startup, sibling tracks load in the background</li>
									<li>Mini player with artwork, seek bar and controls plays in the background and expands into a full player</li>
									<li>Swipe to seek video frames during playback</li>
									<li>Keep the screen on while playing, configurable skip duration</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
								</div>
								<h3>Image viewer</h3>
								<p>Open images and swipe between pictures in the directory. EXIF metadata is shown for supported files, and images can be deleted or shared from the viewer.</p>
								<ul class="feature-list">
									<li>EXIF metadata shown and editable, including date taken</li>
									<li>Preview WhatsApp animated stickers with native Lottie support.</li>
									<li>MediaStore is rescanned automatically after metadata edits</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
								</div>
								<h3>Image editor</h3>
								<p>Edit images in single or batch mode, with backups according to your settings.</p>
								<ul class="feature-list">
									<li>Crop single or multiple images, standard or lossless JPEG quality</li>
									<li>Crop to a custom aspect ratio, with snapping guides and 90 degree rotation snapping</li>
									<li>Rotate, flip and resize images</li>
									<li>View and edit EXIF tags in single or batch mode</li>
									<li>Strip EXIF and other metadata from JPEG files</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
								</div>
								<h3>PDF and vector preview</h3>
								<p>Read PDF files in a full-screen viewer. Preview SVG and SVGZ images in the app.</p>
								<ul class="feature-list">
									<li>Move between PDF pages and zoom with pinch gestures.</li>
									<li>Use dark-mode inversion and eye-comfort mode.</li>
									<li>Preview native Lottie animations.</li>
								</ul>
							</div>
						</div>
					</section>
					<div class="pager">
						<a href="${u('network')}"><span class="pager-label">Previous</span><span class="pager-title">Network</span></a>
						<a href="${u('apk-tools')}"><span class="pager-label">Next</span><span class="pager-title">APK Tools</span></a>
					</div>`
	},
	'apk-tools': {
		title: 'APK Tools - MP Manager',
		html: (u) => `
					<div class="doc-header">
						<h2>APK Tools</h2>
						<p class="doc-intro">The most distinctive part of MP Manager. It covers the full life cycle of an APK: inspecting, installing, editing the manifest, dex and resources, signing, merging splits, patching with Xposed modules and dumping protected or Unity apps.</p>
					</div>
					<section class="doc-section">
						<h3>Inspect and install</h3>
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
								</div>
								<h3>APK information and install</h3>
								<p>Tap an APK to see its icon, name, version code and name, package name, signature schemes used (V1, V2, V3, V4) and whether it is protected. Full signature details are shown on press.</p>
								<ul class="feature-list">
									<li>Install regular and split APKs</li>
									<li>View files inside the APK</li>
									<li>For installed packages, APK and data directories are shown with root</li>
									<li>App details can be edited and refresh dynamically</li>
									<li>Candidate version code shown beside the version name</li>
								</ul>
								<div class="feature-screens">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/apkdialog.png" alt="APK info dialog">
								</div>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/></svg>
								</div>
								<h3>APK Extractor</h3>
								<p>Extract installed apps in batch and pull out specific parts: the app icon, resources.arsc, classes.dex, AndroidManifest.xml, base.apk, splits and native libs, as well as the launch activity.</p>
								<ul class="feature-list">
									<li>Merge split APKs into a single APK before extracting</li>
									<li>Share anything directly</li>
									<li>Pull down to refresh the app list</li>
									<li>With root: launch through an activity picker, force stop, disable or enable apps, clear data or uninstall</li>
									<li>Badges for split APKs and /data/app app directories</li>
								</ul>
								<div class="feature-screens">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/extract1.png" alt="App info">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/extract2.png" alt="Extraction options">
								</div>
							</div>
						</div>
					</section>
					<section class="doc-section">
						<h3>Privacy and protection checks</h3>
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>
								</div>
								<h3>Privacy and Invasiveness Audit</h3>
								<p>Scan APKs for tracking, hardware fingerprinting, surveillance probes, and log leaks.</p>
								<ul class="feature-list">
									<li>Choose Standard or Aggressive scan mode.</li>
									<li>Review scores and findings before you change an APK.</li>
									<li>Sanitize multi-DEX APKs and disable selected AI and WorkManager components.</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M12 2v20M2 12h20"/><circle cx="12" cy="12" r="9"/></svg>
								</div>
								<h3>APK protection checks</h3>
								<p>Check an APK for protection before you start an AntiSplit operation.</p>
							</div>
						</div>
					</section>
					<section class="doc-section">
						<h3>Sign, decompile and edit</h3>
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
								</div>
								<h3>Sign APK and split APKs</h3>
								<p>Sign APKs and split APKs with your own or the default (Debug) key. New keys can be generated inside the app.</p>
								<ul class="feature-list">
									<li>JKS and PKCS12 keystores, plus PK8/PEM keys</li>
									<li>Toggle and configure automatic signing after modification</li>
									<li>Use biometrics instead of entering the key password each time</li>
									<li>Key rotation and signature verification</li>
									<li>Preserves APK Signing Block v2/v3 when updating dex and entries without autosign</li>
									<li>Zipalign after signing</li>
								</ul>
								<div class="feature-screens">
									<img src="https://github.com/user-attachments/assets/15e71c8c-af20-4fb9-a650-92be8dffd7e3" alt="Signature settings">
								</div>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
								</div>
								<h3>Decompile, build and protect</h3>
								<p>All functions from <a href="https://github.com/REAndroid/APKEditor">REAndroid APKEditor</a> are available: decompile an APK, build an APK from a decompiled folder, merge splits (AntiSplit), refactor obfuscated resource names and protect.</p>
								<ul class="feature-list">
									<li>Merge split APKs, choosing which splits to include</li>
									<li>Keep or drop device specific splits, set compression level</li>
									<li>Sign the merged APK automatically</li>
									<li>Other APKEditor options can be configured before starting</li>
								</ul>
								<div class="feature-screens">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/decomp.png" alt="Decompiling">
								</div>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
								</div>
								<h3>Quick edit APK attributes</h3>
								<p>Change common attributes quickly in a dialog, or edit the manifest deeply from a tree view. A .bak backup is created on edit and can be restored.</p>
								<ul class="feature-list">
									<li>Change launcher icon, app name, install location, version code and name, min SDK and target SDK</li>
									<li>Edit every activity and property in the manifest from a tree view, including disabling entries</li>
								</ul>
								<div class="feature-screens">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/quick-edit.png" alt="Quick edit attributes dialog">
								</div>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
								</div>
								<h3>APK optimization and cloning</h3>
								<p>Optimize APKs by removing chosen files, with an editable default list of common tracker and metadata files. Clone an <a href="https://github.com/developer-krushna/ApkCloner">APK</a> with a new package name.</p>
								<ul class="feature-list">
									<li>Deep optimize mode for stronger reduction</li>
									<li>Use AAPT2 profiles to select screen densities, languages, ABIs, and SDK targets.</li>
									<li>APK data multiplexing (see below) can shrink the result further</li>
								</ul>
								<div class="feature-screens">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/clone.png" alt="Clone APK dialog">
								</div>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></svg>
								</div>
								<h3>APK data multiplexing</h3>
								<p>Multiplex (deduplicate) an APK by redirecting entries that are byte-identical to entries inside the stored embedded APK, so duplicated data is stored only once and the file shrinks.</p>
								<ul class="feature-list">
									<li>Reduces the size of patcher outputs and similar packages</li>
									<li>Signed in place with the V2/V3 raw-file signer using your key</li>
									<li>Preserves the deduplication after signing</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
								</div>
								<h3>Toast/Dialog Maker</h3>
								<p>Add a Toast or dialog message to activities in an APK, or remove all Toast calls from an APK at once by patching smali code.</p>
							</div>
						</div>
					</section>
					<section class="doc-section">
						<h3>Dex and resources</h3>
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M10 12.5 8 15l2 2.5"/><path d="m14 12.5 2 2.5-2 2.5"/><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>
								</div>
								<h3>Dex editing</h3>
								<p>Edit dex files with <a href="https://github.com/developer-krushna/Dex-Editor-Android">DEX Editor Pro</a>. When editing a dex file inside an APK you can choose which dex files to load. Saving asks whether to add the modified file back into the APK and sign it, with a .bak backup created.</p>
								<ul class="feature-list">
									<li>Add and import dex files, import smali folders, single-dex shortcut</li>
									<li>Dex to smali conversion runs in parallel and is about 20 times faster than before</li>
									<li>Saving starts in the background as soon as a change is made, so pressing save is near instant</li>
									<li>Search with match case, regex and exact match options, search history and string translation mode with API auto-translate</li>
									<li>ARSC type info, XML search overhaul and a view flowchart</li>
									<li>Find usages, find overriding methods and clear method actions</li>
								</ul>
								<div class="feature-screens">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/multidex.png" alt="Dex selection">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/dexe.png" alt="Dex Editor">
								</div>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>
								</div>
								<h3>Java decompilation and DEX browser</h3>
								<p>Decompile Java code with JADX. Browse multiple DEX files and trace a reference to its method.</p>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-4-4 4 4 0 0 0-4-4h-2M8 8v.01"/></svg>
								</div>
								<h3>ARSC editing</h3>
								<p>Edit resources.arsc with the built-in ARSC Editor or ARSC Editor Plus. Search by resource value or ID, browse the string pool, and get automatic backups on save.</p>
								<ul class="feature-list">
									<li>Search by value or ID, copy IDs and jump to an ID</li>
									<li>ARSC Editor Plus translation mode with side-by-side editing, add and delete entries</li>
									<li>Batch import and export of entries and whole string pools</li>
									<li>Floating resource querier for names, IDs and color values, plus number base conversion</li>
								</ul>
								<div class="feature-screens">
									<img src="https://github.com/user-attachments/assets/fcd7bf38-03d4-4fe9-abdb-3503180037ae" alt="ARSC Editor">
									<img src="https://github.com/user-attachments/assets/2ce11f22-b8e9-45b7-9185-0d5cbc821fb9" alt="ARSC Editor Plus">
								</div>
							</div>
						</div>
					</section>
					<section class="doc-section">
						<h3>Patching and dumping</h3>
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>
								</div>
								<h3>Xposed patcher</h3>
								<p>Patch an APK with <a href="https://github.com/JingMatrix/LSPatch">LSPatch</a> in integrated mode: an Xposed loader is embedded so the selected modules run standalone without a manager app. The output is signed with the key configured under Sign Settings.</p>
								<ul class="feature-list">
									<li>Embed module APKs so the patched app runs standalone</li>
									<li>Choose a signature bypass level</li>
									<li>Options include DocumentsProvider injection, fake-signature, GMS replacement, forcing cleartext traffic, overriding target SDK or version code and more</li>
									<li>Save and load patch profiles</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M18 22V4H6a2 2 0 0 0-2 2v16l3-2 2 2 2-2 2 2 2-2 3 2z"/></svg>
								</div>
								<h3>IL2CPP runtime dumper</h3>
								<p>Dump Unity IL2CPP games at runtime without root or hooking. libil2cppdumper.so is injected into the APK and loaded from a chosen class's static initializer. When the patched app runs, it writes a C#-like dump of every managed type (dump.cs) plus IDA/Ghidra scripts (script.json).</p>
								<ul class="feature-list">
									<li>Choose an injection point (Application class or an activity)</li>
									<li>No hooking or root needed on the target</li>
									<li>Optionally expose the dump through a DocumentsProvider</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M7 3 2 8l3 3 1.5-1.5L8 8l2 2 3-3-2-2 1.5-1.5L12 3z"/><path d="M17 21l5-5-3-3-1.5 1.5L17 16l-2-2-3 3 2 2-1.5 1.5L14 21z"/></svg>
								</div>
								<h3>Native library patcher</h3>
								<p>Patch native .so libraries with instruction stubs (port of LibPatcher) so a function returns a fixed value. Enter hex offsets from Ghidra, IDA or r2.</p>
								<ul class="feature-list">
									<li>Patch boolean, integer, long, float, double or void return values</li>
									<li>Multiple hex offsets, comma separated</li>
									<li>Supports armeabi-v7a and arm64-v8a</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
								</div>
								<h3>Jiagu unpacker</h3>
								<p>Dump and unpack apps protected with Jiagu (360 hardening) at runtime.</p>
								<ul class="feature-list">
									<li>Dump the decrypted dex from a running protected app</li>
									<li>Unpack reconstructed APKs</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>
								</div>
								<h3>Frida hook engine</h3>
								<p>Run Frida gadget inside an APK for dynamic instrumentation, with a script downloader.</p>
								<ul class="feature-list">
									<li>Inject the Frida gadget into an APK and configure it</li>
									<li>Commonly used for SSL unpinning and runtime analysis, replacing the removed dedicated SSL unpinning tool</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
								</div>
								<h3>Flutter modding tools</h3>
								<p>Inspect and patch Flutter apps: detect the Flutter engine, dump the app's snapshot data, and patch libflutter.so, including a BoringSSL based SSL pinning bypass.</p>
								<ul class="feature-list">
									<li>Flutter detection and snapshot handling</li>
									<li>Split archive management for app bundles</li>
								</ul>
							</div>
						</div>
					</section>
					<div class="pager">
						<a href="${u('media')}"><span class="pager-label">Previous</span><span class="pager-title">Media</span></a>
						<a href="${u('editors')}"><span class="pager-label">Next</span><span class="pager-title">Editors</span></a>
					</div>`
	},
	'editors': {
		title: 'Editors - MP Manager',
		html: (u) => `
					<div class="doc-header">
						<h2>Editors</h2>
						<p class="doc-intro">Text, hex and comparison tools for working with code, resources and binary files. Editors can be minimized and reopened in the right sidebar while you work in the file manager.</p>
					</div>
					<section class="doc-section">
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v5h5"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>
								</div>
								<h3>Text editor</h3>
								<p>A full text editor based on <a href="https://github.com/Rosemoe/sora-editor">Sora Editor</a> with a customizable bottom bar. Multiple files can be open at once in tabs.</p>
								<ul class="feature-list">
									<li>Syntax highlighting with TextMate scopes for many programming and config file types</li>
									<li>Import and export custom <code>.mtsx</code> and <code>.tmLanguage.json</code> syntax definitions.</li>
									<li>Use JSON translation mode, structured formatting, indent guides, and hanging indent.</li>
									<li>Regex find and replace with previous/next navigation</li>
									<li>Jump to line, line actions (duplicate, delete, case conversion), comment toggling, word wrap, read only mode</li>
									<li>Method and field list; click, long press and extra button actions are configurable</li>
									<li>Inline hex color preview for color values in code</li>
									<li>Binary Android XML (AXML) files are decoded for editing and re-encoded on save; plain XML detected as compiled resources can be saved back as binary AXML</li>
									<li>Editors minimize to the right sidebar with context-aware titles</li>
								</ul>
								<div class="feature-screens">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/axml.png" alt="AXML decoded in the editor">
								</div>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><path d="M11 18H8a2 2 0 0 1-2-2V9"/></svg>
								</div>
								<h3>Hex editor</h3>
								<p>View and edit any file in hex. Changes can be saved back directly.</p>
								<ul class="feature-list">
									<li>Goto offset, search, selectable encodings</li>
									<li>Paste data from hex, decimal, binary, ASCII or base64 text</li>
									<li>Search and replace as string, integer or other data types in either endianness</li>
									<li>Custom selection handles, real delete and paste operations</li>
									<li>Revert unsaved changes, close panels by pressing outside them</li>
								</ul>
								<div class="feature-screens">
									<img src="https://github.com/user-attachments/assets/62f82e7d-121f-4172-aaa7-bec697e70f39" alt="Hex editor">
								</div>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M10 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4"/><path d="M14 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 8h4"/><path d="M10 12h4"/><path d="M10 16h4"/></svg>
								</div>
								<h3>Compare tools</h3>
								<p>Compare two text files, two ZIP/APK files, two resources.arsc files, two dex files, or two folders. Select one item in each pane and the matching compare option appears in the file menu.</p>
								<ul class="feature-list">
									<li>DEX comparison summarizes added, removed, and changed classes. It supports word wrap, synchronized scrolling, and saved view modes.</li>
									<li>Ignore debug information, compilation optimizations, register counts and nop instructions</li>
									<li>Compare text with a minimap, split anchors, inline highlights, or a unified diff.</li>
									<li>Export and import dex comparison results in MT-compatible .mtcr format</li>
									<li>Open <code>.mtcr</code> and <code>.dexdiff</code> files in Compare DEX.</li>
									<li>Folder comparison in the right drawer</li>
								</ul>
								<div class="feature-screens">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/compared.png" alt="Comparing DEX">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/diff.png" alt="Diff view of file">
								</div>
							</div>
						</div>
					</section>
					<div class="pager">
						<a href="${u('apk-tools')}"><span class="pager-label">Previous</span><span class="pager-title">APK Tools</span></a>
						<a href="${u('tools')}"><span class="pager-label">Next</span><span class="pager-title">Tools</span></a>
					</div>`
	},
	'tools': {
		title: 'Tools - MP Manager',
		html: (u) => `
					<div class="doc-header">
						<h2>Tools</h2>
						<p class="doc-intro">Beyond file management, MP Manager bundles system, developer and utility tools. Most of them live in the sidebar and the Tools hub, and sections can be reordered to match how you work.</p>
					</div>
					<section class="doc-section">
						<h3>System</h3>
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
								</div>
								<h3>Command Shell</h3>
								<p>Run shell commands on the device from inside the app, with output shown in the tool.</p>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
								</div>
								<h3>Smart App Ops</h3>
								<p>A permission inspector that shows which operations apps actually perform, verified against the system rather than only declared permissions.</p>
								<ul class="feature-list">
									<li>Live search, refresh and alphabetical sorting</li>
									<li>Visible permission switches with a long-press kernel AppOps mode dialog</li>
									<li>Dual-layer UID and package level ignore enforcement</li>
									<li>Exact dumpsys verification and cached, fast loading</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
								</div>
								<h3>SetEdit</h3>
								<p>View and edit system, secure and global settings with a searchable overview grid, favorites and automatic refresh. Changes that affect the system ask for confirmation.</p>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
								</div>
								<h3>Partition dumper</h3>
								<p>Inspect and dump device partitions with root. Requires care: it writes real block devices.</p>
								<ul class="feature-list">
									<li>Backup and flash partitions, with image type detection</li>
									<li>Sparse image decompression</li>
									<li>Multi-select dumping, caching and a searchable list</li>
									<li>Safety alerts and confirmation before destructive actions</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/></svg>
								</div>
								<h3>System image mounting</h3>
								<p>Mount and browse filesystem images and block partitions as folders in the dual panes.</p>
								<ul class="feature-list">
									<li>Supports .img and .iso images and raw block partitions</li>
									<li>Mounts in the global namespace with root</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M6 2h12l2 6-8 14L4 8l2-6z"/><path d="M4 8h16"/></svg>
								</div>
								<h3>Boot image tools</h3>
								<p>Inspect, unpack, edit and repack Android boot images (boot image v0 to v4).</p>
								<ul class="feature-list">
									<li>Byte-for-byte exact repack with a dirty check</li>
									<li>Kernel and vendor_boot inspection</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
								</div>
								<h3>ARM64 disassembler</h3>
								<p>Inspect ELF files with Strings, Hex View, and ELF Tree tabs. Disassemble ARM64 instructions and demangle C++ symbols.</p>
								<ul class="feature-list">
									<li>Patch binary data and export hashes.</li>
									<li>Use AES, DES, and 3DES cryptography tools.</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M18 22V4H6a2 2 0 0 0-2 2v16l3-2 2 2 2-2 2 2 2-2 3 2z"/></svg>
								</div>
								<h3>OTA payload inspector</h3>
								<p>List and inspect the images inside an Android OTA payload.bin without extracting the whole package first.</p>
							</div>
						</div>
					</section>
					<section class="doc-section">
						<h3>Data</h3>
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
								</div>
								<h3>SQLite viewer and editor</h3>
								<p>Open SQLite databases with a table browser and an SQL query console.</p>
								<ul class="feature-list">
									<li>Edit rows in place</li>
									<li>Run arbitrary SQL queries against the open database</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h8"/></svg>
								</div>
								<h3>Logcat reader</h3>
								<p>Read the device log with background capture, so logs keep recording while you use other apps.</p>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
								</div>
								<h3>OCR</h3>
								<p>Copy text from the screen: capture a region of the display and extract the text in it, using an on-device model.</p>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
								</div>
								<h3>OTG and external drives</h3>
								<p>USB OTG drives and external HDDs are detected via UUID and root media_rw and appear as storage locations.</p>
							</div>
						</div>
					</section>
					<section class="doc-section">
						<h3>Utilities</h3>
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M5 12.55a11 11 0 0 1 5.17-9 2.7 2.7 0 0 1 3.66 0 11 11 0 0 1 5.17 9"/><path d="M2 12.5h20"/></svg>
								</div>
								<h3>Wi-Fi Manager</h3>
								<p>Shows the current connection with link speed, gateway, IP and MAC details, together with data usage for the device and the app.</p>
								<ul class="feature-list">
									<li>Read, search, export or share saved Wi-Fi passwords with root, including as a QR code</li>
									<li>Switch private DNS between saved profiles with one tap (root or WRITE_SECURE_SETTINGS)</li>
									<li>Quick settings tile cycles the profiles</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M12 3v18"/></svg>
								</div>
								<h3>Storage Manager</h3>
								<p>Shows mounted volumes with used and free space, the space used by files grouped by type, and the largest files on the device, which can be filtered by type and deleted.</p>
								<ul class="feature-list">
									<li>List and clear app caches with root or accessibility service</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/></svg>
								</div>
								<h3>Screen color picker</h3>
								<p><a href="https://github.com/codehasan/ScreenColorPicker">A floating overlay that reads colors anywhere on the screen.</a></p>
								<div class="feature-screens">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/colorpicker.png" alt="Screen color picker dialog">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/colorpicking.png" alt="Screen color picker active">
								</div>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
								</div>
								<h3>Layout inspector</h3>
								<p><a href="https://github.com/AbdurazaaqMohammed/Layout-Inspector">Inspect the view hierarchy of any app through a floating overlay window.</a></p>
								<div class="feature-screens">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/li.png" alt="Layout Inspector">
								</div>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
								</div>
								<h3>Command Helper</h3>
								<p>Create templates for commands that apply to any selected file, generated for several files at once.</p>
								<ul class="feature-list">
									<li>Placeholder variables documented inside the tool</li>
									<li>Preview, then copy or run in Termux, one by one or all at once</li>
									<li>Run command line tools like dex2c on files via MP Manager</li>
								</ul>
								<div class="feature-screens">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/cmdhp.png" alt="Profile creation">
									<img src="https://raw.githubusercontent.com/AbdurazaaqMohammed/MP-Manager/main/images/cmdh.png" alt="Generated command">
								</div>
							</div>
						</div>
					</section>
					<section class="doc-section">
						<h3>Developer and file tools</h3>
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M3 4h18v16H3z"/><path d="M3 8h18M7 6h.01M10 6h.01"/></svg>
								</div>
								<h3>Web Preview Studio</h3>
								<p>Find HTML, CSS, and JavaScript projects and preview them inside the app.</p>
								<ul class="feature-list">
									<li>Reload the preview as files change.</li>
									<li>Use the JavaScript console, responsive inspector, viewport profiles, and Eruda tools.</li>
									<li>Save projects in the preview library.</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M4 4h16v16H4z"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>
								</div>
								<h3>File Crypto and Decryption</h3>
								<p>Inspect a file to identify its encoding, compression, or encryption. Preview content, decrypt batches, and export reports.</p>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="9"/></svg>
								</div>
								<h3>Theme editor and theme packs</h3>
								<p>Create, import, export, and duplicate themes. Install data-only theme APKs and choose runtime accent colors.</p>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M4 4h16v16H4z"/><path d="M8 8h8M8 12h8M8 16h4"/></svg>
								</div>
								<h3>Tasks panel</h3>
								<p>Review background file operations in the right sidebar.</p>
							</div>
						</div>
					</section>
					<section class="doc-section">
						<h3>Plugins and tool packs</h3>
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
								</div>
								<h3>Plugins</h3>
								<p>Plugins are installed as regular Android apps and listed in the Plugins hub. A plugin can add entries to the sidebar, settings, file menu, text editor or the APK dialog.</p>
								<ul class="feature-list">
									<li>Each plugin runs in its own process with its own permissions, so it cannot read files unless storage access is granted to it</li>
									<li>The certificate fingerprint is confirmed against the one published by the developer on first use, with a warning if it ever changes</li>
									<li>Plugins can be trusted, disabled, updated, removed, or given a launcher shortcut</li>
									<li>A documented intent-based <a href="https://github.com/AbdurazaaqMohammed/MP-Manager/blob/main/docs/THIRD_PARTY_PLUGINS.md">plugin API</a> lets anyone build a plugin</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/></svg>
								</div>
								<h3>Tool packs</h3>
								<p>Tool packs are collections of small utilities downloaded inside the app, grouped into Media, Device, Network, Math, Text and Code, Notes and Random packs.</p>
								<ul class="feature-list">
									<li>Tone generator, metronome, recorder with screen recording, text to speech</li>
									<li>Device information, sensors, compass, bubble level, wallpaper maker, QR generator</li>
									<li>A calculator suite with converters, text and code tools, and random generators</li>
									<li>The pack catalog can be refreshed, packs updated or removed, and the hosting server changed</li>
								</ul>
							</div>
						</div>
					</section>
					<div class="pager">
						<a href="${u('editors')}"><span class="pager-label">Previous</span><span class="pager-title">Editors</span></a>
						<a href="${u('ai-mcp')}"><span class="pager-label">Next</span><span class="pager-title">AI and MCP</span></a>
					</div>`
	},
	'ai-mcp': {
		title: 'AI and MCP - MP Manager',
		html: (u) => `
					<div class="doc-header">
						<h2>AI and MCP</h2>
						<p class="doc-intro">MP Manager ships a built-in MCP (Model Context Protocol) server, similar to MT Manager's MCP feature but specialized for APKs. Connect any MCP-capable AI tool (Claude, Cherry Studio, on-device assistants and others) and drive the app's file, ZIP and APK engines through a conversation: you describe what you want, the AI calls MP Manager's tools.</p>
					</div>
					<section class="doc-section">
						<h3>Running the server</h3>
						<p>Start it from the sidebar (MCP Service) or the Tools hub. While it runs, a foreground notification keeps it alive and can stop it.</p>
						<ul class="plain">
							<li><strong>Streamable HTTP</strong> at <code>http://&lt;device&gt;:8787/mcp</code>, plus legacy <strong>SSE</strong> at <code>http://&lt;device&gt;:8787/sse</code></li>
							<li>On-device AI tools use <code>127.0.0.1</code>; tools on a computer use the LAN address shown while running</li>
							<li>Every tool result includes <code>structuredContent</code> for modern MCP clients</li>
						</ul>
					</section>
					<section class="doc-section">
						<h3>Tool groups</h3>
						<div class="feature-grid">
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
								</div>
								<h3>mp_file_*</h3>
								<p>File operations with byte-level control.</p>
								<ul class="feature-list">
									<li>List, read (text and paged binary), create, edit, search and append</li>
									<li>Find-and-replace (literal or regex), byte patching, truncation</li>
									<li>mkdir, copy, move, rename and permanent delete</li>
									<li>Upload (AI device to phone) and download (phone to AI device)</li>
									<li>Access-policy queries: what the AI may touch, and why</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M21 8V21H3V8"/><path d="M1 3h22v5H1z"/><path d="M10 12h4"/></svg>
								</div>
								<h3>mp_zip_*</h3>
								<p>Archive handling without leaving the conversation.</p>
								<ul class="feature-list">
									<li>List and read entries without extracting, integrity checks with password</li>
									<li>Create archives with compression level 0 to 9 and optional AES password</li>
									<li>Add, replace, delete and rename entries, extract whole archives or single entries</li>
									<li>Password-protected write and extract needs Android 8+; older devices fall back to the unencrypted java.util.zip engine</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
								</div>
								<h3>mp_apk_*</h3>
								<p>The specialty: a full APK editing session driven by AI.</p>
								<ul class="feature-list">
									<li>List installed apps and available APK files, open an APK by path or package</li>
									<li>Analyze: manifest, permissions, components, dex list, signing and certificates</li>
									<li>Decompile single classes to Java, class outlines and cross-references</li>
									<li>List, edit, add, delete and copy entries and string resources (ARSCLib)</li>
									<li>Rebuild (zipalign) and sign; Jiagu dump and unpack tools included</li>
									<li>The source APK is never modified: edits go to a session copy and builds are written to the home folder's output directory</li>
								</ul>
							</div>
							<div class="feature-card">
								<div class="feature-icon">
									<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
								</div>
								<h3>mp_apk_native_*</h3>
								<p>Native library analysis with no external dependency.</p>
								<ul class="feature-list">
									<li>Pure-Java ELF parser: sections, segments, symbols, imports, .rodata strings, address to offset mapping</li>
									<li>Built-in ARM64 and ARM32/Thumb instruction decoder for disassembly, call and branch overviews and cross-reference scans (x86 falls back to raw bytes)</li>
									<li>In-place patching of native strings and raw bytes, written back into the session APK for the normal build and sign flow</li>
								</ul>
							</div>
						</div>
					</section>
					<section class="doc-section">
						<h3>Security model</h3>
						<p>Access follows an ordered path rule system (read-only, read-write or deny, first match wins) managed in the service settings. The AI can query the rules but never elevate them.</p>
						<ul class="plain">
							<li>The home folder (default <code>/storage/emulated/0/MP Manager/mcp</code>, configurable) always has read and write access</li>
							<li>With no matching rule, shared storage is read-only and everything else is denied</li>
							<li>Optional bearer-token authentication is supported (off by default); auth does not encrypt traffic, so use a trusted network and never expose the port to the internet</li>
						</ul>
					</section>
					<div class="pager">
						<a href="${u('tools')}"><span class="pager-label">Previous</span><span class="pager-title">Tools</span></a>
						<a href="${u('changelog')}"><span class="pager-label">Next</span><span class="pager-title">Changelog</span></a>
					</div>`
	},
	'changelog': {
		title: 'Changelog - MP Manager',
		html: (u) => `
					<div class="doc-header">
						<h2>Changelog</h2>
						<p class="doc-intro">Releases are published on <a href="https://github.com/AbdurazaaqMohammed/MP-Manager/releases">GitHub Releases</a>. Older release notes are available there.</p>
					</div>
					<div class="changelog-entry">
						<h3>Unreleased (planned version 1.1.4)</h3>
						<div class="changelog-date"><a href="https://github.com/AbdurazaaqMohammed/MP-Manager/compare/1.1.2...main">Full diff since 1.1.2 on GitHub</a></div>
						<h4>Added</h4>
						<ul>
							<li>Add an APK Privacy and Invasiveness Audit. Choose Standard or Aggressive mode. Scan for tracking, hardware fingerprinting, surveillance probes, and log leaks.</li>
							<li>Add an SFTP client and server. The client supports password or private-key authentication and optional host-key checks. The server uses password authentication.</li>
							<li>Add an ARM64 disassembler with Strings, Hex View, and ELF Tree tabs, C++ demangling, binary patching, cryptography tools, and hash export.</li>
							<li>Add Web Preview Studio for HTML, CSS, and JavaScript projects. It includes live reload, a console, responsive inspection, viewport profiles, and Eruda tools.</li>
							<li>Add a full-screen PDF viewer with page navigation, pinch zoom, dark-mode inversion, and eye-comfort mode.</li>
							<li>Add File Crypto and Decryption tools. Detect encoding, compression, and encryption. Preview files, decrypt batches, and export reports.</li>
							<li>Add JADX Java decompilation, a multi-DEX browser, and a Trace to method action.</li>
							<li>Add AAPT2 optimization profiles and options for device density, language, ABI, and SDK targets.</li>
							<li>Add JSON translation mode, structured code formatting, custom syntax import and export, indent guides, and new syntax scopes.</li>
							<li>Add a customizable bottom bar, an in-app theme editor, theme packs, runtime accent presets, and a 3D icon setting.</li>
							<li>Add plugin hooks, consented metadata events, a standalone plugin SDK, and sample plugin and theme projects.</li>
								<li>Add zero-extract browsing and selective copy for archive and APK payload entries. Add cached ZIP password prompts, DocumentsProvider actions, and picker path memory.</li>
								<li>Add file tasks in the right sidebar, APK protection warnings, SVG/SVGZ rendering, and native Lottie previews.</li>
								<li>Add hook snippet generators, new overlay injector modes, string decryption, ABI pruning, Dex Anti Confuse, and MT JSON symbol import.</li>
							<li>Add German, French, Hindi, Italian, Japanese, Korean, and Portuguese translations.</li>
						</ul>
						<h4>Changed</h4>
						<ul>
							<li>Update dialogs, buttons, inputs, breadcrumbs, and color tokens to Material 3.</li>
							<li>Improve long-line editing, caches, background loading, Shizuku shell reuse, and root file operations.</li>
							<li>Add interactive input, streamed output, and a stop button to Command Shell. Move Command Shell to Tools.</li>
							<li>Handle Android 15 installer output that reports "Completed with warning".</li>
							<li>Improve DEX comparison with word wrap, synchronized scrolling, and saved view modes. Improve text comparison with a minimap and inline highlights.</li>
							<li>Replace the ELF inspector with the ARM64 disassembler.</li>
						</ul>
						<h4>Fixed</h4>
						<ul>
							<li>Fix ARSC editor crashes and save failures. Add separate save options for compiled AXML and plain XML.</li>
							<li>Fix bottom bar opening, back-to-exit behavior, and recycle-bin operations for root and Shizuku users.</li>
							<li>Fix DEX save, static-field defaults, debug information, and tab-state issues.</li>
							<li>Fix SMB connections, root and Shizuku backend isolation, and Shizuku access to Android/data.</li>
							<li>Fix garbled Chinese names in tar.gz archives, PDF rendering, zoom, and full-screen behavior.</li>
						</ul>
						<h4>Removed</h4>
						<ul>
							<li>Remove the Free Style collage studio and its supporting files.</li>
						</ul>
					</div>
					<div class="changelog-entry">
						<h3>1.1.2</h3>
						<div class="changelog-date"><a href="https://github.com/AbdurazaaqMohammed/MP-Manager/compare/1.1.1...1.1.2">Full diff on GitHub</a></div>
						<h4>Added</h4>
						<ul>
							<li>Integrated LSpatch patcher (integrated mode)</li>
							<li>Zip extraction with password support by @AuriSolCorues (<a href="https://github.com/AbdurazaaqMohammed/MP-Manager/pull/32">#32</a>)</li>
							<li>Copy file with path, cleaned signature info, minimal PDF and TTF support by @midopop-ux (<a href="https://github.com/AbdurazaaqMohammed/MP-Manager/pull/38">#38</a>)</li>
							<li>Dex editor add/import, ARSC type-info, XML search overhaul, video swipe seek and search highlights by @midopop-ux (<a href="https://github.com/AbdurazaaqMohammed/MP-Manager/pull/41">#41</a>)</li>
							<li>Smali folder import, single-dex shortcut, /data/app badges by @midopop-ux (<a href="https://github.com/AbdurazaaqMohammed/MP-Manager/pull/42">#42</a>)</li>
							<li><a href="https://github.com/AbdurazaaqMohammed/MP-Manager/commit/e36a05395c94577ebadcbf775642f0eda566d0bc">Arabic translation by Mido</a></li>
							<li>Turkish localization by @kyoyacchi (<a href="https://github.com/AbdurazaaqMohammed/MP-Manager/pull/84">#84</a>) and Vietnamese translation</li>
							<li>Russian translation updates by @Mechnik-Itachi (<a href="https://github.com/AbdurazaaqMohammed/MP-Manager/pull/76">#76</a>)</li>
							<li>Completed zh-rCN translations by @AuriSolCorues (<a href="https://github.com/AbdurazaaqMohammed/MP-Manager/pull/58">#58</a>)</li>
							<li>Haptic feedback settings by @Mechnik-Itachi (<a href="https://github.com/AbdurazaaqMohammed/MP-Manager/pull/85">#85</a>)</li>
							<li>Command Shell tool</li>
							<li>Smart App Ops permission inspector with live search and runtime verification</li>
							<li>SQLite database viewer and editor with SQL query console</li>
							<li>SetEdit system properties editor with favorites</li>
							<li>Partition dumper with backup, flash, multi-select and sparse image support</li>
							<li>Mount and browse filesystem images (.img, .iso) and block partitions</li>
							<li>Boot image unpack, edit and repack (boot image v0-v4)</li>
							<li>ELF inspector with readable code decompile and export</li>
							<li>OTA payload inspector</li>
							<li>Jiagu unpacker and IL2CPP dumper</li>
							<li>Frida hook engine</li>
							<li>MCP server (experimental)</li>
							<li>Logcat reader with background capture</li>
							<li>Free Style photo collage studio</li>
							<li>WebDAV and SMB support</li>
							<li>RAR extraction</li>
							<li>Zstandard (zst) compression and extraction</li>
							<li>Support for epub, docx, cbz, jar, aar and pak archives</li>
							<li>Split archive management and Flutter modding tools</li>
							<li>Use MP Manager as a file picker in other apps</li>
							<li>Full pane support for DocumentsProvider files, pin SAF trees and FTP profiles to the sidebar</li>
							<li>Third-party plugin API</li>
							<li>Dhizuku support</li>
							<li>Settings export/import</li>
							<li>EXIF and metadata editing (date taken, modified time), image resizing</li>
							<li>APK signer key rotation and verification</li>
							<li>Folder pinning</li>
							<li>Folder comparison in the right drawer</li>
							<li>Text file comparison</li>
							<li>Export and import dex comparison results in MT-compatible .mtcr format</li>
							<li>Bookmark menu actions, home screen shortcut creation and drag and drop reordering</li>
							<li>Dex editor string translation mode with API auto-translate, match case / regex / exact match filter options and search history</li>
							<li>Editors can be minimized and reopened in the right sidebar</li>
							<li>App details edit mode with dynamic refresh</li>
							<li>Share folders as ZIP and share mixed files and folders in one go</li>
							<li>Customize file menu and APK more-options menu items</li>
							<li>Real delete and paste in hex editor</li>
							<li>Inline hex color preview in the code editor</li>
							<li>Drawable XML preview</li>
							<li>WhatsApp animated (Lottie) sticker preview</li>
							<li>Magic byte detection for files without extension</li>
							<li>OTG USB and external drive detection</li>
							<li>Option for .bak files to show the restore dialog or open the original file type</li>
							<li>Determinate progress and improved loading dialogs</li>
							<li>Install info (analysis of installed/selected APK)</li>
							<li>Mark symlinks with link icon</li>
							<li>Recycle bin</li>
							<li>.prop syntax</li>
							<li>Long press feedback</li>
							<li>Folder size display mode (always / only in archive / never)</li>
							<li>APK data multiplexing</li>
						</ul>
						<h4>Changed</h4>
						<ul>
							<li>UI/UX enhancements by @midopop-ux (<a href="https://github.com/AbdurazaaqMohammed/MP-Manager/pull/33">#33</a>, <a href="https://github.com/AbdurazaaqMohammed/MP-Manager/pull/40">#40</a>, <a href="https://github.com/AbdurazaaqMohammed/MP-Manager/pull/45">#45</a>)</li>
							<li>About 20x faster dex to smali conversion via parallel streaming zip by @midopop-ux (<a href="https://github.com/AbdurazaaqMohammed/MP-Manager/pull/46">#46</a>)</li>
							<li>Dex editor save speed: saving starts in the background as soon as a change is made, so pressing save is near instant</li>
							<li>Multi-core parallel copy and native kernel stream pipe for Root and Shizuku transfers</li>
							<li>Native mpio root daemon for faster root file operations</li>
							<li>Native zstd multithreading with fast level 3 default</li>
							<li>Faster copy, cut, paste, delete, extract and compress operations</li>
							<li>Faster text and hex editors</li>
							<li>Lazy-load dex strings and reduce memory usage in archive, text and hex views</li>
							<li>Native MPIO scans for folder sizes and counts</li>
							<li>Media player starts instantly and loads sibling tracks in the background</li>
							<li>Same replace / skip / keep-both choices when moving as when copying</li>
							<li>Preserve APK Signing Block v2/v3 when updating dex and entries without autosign</li>
							<li>Dex search: compact dialog above the keyboard, line navigation, dimmed visited results, remembered regex state</li>
							<li>Search dialogs stay above the keyboard and remember their options</li>
							<li>Redesigned install dialog</li>
							<li>Material 3 design for split and merge dialogs</li>
							<li>Comprehensive file extension icons and TextMate syntax scopes for more file types</li>
							<li>Sidebar sections and tools can be reordered</li>
							<li>Unified back navigation with the parent row</li>
							<li>Removed NPatch, LSPatch is now the only Xposed patcher</li>
							<li>Renamed the Xposed patcher option to Signature killer &amp; xposed</li>
							<li>Updated app icon</li>
							<li>Improved APK info, APKS inspect, icon export and direct image viewing</li>
							<li>Improved deep optimize APK</li>
							<li>Show full FTP server errors</li>
							<li>Bottom bar buttons migrated to zero-symbol-input-view, improved find and replace</li>
							<li>Signature info on press of the signature field in the APK dialog</li>
							<li>Reduced lag when loading directories</li>
							<li>Improved copying/moving files with the same name</li>
							<li>Improved readable values and indentation in AXML</li>
							<li>Cleaned up the elevated access section, prompt to restart after changing theme</li>
							<li>Previous/next buttons for search in the text editor</li>
							<li>Dialog action buttons stay on one row</li>
							<li>FastScrollerRecyclerView with scroll grabber on folders with more than 50 items</li>
							<li>Show hash for files in a folder when checksums is selected on a folder</li>
							<li>Button to show the full error in a snackbar</li>
						</ul>
						<h4>Fixed</h4>
						<ul>
							<li>Root symlink fix and UI polish by @midopop-ux (<a href="https://github.com/AbdurazaaqMohammed/MP-Manager/pull/42">#42</a>, <a href="https://github.com/AbdurazaaqMohammed/MP-Manager/pull/45">#45</a>)</li>
							<li>Errors on previous tabs in the text editor and some files opening blank with Shizuku</li>
							<li>Directory loading with Shizuku</li>
							<li>Signing inside some nested zips</li>
							<li>Setting permissions with root</li>
							<li>Copying into zip</li>
							<li>Opening some zips with a different compression method</li>
							<li>Backup in zip</li>
							<li>Dex editor theme and classes not opening in class type search</li>
							<li>Install with Shizuku</li>
							<li>Some dex editor regex errors</li>
							<li>Root/Shizuku slowness on empty files</li>
							<li>Renaming a folder in zip and signing an APK after renaming a file in it</li>
							<li>Sidebar not scrolling in organize mode</li>
							<li>Ultra compress breaking extractNativeLibs</li>
							<li>Compression level not selectable in the antisplit dialog</li>
							<li>Signing an APK modifying the original</li>
							<li>Crash and theme in view flowchart in the dex editor</li>
							<li>Search with some characters with regex off in the dex editor</li>
							<li>Losing selection on app minimize</li>
							<li>Set app directory not being used</li>
							<li>Sharing zip entries</li>
							<li>Scroll position kept on reload</li>
							<li>Ripple not showing on long press of file items</li>
							<li>Material colors not used in system theme mode</li>
							<li>Copying large files with root</li>
							<li>Root listing hang; pull-to-refresh is async and skips size computation on /proc, /sys and /dev</li>
							<li>Pane navigation lock and root path trapping</li>
							<li>Android/data deletion reporting a failure after success</li>
							<li>Android/data move speed and cancel not working during move/copy</li>
							<li>Crash opening large binary XMLs in the text editor</li>
							<li>Dex editor not saving changes back to the APK</li>
							<li>Dex editor search not scrolling to results and exact string search from the strings tab</li>
							<li>Quick edit not applying min/target SDK changes</li>
							<li>Insufficient space error when installing</li>
							<li>Installing APKs with Chinese characters in the name</li>
							<li>AXML UTF-8 encoding preservation and file size increase on save</li>
							<li>Crash on corrupt binary XML string pools</li>
							<li>LZ4 block corruption</li>
							<li>.bak files not keeping the original modified time</li>
							<li>Opening the app from the home screen resetting to the main activity</li>
							<li>Crash on copy in layout inspector</li>
							<li>Pinned settings item in the sidebar not working</li>
							<li>Accent color not applying</li>
							<li>Text not visible when selecting files in light theme</li>
							<li>Navigation icons on Android versions below 8.1</li>
							<li>Checkbox and button rows overlapping with long translations</li>
							<li>Image and video thumbnails in physical root storage</li>
							<li>Repeated search showing 0 results</li>
							<li>Split merge running out of memory on large splits</li>
							<li>Root deletion progress on large folders</li>
							<li>Autocomplete window placement over the keyboard</li>
							<li>Progress bar getting stuck and showing wrong remaining time</li>
							<li>NoSuchFileException when creating a file with the name of a file just deleted</li>
							<li>Ownership and permission inheritance for root copies into shared storage</li>
							<li>Certificate email address formatting and ASN.1 DER string decoding</li>
							<li>Float rounding in XML dimension encoding</li>
							<li>Parent button not working inside zips</li>
							<li>AXML files outside zips not decoding</li>
							<li>Nested archive back navigation</li>
							<li>Creating .bak files for entries inside APKs</li>
							<li>Folder date and size not showing for root folders</li>
						</ul>
					</div>
					<div class="pager">
						<a href="${u('ai-mcp')}"><span class="pager-label">Previous</span><span class="pager-title">AI and MCP</span></a>
						<a href="${u('overview')}"><span class="pager-label">Back to</span><span class="pager-title">Overview</span></a>
					</div>`
	}
};
