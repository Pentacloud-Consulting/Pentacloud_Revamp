# 🚀 Pentacloud — Deployment Guide (pentacloud.me & pentacloud.si)

> Share this file to trigger a full Git → Server deployment to **https://pentacloud.me** and **https://pentacloud.si**

---

## 📦 Project Info

| Key | Value |
|-----|-------|
| **Project** | Pentacloud Consulting Website (Global / `.me` & Slovenia / `.si`) |
| **Framework** | Next.js 16.2.4 (Turbopack) |
| **Repo** | `https://github.com/Pentacloud-Consulting/Pentacloud_Revamp.git` |
| **Branch** | `main` |
| **Local Path** | `c:\Users\zuhaib\OneDrive\Desktop\Office Websites\Pentacloud Consulting SEO` |

---

## 🖥️ Server Info

| Key | Value |
|-----|-------|
| **Host** | `31.97.207.239` |
| **User** | `root` |
| **Password** | `Pentacloud@2026` |
| **App Directory** | `/var/www/pentacloud` |
| **Port** | `4000` |
| **Process Manager** | PM2 (`pentacloud`, id: 4) |
| **Domains** | `https://pentacloud.me` & `https://pentacloud.si` |

> ⚠️ **DO NOT confuse with `.in` project!**
> - `.me` & `.si` → `/var/www/pentacloud` → port `4000` → repo: `Pentacloud_Revamp.git`
> - `.in` → `/var/www/pentacloud-india` → port `4001` → repo: `Pentacloud_Global.git`
> - **Never deploy `.me` code to `.in` or vice versa.**

---

## 🌐 Dual Domain Architecture (`pentacloud.me` + `pentacloud.si`)

This single Next.js app on port `4000` serves **both** domains dynamically:

| Feature | `pentacloud.me` | `pentacloud.si` |
|---------|-----------------|-----------------|
| **Display Name in UI** | `pentacloud.me` | `pentacloud.si` |
| **Dashboard (`/dashboard`)** | ✅ Full Access (Admin / Posting) | 🚫 **Blocked & Disconnected** (Redirects to `/`) |
| **Blogs (`/blogs` & `/blogs/[slug]`)** | ✅ Live Fetch from Supabase | ✅ Live Fetch from Supabase (staying on `.si` URLs) |
| **Sitemap & SEO Metadata** | Generates `https://pentacloud.me/...` | Generates `https://pentacloud.si/...` |
| **SSL Certificate** | Let's Encrypt | Let's Encrypt |

---

## ⚡ Deploy Instructions (for AI)

When the user says **"deploy"** or **"push to domain"**, follow these exact steps:

### Step 1 — Check Git Status
```powershell
git status
```

### Step 2 — Stage & Commit All Changes
```powershell
git add .
git commit -m "feat: <describe changes here>"
```

### Step 3 — Push to GitHub
```powershell
git push origin main
```

### Step 4 — Run Deploy Script
```powershell
python deploy_now.py
```
> The script is located at the project root: `deploy_now.py`  
> It handles: `git pull` → `npm install` → `npm run build` → `pm2 restart pentacloud`

### Step 5 — Verify Both Domains
Check that the output contains:
- ✅ `✓ Compiled successfully`
- ✅ `✓ Ready in Xms`
- ✅ `<title>Pentacloud Consulting...</title>` in the curl test for both `pentacloud.me` and `pentacloud.si`.

---

## 🛡️ Pre-Deploy Safety Check (IMPORTANT)

Before running `deploy_now.py`, verify the server git remote is correct:

```python
# Run this SSH check before deploying:
# cd /var/www/pentacloud && git remote -v
# Expected output must contain: Pentacloud_Revamp.git
# If it shows Pentacloud_Global.git → run fix_me_deploy.py first!
```

If the remote is wrong, run:
```powershell
python fix_me_deploy.py
```

---

## 🗂️ Script Locations

| Script | Purpose |
|--------|---------|
| `deploy_now.py` | Standard deploy: pull → build → restart `pentacloud` |
| `setup_si_domain.py` | Configures Nginx & Let's Encrypt SSL for `pentacloud.si` |
| `fix_me_deploy.py` | Fix wrong git remote + full redeploy (use when server has wrong code) |
| `check_ports.py` | Verify which app is on which port |
| `check_git.py` | Inspect git remotes on server |

---

## 🌐 DNS Records (Hostinger)

### 1. `pentacloud.me`
| Type | Name | Value | Status |
|------|------|-------|--------|
| A | `@` | `31.97.207.239` | ✅ Set |
| A | `www` | `31.97.207.239` | ✅ Set |

### 2. `pentacloud.si`
| Type | Name | Value | Status |
|------|------|-------|--------|
| A | `@` | `31.97.207.239` | ✅ Set |
| CNAME | `www` | `pentacloud.si` | ✅ Set |

---

## 📋 Pages / Routes

| Route | Behavior on `.me` | Behavior on `.si` |
|-------|-------------------|-------------------|
| `/` | Public Home | Public Home |
| `/about` | Public About | Public About |
| `/blogs` | Public Blogs List | Public Blogs List |
| `/blogs/[slug]` | Public Blog View | Public Blog View |
| `/contact` | Public Contact | Public Contact |
| `/career` | Public Careers | Public Careers |
| `/services/*` | Public Services | Public Services |
| `/dashboard` | 🔐 Admin Dashboard | 🚫 Blocked (Redirects to `/`) |
| `/dashboard/*` | 🔐 Admin Dashboard Pages | 🚫 Blocked (Redirects to `/`) |
| `/api/*` | API Endpoints | API Endpoints |
| `/sitemap.xml` | Dynamic (`pentacloud.me`) | Dynamic (`pentacloud.si`) |
| `/image-sitemap.xml` | Dynamic (`pentacloud.me`) | Dynamic (`pentacloud.si`) |

---

## 🔧 Troubleshooting

| Issue | Fix |
|-------|-----|
| `.me` or `.si` shows `.in` project design | Run `python fix_me_deploy.py` — wrong git remote on server |
| `/dashboard` opens on `.si` | Verify `src/proxy.ts` is running and checks `x-current-domain` / host |
| `Failed to find Server Action` in PM2 logs | Normal after deploy — old browser tabs, clears itself |
| SSL Error on `pentacloud.si` | Run `python setup_si_domain.py` to renew/re-issue certbot cert |
| Build fails | Check `npm run build` output for TypeScript errors |
| App not responding | Run `pm2 restart pentacloud` manually via SSH |
| Domain still showing old site | Hard refresh `Ctrl+Shift+R` or clear browser cache |

---

## 🔀 Project Server Structure

```
Server: 31.97.207.239
│
├── /var/www/pentacloud        → port 4000 → pentacloud.me & pentacloud.si → Pentacloud_Revamp.git  ← THIS PROJECT
└── /var/www/pentacloud-india  → port 4001 → pentacloud.in                 → Pentacloud_Global.git  ← DO NOT TOUCH
```
