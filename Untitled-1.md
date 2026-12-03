2026-07-03T03:55:46.627Z	Initializing build environment...
2026-07-03T03:55:51.690Z	Success: Finished initializing build environment
2026-07-03T03:55:52.389Z	Cloning repository...
2026-07-03T03:55:55.271Z	Restoring from dependencies cache
2026-07-03T03:55:55.277Z	Restoring from build output cache
2026-07-03T03:55:55.286Z	Detected the following tools from environment: npm@10.9.2, nodejs@22.16.0
2026-07-03T03:55:55.468Z	Installing project dependencies: npm clean-install --progress=false
2026-07-03T03:55:46.627Z	Initializing build environment...
2026-07-03T03:55:51.690Z	Success: Finished initializing build environment
2026-07-03T03:55:52.389Z	Cloning repository...
2026-07-03T03:55:55.271Z	Restoring from dependencies cache
2026-07-03T03:55:55.277Z	Restoring from build output cache
2026-07-03T03:55:55.286Z	Detected the following tools from environment: npm@10.9.2, nodejs@22.16.0
2026-07-03T03:55:55.468Z	Installing project dependencies: npm clean-install --progress=false
2026-07-03T03:56:07.208Z	
2026-07-03T03:56:07.208Z	added 156 packages, and audited 157 packages in 10s
2026-07-03T03:56:07.209Z	
2026-07-03T03:56:07.210Z	33 packages are looking for funding
2026-07-03T03:56:07.211Z	  run `npm fund` for details
2026-07-03T03:56:07.211Z	
2026-07-03T03:56:07.211Z	found 0 vulnerabilities
2026-07-03T03:56:07.440Z	Executing user build command: npm run build
2026-07-03T03:56:07.850Z	
2026-07-03T03:56:07.851Z	> portfolio-react@0.0.0 build
2026-07-03T03:56:07.852Z	> vite build
2026-07-03T03:56:07.852Z	
2026-07-03T03:56:08.462Z	vite v8.1.0 building client environment for production...
2026-07-03T03:56:08.919Z	
transforming...✓ 46 modules transformed.
2026-07-03T03:56:09.001Z	rendering chunks...
2026-07-03T03:56:09.074Z	computing gzip size...
2026-07-03T03:56:09.082Z	dist/index.html                     0.46 kB │ gzip:  0.30 kB
2026-07-03T03:56:09.083Z	dist/assets/profile-BQbDIgOA.jpg  386.33 kB
2026-07-03T03:56:09.083Z	dist/assets/index-DEKN8OEW.css     28.55 kB │ gzip:  5.72 kB
2026-07-03T03:56:09.084Z	dist/assets/index-In40No4t.js     237.04 kB │ gzip: 76.90 kB
2026-07-03T03:56:09.084Z	
2026-07-03T03:56:09.086Z	✓ built in 627ms
2026-07-03T03:56:09.136Z	Success: Build command completed
2026-07-03T03:56:10.160Z	Executing user deploy command: npx wrangler deploy
2026-07-03T03:56:11.928Z	npm warn exec The following package was not found and will be installed: wrangler@4.107.0
2026-07-03T03:56:32.794Z	
2026-07-03T03:56:32.794Z	 ⛅️ wrangler 4.107.0
2026-07-03T03:56:32.794Z	────────────────────
2026-07-03T03:56:33.409Z	
2026-07-03T03:56:33.410Z	Detected Project Settings:
2026-07-03T03:56:33.410Z	 - Worker Name: portfolio-react
2026-07-03T03:56:33.410Z	 - Framework: Vite
2026-07-03T03:56:33.410Z	 - Build Command: npm run build
2026-07-03T03:56:33.411Z	 - Output Directory: dist
2026-07-03T03:56:33.416Z	
2026-07-03T03:56:33.421Z	? Do you want to modify these settings?
2026-07-03T03:56:33.421Z	🤖 Using fallback value in non-interactive context: no
2026-07-03T03:56:33.432Z	
2026-07-03T03:56:33.432Z	📦 Install packages:
2026-07-03T03:56:33.432Z	 - wrangler (devDependency)
2026-07-03T03:56:33.432Z	
2026-07-03T03:56:33.436Z	📝 Update package.json scripts:
2026-07-03T03:56:33.436Z	 - "deploy": "npm run build && wrangler deploy"
2026-07-03T03:56:33.436Z	 - "preview": "npm run build && wrangler dev"
2026-07-03T03:56:33.436Z	
2026-07-03T03:56:33.436Z	📄 Create wrangler.jsonc:
2026-07-03T03:56:33.436Z	  {
2026-07-03T03:56:33.436Z	    "$schema": "node_modules/wrangler/config-schema.json",
2026-07-03T03:56:33.437Z	    "name": "portfolio-react",
2026-07-03T03:56:33.437Z	    "compatibility_date": "2026-07-03",
2026-07-03T03:56:33.437Z	    "observability": {
2026-07-03T03:56:33.437Z	      "enabled": true
2026-07-03T03:56:33.437Z	    },
2026-07-03T03:56:33.437Z	    "assets": {
2026-07-03T03:56:33.438Z	      "not_found_handling": "single-page-application"
2026-07-03T03:56:33.438Z	    },
2026-07-03T03:56:33.438Z	    "compatibility_flags": [
2026-07-03T03:56:33.438Z	      "nodejs_compat"
2026-07-03T03:56:33.438Z	    ]
2026-07-03T03:56:33.439Z	  }
2026-07-03T03:56:33.439Z	
2026-07-03T03:56:33.439Z	🛠️  Configuring project for Vite
2026-07-03T03:56:33.439Z	
2026-07-03T03:56:33.440Z	? Proceed with setup?
2026-07-03T03:56:33.442Z	🤖 Using fallback value in non-interactive context: yes
2026-07-03T03:56:47.249Z	├ Adding Wrangler files to the .gitignore file
2026-07-03T03:56:47.250Z	│ updated .gitignore file
2026-07-03T03:56:47.251Z	│
2026-07-03T03:56:47.251Z	[build] Running: npm run build
2026-07-03T03:56:47.505Z	[build] 
2026-07-03T03:56:47.505Z	[build] > portfolio-react@0.0.0 build
2026-07-03T03:56:47.505Z	[build] > vite build
2026-07-03T03:56:47.505Z	[build] 
2026-07-03T03:56:47.505Z	[build] 
2026-07-03T03:56:49.999Z	[build] vite v8.1.0 building client environment for production...
2026-07-03T03:56:50.004Z	[build] 
2026-07-03T03:56:50.028Z	[build] 
transforming...
2026-07-03T03:56:50.471Z	[build] ✓ 46 modules transformed.
2026-07-03T03:56:50.472Z	[build] 
2026-07-03T03:56:50.582Z	[build] rendering chunks...
2026-07-03T03:56:50.594Z	[build] 
2026-07-03T03:56:50.648Z	[build] computing gzip size...
2026-07-03T03:56:50.648Z	[build] 
2026-07-03T03:56:50.650Z	[build] dist/.assetsignore                  0.02 kB
2026-07-03T03:56:50.656Z	[build] dist/index.html                     0.46 kB │ gzip:  0.30 kB
2026-07-03T03:56:50.656Z	[build] dist/wrangler.json                  1.23 kB │ gzip:  0.62 kB
2026-07-03T03:56:50.656Z	[build] dist/assets/profile-BQbDIgOA.jpg  386.33 kB
2026-07-03T03:56:50.656Z	[build] dist/assets/index-DEKN8OEW.css     28.55 kB │ gzip:  5.72 kB
2026-07-03T03:56:50.657Z	[build] dist/assets/index-In40No4t.js     237.04 kB │ gzip: 76.90 kB
2026-07-03T03:56:50.657Z	[build] 
2026-07-03T03:56:50.657Z	[build] 
2026-07-03T03:56:50.658Z	[build] ✓ built in 654ms
2026-07-03T03:56:50.658Z	[build] 
2026-07-03T03:56:50.733Z	Using redirected Wrangler configuration.
2026-07-03T03:56:50.733Z	 - Configuration being used: "dist/wrangler.json"
2026-07-03T03:56:50.733Z	 - Original user's configuration: "wrangler.jsonc"
2026-07-03T03:56:50.733Z	 - Deploy configuration file: ".wrangler/deploy/config.json"
2026-07-03T03:56:51.352Z	🌀 Building list of assets...
2026-07-03T03:56:51.353Z	✨ Read 9 files from the assets directory /opt/buildhome/repo/dist
2026-07-03T03:56:51.367Z	🌀 Starting asset upload...
2026-07-03T03:56:53.196Z	🌀 Found 6 new or modified static assets to upload. Proceeding with upload...
2026-07-03T03:56:53.202Z	+ /index.html
2026-07-03T03:56:53.204Z	+ /assets/index-DEKN8OEW.css
2026-07-03T03:56:53.204Z	+ /icons.svg
2026-07-03T03:56:53.205Z	+ /assets/index-In40No4t.js
2026-07-03T03:56:53.206Z	+ /favicon.svg
2026-07-03T03:56:53.209Z	+ /assets/profile-BQbDIgOA.jpg
2026-07-03T03:56:54.235Z	Uploaded 2 of 6 assets
2026-07-03T03:56:54.283Z	Uploaded 4 of 6 assets
2026-07-03T03:56:54.489Z	Uploaded 6 of 6 assets
2026-07-03T03:56:54.491Z	✨ Success! Uploaded 6 files (1.29 sec)
2026-07-03T03:56:54.492Z	
2026-07-03T03:56:54.500Z	Total Upload: 0.33 KiB / gzip: 0.24 KiB
2026-07-03T03:56:55.384Z	Uploaded portfolio-react (4.18 sec)
2026-07-03T03:56:55.637Z	▲ [WARNING] You need to register a workers.dev subdomain before publishing to workers.dev
2026-07-03T03:56:55.639Z	
2026-07-03T03:56:55.645Z	
2026-07-03T03:56:55.645Z	✘ [ERROR] You can either deploy your worker to one or more routes by specifying them in your wrangler.json file, or register a workers.dev subdomain here:
2026-07-03T03:56:55.646Z	
2026-07-03T03:56:55.646Z	  https://dash.cloudflare.com/0f06617b51cfc63c11febe0a2b0e0546/workers/onboarding
2026-07-03T03:56:55.646Z	
2026-07-03T03:56:55.646Z	
2026-07-03T03:56:55.646Z	? Would you like to register a workers.dev subdomain now?
2026-07-03T03:56:55.646Z	🤖 Using fallback value in non-interactive context: no
2026-07-03T03:56:55.646Z	
2026-07-03T03:56:55.646Z	Cloudflare collects anonymous telemetry about your usage of Wrangler. Learn more at https://github.com/cloudflare/workers-sdk/tree/main/packages/wrangler/telemetry.md
2026-07-03T03:56:55.646Z	
2026-07-03T03:56:55.697Z	🪵  Logs were written to "/opt/buildhome/.config/.wrangler/logs/wrangler-2026-07-03_03-56-32_144.log"
2026-07-03T03:56:55.834Z	Failed: error occurred while running deploy command