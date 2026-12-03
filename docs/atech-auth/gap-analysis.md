# ATECH Auth Standard v2.2 vs Service Request Management (SRM) — gap analysis

Check mode: nothing in the application was changed. Every "exists today" statement below comes from code that was read; anything that could not be confirmed is marked "not verified".

## 1. Scope

- **Flows:** web flows W-01 … W-13 (13 flows, 253 steps). Mobile flows M-01 … M-17 are out of scope; they are named only where a web flow points at them.
- **Platform:** web, desktop 1440 and mobile web 390. The system has no mobile app.
- **System:** `D:\service-request` — Service Request Management (SRM), Next.js 16.4.6 app router with server actions, Prisma 6 + PostgreSQL, UI text through `t(th, lo, en)`.
- **Standard:** `C:\Users\Atech-0089\Pictures\ATECH-Auth-Skill.md`, ATECH Auth Standard **v2.2, dated 02/12/2026** (line 10). 1,075 lines; all of it was read.
- **Analysis date:** 03/12/2026. The working tree has uncommitted "department head" changes; they do not touch authentication and were left alone.

**Result in one line:** 0 flows match, 4 are partly there (W-01, W-06, W-08, W-11), 9 are missing, 0 flows must be removed as a whole. The three things the standard removes (backup codes, remember-device, a user's own "turn off 2FA") do not exist in SRM, so there is nothing to delete; the conflicts are things SRM has that the standard does not describe (section 4).

## 2. Flow table (W-01 … W-13)

Status: ✅ matches · 🟡 partly · 🆕 missing · ⛔ must be removed.

| Flow | Status | What exists today | What is missing | Rules | External service |
|---|---|---|---|---|---|
| **W-01** Login, 2FA off · enforced 2FA (rows 3–4) · idle logout (rows 5–6) | 🟡 | Email + password form (`src/components/password-login-form.tsx:16-39`), server action `passwordLogin` (`src/app/actions/auth.ts:29-61`). One message for every failure, so it does not say which field was wrong (`auth.ts:31`). Lock after 5 wrong passwords (`src/lib/login-rules.ts:4`, `8-12`), lock message with minutes left (`src/lib/login-messages.ts:4-10`, `auth.ts:43-45`). Success resets the counter and stores `lastLoginAt` (`auth.ts:57`). Signed-out visitors are sent to `/login?next=` (`src/proxy.ts:7-15`). | Phone **or** email (email only: `auth.ts:33-38`, input `type="email"`). Attempts left from the 3rd wrong try (R18). Lock is 10 min, not 15 (`login-rules.ts:5`); no disabled button or countdown. "ຈື່ການເຂົ້າສູ່ລະບົບ" checkbox and "ລືມລະຫັດຜ່ານ ?" link. Success toast. `login_success` and `account_locked` notifications. Rows 3–4: enforcement by role, 7-day banner, blocking dialog. Rows 5–6: idle warning and logout, reason shown on the login page. Red field borders (today one alert box above the form). | R1, R4, R10, R13, R15, R18, R23 | None for the screens · WhatsApp for the two notifications |
| **W-02** Enable Google Authenticator | 🆕 | Nothing. No TOTP code, no secret column, no QR library (`package.json:26-35`). `/profile` has no security section (`src/app/(app)/profile/page.tsx:71-101`). | Settings row "2-step" off/on, install step (both stores on desktop, one store on mobile web by OS), QR + manual key, 6-digit confirm, on at once with no backup codes, toast, `mfa_enabled` event. | R5, R19 | TOTP library + QR renderer (npm, no provider) · WhatsApp for the event |
| **W-03** Login with 2FA · can't use Authenticator · lost / stolen | 🆕 | Nothing. `passwordLogin` opens the session straight after the password (`auth.ts:58`). | Second step with 6-digit code and auto-submit, attempts left, lock; link "ໃຊ້ Google Authenticator ບໍ່ໄດ້?" → reasons → 2FA-reset request → sent; urgent lost/stolen page (log out every device, urgent reset, SIM stolen option) → sent. Needs a half-signed-in state between password and code, which the stateless session does not have (`src/lib/jwt.ts:34-36`). | R1, R4, R5, R22 | TOTP library · WhatsApp to notify Super Admins |
| **W-04** New device, 2FA off (A number match · B OTP) | 🆕 | Nothing. No device or browser is recorded; a session is only a signed cookie (`src/lib/session.ts:16-19`, `jwt.ts:16-22`). | Trusted-device record, "choose how to confirm", number shown on the new browser with 3-second polling and 5-minute expiry, confirm card on an existing browser, deny path, OTP by email or SMS with masked destination, `login_new_device` / `login_approval_request` / `login_denied` events. | R1, R2, R3, R12 | SMS · email · WhatsApp |
| **W-05** New device, 2FA on | 🆕 | Nothing (no 2FA, no devices). | 2FA code only (no approval, no OTP), device saved as trusted, info notification on the old devices, "recent activity" entry, the can't-use-Authenticator branch rows. | R4, R22 | TOTP library · WhatsApp |
| **W-06** Change password (2FA on / off) | 🟡 | Current / new / confirm form on `/profile` (`src/components/change-password-form.tsx:19-97`), action `changePassword` (`src/app/actions/users.ts:53-107`). Errors under each field: wrong current (`users.ts:81-84`), same as old (`users.ts:85-91`), confirm mismatch (`users.ts:75-77`). The browser that made the change stays signed in (`users.ts:104`); every older session ends (`login-rules.ts:28-32`, `src/lib/dal.ts:54`). Audit entry `PASSWORD_CHANGED` (`users.ts:100`). Wrong current password counts toward the lock (`users.ts:82`). | 2FA code before the form (path A). Strength bar, 5-rule checklist, red row + disabled save, generator "✦ ສ້າງລະຫັດໃຫ້" with copy / regenerate (rows 5–6). Server rule is only 8–128 characters (`src/lib/user-fields.ts:40-48`). The question "log out other devices?" — today all other devices are always signed out, with no choice. Device list. Toast. `password_changed` notification. A settings row "ຄວາມປອດໄພ". | R1, R6, R8, R21 | None for the screens · WhatsApp for the event |
| **W-07** Security notifications (in-app + WhatsApp) | 🆕 | No notification of any kind for the user. `AuditLog` is a change log for administrators and managers only (`src/lib/audit.ts:7-18`, `src/app/(app)/admin/audit/page.tsx:21`), and holds 2 auth actions: `PASSWORD_CHANGED`, `PASSWORD_RESET`. No toast component, no bell (`src/components/app-shell.tsx:100-135`). | One sender for all 15 events (in-app + WhatsApp queue), bell with red dot, "ກິດຈະກຳລ່າສຸດ" panel (380 px / full width), unread dots, light-green toasts, WhatsApp messages from the system's official account, failure never blocks sign-in. | §4 events 1–15, R12 | WhatsApp (Meta-approved templates) |
| **W-08** Super Admin · users · clear 2FA · reset password · add user · policy | 🟡 | User list with search, role and status filters, last sign-in (`src/app/(app)/admin/users/page.tsx:23-149`). Add user (`src/app/actions/admin-users.ts:82-120`), edit, deactivate (`admin-users.ts:122-173`), permanent delete only without history (`admin-users.ts:175-252`). Temporary password: an administrator types one or clicks "generate" (12 characters, no look-alikes) and copies it (`src/components/temporary-password-form.tsx:45-66`, `src/lib/temp-password.ts:4-26`); saving sets `mustChangePassword`, ends every session of that user and clears a lock (`admin-users.ts:278-285`); audit `PASSWORD_RESET` (`admin-users.ts:284`). Only an ADMIN, and not for themselves (`src/lib/permissions.ts:130-132`). | Row 1: clear 2FA with reason + the admin's own 2FA code, request banner above the table. Row 2: urgent lost/stolen handling, re-notify after 30 min. Row 3: system-generated password only, **24 h expiry**, send by WhatsApp / email / SMS to the account's own contacts, per-channel result with resend / copy, log of who · channel · time (today: who and when, no channel), status "must change" / "expired" in the list. Row 4: temp password and send options inside "add user" (today a new user gets no password: `admin-users.ts:104-107`). Row 5: security-policy dialog and session lifetime, "unlock all". The ⋮ row menu. "ຢືນຢັນແລ້ວ / ຍັງບໍ່ຢືນຢັນ" on contacts. | R1, R5, R11, R12, R13, R20, R22, R25 | WhatsApp · email · SMS (delivery) · TOTP library (admin's own code) |
| **W-09** PIN lock screen (web) | 🆕 | Nothing. No PIN column, no lock screen, no idle timer. | Settings row "PIN ລັອກໜ້າຈໍ", set 6-digit PIN typed on the keyboard (`KeyboardEvent.code`, Lao and Thai digits, `inputmode="numeric"` on mobile web), change PIN (2FA first when on), lock after 30 min idle with the page blurred behind, unlock without 2FA and without losing open forms, 5 wrong → logout, links forgot PIN / switch account / log out. Rows 3–4 ("PIN already set in the app") depend on a mobile app that SRM does not have (M-06, M-12). | R1, R4, R14, R15, R16 | None · WhatsApp for `pin_set` / `pin_changed` |
| **W-10** Forgot password (OTP by SMS / email) | 🆕 | Nothing. No link on the login page (`src/app/login/page.tsx:257-262`), no route; the proxy lets only `/login` and `/api/auth` through without a session (`src/proxy.ts:20`). A forgotten password is replaced by an administrator setting a temporary one. | Enter phone or email → account check with a plain "ບໍ່ພົບບັນຊີນີ້" → OTP to the channel typed, Ref on screen and in the message, resend after 60 s, 3 requests / hour per account and IP, 2FA step when on, new-password form with generator, everyone signed out, green box on the login page, `password_changed` by in-app + WhatsApp + email. Contact-Admin link. | R1, R2, R6, R8, R12, R17, R20, R21, R22 | SMS · email · WhatsApp (notification) |
| **W-11** First login with a temporary password + OTP verification | 🟡 | Signing in with a temporary password redirects to `/profile` (`auth.ts:60`); every other page and action sends the person back there until the password is replaced (`dal.ts:93-97`, `src/app/api/people/route.ts:13`). Banner on the page (`profile/page.tsx:28-37`). The new password must differ from the temporary one (`users.ts:85-91`). Saving clears the flag and ends all other sessions (`users.ts:95-104`). Log out is available in the sidebar (`app-shell.tsx:124-133`). | Step 1a: expiry after 24 h (nothing expires). Steps 2–3: OTP verification of the phone (WhatsApp, SMS fallback) and of the email. Step 4 as its own forced screen with only "log out" as a full-width secondary button — today it is the ordinary profile page inside the full menu, and the person **can edit their own phone there** (`users.ts:25-46`), which R20 forbids. Checklist, red rows, generator (rows 5–8). Step 5: toast, suggested setup of 2FA / PIN (skippable) and the blue reminder bar. `password_changed` notification. | R6, R10, R11, R20, R21, R23 | WhatsApp · SMS · email (steps 2–3) · none for steps 1, 4, 5 |
| **W-12** Contact Admin & report a problem (user) | 🆕 | Nothing for account help. Login-page error texts say "contact the administrator / the IT team" as plain text with no link (`login/page.tsx:59-89`). The application's own subject — service requests with comments, internal notes, assignee and SLA — is a different feature (section 4, item 13). | Contact dialog / bottom sheet (call · WhatsApp · request · office hours · "Admin never asks for your password or OTP"), logged-out request form with problem chips and callback number, 3 requests / hour per phone, logged-in help card in settings and avatar menu, report form with category, subject, detail, up to 3 screenshots and automatic browser/page info, "ຄຳຂໍຂອງຂ້ອຍ" list with status, thread, reply, "ແກ້ໄດ້ແລ້ວ". | R24 | None for the screens · WhatsApp / SMS for the result of a logged-out request |
| **W-13** Admin help desk inbox | 🆕 | Nothing. | Inbox ordered urgent → account → system → feedback, KPIs, SLA numbers, filters, search; drawer with requester matching, identity-check ticks that unlock change phone / temp password / clear 2FA, reply vs internal note, assignee, status, history; SLA reminders, auto-close after 3 days. | R22, R24, R25 | WhatsApp / SMS (notify logged-out users, urgent alerts to admins) |

**Counts:** ✅ 0 · 🟡 4 · 🆕 9 · ⛔ 0.

Not a flow but relevant to all of them: definition of done item 4 (desktop 1440 and mobile web 390, dialogs become bottom sheets). The existing sign-in and profile pages are responsive (Tailwind breakpoints in `login/page.tsx:145-190`); the README says the e2e suite checks 375 / 768 / 1280 px for overflow — **not verified** by running it. There is a `modal.tsx` component; whether it turns into a bottom sheet at 390 px was not verified.

## 3. Policy values

"Where it lives" is one of: hardcoded constant · environment variable · nothing. The standard wants every value read from one security policy that a Super Admin can change (§3 intro, §5, definition of done item 5). **SRM has no policy store at all**: every value below is a constant in code or does not exist.

| Setting (standard) | Standard value | SRM today | Where it lives |
|---|---|---|---|
| Wrong attempts before lock (R1, §5) | 5 | 5 | Hardcoded `MAX_FAILED_LOGINS` — `src/lib/login-rules.ts:4` |
| Lock duration (R1, §5) | 15 min | **10 min** | Hardcoded `LOCK_MINUTES` — `src/lib/login-rules.ts:5` (README line 385 documents 10) |
| What counts toward the lock (R1) | wrong password, 2FA code, OTP | wrong password at sign-in (`auth.ts:52`) and wrong current password when changing it (`users.ts:82`) | Code; 2FA and OTP do not exist |
| "Unlock all" button (§5) | present | none. A lock ends by time, by a successful sign-in (`auth.ts:57`), or when an admin sets a temporary password (`admin-users.ts:282`) | Nothing |
| Permanent lock after 3 locks in 24 h (R1, §5) | off, optional | none; lock history is not kept (the counter is reset to 0 at the lock, `login-rules.ts:11`) | Nothing |
| Wrong PIN 5 times (R1, R16) | web: logout | no PIN | Nothing |
| Message on a wrong password (R18) | no hint which field; attempts left from the 3rd try | no hint (`auth.ts:31`); attempts left never shown | Code |
| Temporary password lifetime (R11, §5, Q8) | 24 h | **never expires** | Nothing (`passwordChangedAt` is written at the reset, `admin-users.ts:282`, but nothing compares it) |
| Temporary password always forced (R11, Q8) | always, no checkbox | forced, no checkbox in the admin screen (`admin-users.ts:282`). Exception outside the UI: `npm run admin:create` forces it only with `--must-change` (`prisma/create-admin.ts:87-88`) | Code |
| Temporary password source (R11) | generated by the system | typed by the administrator, or generated in the browser on a button press: 12 characters, letters and digits without `0 O 1 l I`, **no symbol** (`temp-password.ts:4-6`, `temporary-password-form.tsx:59`) | Hardcoded `TEMPORARY_PASSWORD_LENGTH` |
| Temporary password delivery (R11, Q9) | WhatsApp + email ticked, SMS unticked, or copy (logged with channel) | copy by hand only; audit records who and when, not the channel | Nothing |
| Session lifetime (R13, §5) | 30 days | **7 days** | Hardcoded `SESSION_MAX_AGE_SECONDS` — `src/lib/jwt.ts:7`; cookie `maxAge` — `src/lib/session.ts:12` |
| "ຈື່ການເຂົ້າສູ່ລະບົບ" unticked → logout when the browser closes (R13) | checkbox on web | no checkbox; the cookie is always persistent for 7 days | Nothing |
| Idle logout, no PIN (R15, §5) | on, 10 min, 1-minute warning | none | Nothing |
| Idle with PIN → lock screen (R15, §5) | 30 min | none | Nothing |
| 2FA enforcement (R10, §5) | none / some roles / everyone, grace 7 days | none | Nothing |
| 2FA asked at every password login, no remember-device (R4, Q3) | always | no 2FA | Nothing |
| New-device confirmation (R3, §5) | on; request expires in 5 min, 3 numbers, wrong pick = deny | none | Nothing |
| Phone OTP channel (§5) | WhatsApp first, SMS fallback for first login; SMS for forgot password and new device | none | Nothing |
| OTP format (R2) | 6 digits, valid 5 min, resend after 60 s, Ref 4 characters | none | Nothing |
| Forgot-password OTP limit (R2) | 3 requests / hour per account and per IP | none. No IP or user-agent is read anywhere in `src/` (searched) | Nothing |
| OTP / notification content (R12, §4) | system name + purpose + code + Ref + expiry; no secrets in push / WhatsApp | none | Nothing |
| Password rule (R6) | ≥ 8, upper + lower + digit, not the same as the old one | ≥ 8 and ≤ 128 characters, not only spaces (`src/lib/user-fields.ts:40-48`); "not the same as the old one" only against the current password, and only for someone who has one (`users.ts:80-91`). **No upper / lower / digit rule.** | Hardcoded in the zod schema |
| New-password field (R21) | checklist ≥ 8 · upper + lower · digit · symbol · not the temp / old password; red row; save disabled; 12-character generator with copy / regenerate | one help line "at least 8 characters" (`change-password-form.tsx:59`); no symbol rule, checklist, strength bar or generator for the user | Nothing |
| Change password: other devices (R8) | user chooses | always signed out (`login-rules.ts:28-32`, `dal.ts:54`) | Code |
| Forgot password: everyone logged out (R8) | automatic | no forgot-password flow | Nothing |
| Help desk: contact phone, WhatsApp, office hours (R24, §5) | per-system settings | none | Nothing |
| Help desk: SLA and limits (R25, §5) | urgent 30 min · account 2 h · system 1 day · feedback 5 days · 3 requests / hour / phone · auto-close after 3 days | none for account help. (The request SLA in `src/lib/sla.ts` belongs to service requests, a different feature.) | Nothing |
| System name, logo, domain from one config value (line 12) | e.g. `APP_NAME` | `APP_NAME = "Service Request Management (SRM)"` — `src/lib/brand.ts:3`, used on the login page (`login/page.tsx:157`, `202`) | Hardcoded constant (one place) |
| Dates and times (line 14) | dd/mm/yyyy, HH:mm | `Intl.DateTimeFormat` with a short month name per language, e.g. "30 Oct 2026"; Thai shows the Buddhist year (`src/lib/labels.ts:68-70`, `86`) | Hardcoded options |

Other values the standard does not set but that will matter: password hashing is scrypt N=32768 (`src/lib/password-hash.ts:10`); the session cookie is `httpOnly`, `sameSite=lax`, and `secure` in production unless `COOKIE_SECURE="false"` (`session.ts:6-14`, `src/lib/env.ts:73-78`).

## 4. Things the standard removes, and conflicts

Stated plainly; none is resolved here.

**What the standard removes (v2.0 → v2.2, "How to use" step 7, §5 last row)**

| Removed by the standard | In SRM today |
|---|---|
| Backup codes | Do not exist. |
| "Remember this device / browser" (skip 2FA) | Does not exist. |
| A user's own "turn off 2FA" | Does not exist (there is no 2FA). |

Nothing has to be deleted for these three; they are limits on what gets built.

**What SRM has that the standard does not describe, or does differently**

1. **Google sign-in is the main way in.** The login page leads with "Sign in with Google" and offers email + password second (`login/page.tsx:205-262`); code in `src/lib/google.ts`, `src/app/api/auth/google/route.ts`, `.../callback/route.ts`, `src/lib/users.ts`. The standard has no single sign-on of any kind. A Google sign-in opens a session directly (`callback/route.ts:37-38`), so it would pass around the password lock, 2FA (R4 speaks only of "logs in with a password"), new-device confirmation and the 24-hour temp-password expiry.
2. **Accounts are created without an administrator.** A first Google sign-in from a domain in `ALLOWED_EMAIL_DOMAINS` creates an EMPLOYEE account, and `ADMIN_EMAILS` / `IT_STAFF_EMAILS` grant roles from the environment — `ADMIN_EMAILS` re-applies ADMIN at every sign-in (`users.ts:26-44`, `env.ts:61-66`). The standard knows only "Admin adds user" (R11).
3. **Accounts without a password.** A Google-only user has `passwordHash = null` and can set a first password from a signed-in session without proving anything else (`users.ts:80`, `profile/page.tsx:93-97`). The standard assumes every account has a password and verified contacts.
4. **Development "pick a name" sign-in.** `devLogin` signs in as any active user with no password (`auth.ts:64-73`), shown on the login page when `ENABLE_DEV_LOGIN="true"` (`login/page.tsx:265-286`); it can be switched on in production with a second variable (`env.ts:31-34`, `.env.example:43-48`). The Playwright suite signs in through it (`e2e/helpers.ts:20-29`). The standard has nothing like it.
5. **Sign-in by email only, not "phone or email".** The identifier is the unique email (`auth.ts:33-38`, `prisma/schema.prisma:102`). The phone is an optional contact field: free text up to 30 characters, not unique, not normalised (`schema.prisma:107`, `user-fields.ts:29-37`), and described to users as "contact phone" (`user-form.tsx:185`).
6. **Users edit their own phone.** `/profile` lets anyone change their phone (`users.ts:25-46`), including someone still holding a temporary password. R20 says the user cannot edit phone / email during first login and that verified contacts become unverified when an admin edits them; a user's own edit is not described.
7. **Three UI languages vs Lao verbatim.** Every text goes through `t(th, lo, en)`; Lao is the default (`src/lib/i18n.ts:15`), with a language switch on the login page (`login/page.tsx:191-193`). A unit test fails when a text has fewer than three languages (`src/lib/i18n.test.ts:54-56`). The standard supplies Lao copy only and says "Lao, verbatim".
8. **Roles.** SRM has EMPLOYEE, MANAGER, IT_STAFF, ADMIN (`schema.prisma:16-21`) and no "Super Admin". User management is open to ADMIN **and MANAGER** (`permissions.ts:53-55`, `dal.ts:106-110`); only ADMIN sets a temporary password (`permissions.ts:130-132`). The standard gives clear-2FA, reset, add-user, policy and the help desk to "Super Admin" / "Admin" without mapping them to anything.
9. **Temporary password typed by the administrator.** The standard says the system generates it and delivers it; SRM lets the administrator type any password of 8+ characters (`temporary-password-form.tsx:45-58`, `admin-users.ts:263`). Two more entry points sit outside the UI: `users:import` accepts a `temporaryPassword` in a JSON file (`prisma/import-users.ts:58`), and `admin:create` sets an administrator's password from a terminal (`prisma/create-admin.ts:69-105`).
10. **The forced-change screen is the normal profile page.** `/profile` renders inside the full application menu (`src/app/(app)/layout.tsx:11`), with contact details editable. R23 and W-11 step 4 describe a screen with no back / skip and only "log out".
11. **Changing a password always signs out every other device.** R8 and W-06 step 4 ask the user to choose. The session is a stateless signed token with no server-side record (`jwt.ts:16-22`); the only revocation is "issued before `passwordChangedAt`" (`login-rules.ts:28-32`). Signing out one chosen device, listing devices, "trusted browser", and "log out every device now" without a password change are not possible with it.
12. **Account-existence wording.** The login action is built so that every failure looks and takes the same (`auth.ts:20-31`, `48`). R17 / Q13 decided that forgot-password says "ບໍ່ພົບບັນຊີນີ້" plainly. The two stances will sit side by side.
13. **The help desk overlaps with what SRM already is.** SRM is itself a request system: `ServiceRequest` with assignee, SLA tier, `RequestComment.isInternal` (reply vs internal note) and `RequestEvent` history (`schema.prisma:164-255`), including a request type `ACCESS_ACCOUNT`. W-12 / W-13 describe a second, separate inbox with its own categories and SLA. A logged-out request cannot be a `ServiceRequest` as it stands, because `requesterId` is required (`schema.prisma:179`, `206`). The standard's list name "ຄຳຂໍຂອງຂ້ອຍ" is already the label of SRM's main menu item for a user's service requests (`layout.tsx:22`).
14. **Values that differ:** lock 10 min vs 15; session 7 days vs 30 (section 3).
15. **Date format:** short month names and the Buddhist year in Thai vs dd/mm/yyyy HH:mm (section 3).
16. **Plain-HTTP installations.** `COOKIE_SECURE="false"` is a documented option for a site served over http on a private network (`env.ts:68-78`, README line 452). The standard is silent; OTPs, 2FA codes and PINs would travel unencrypted there.
17. **A "Version Test until 06/11/2026" banner** sits on the login card (`login/page.tsx:20`, `195-198`). Not in the standard's login screen.
18. **No mobile app.** Parts of the standard assume one: W-09 rows 3–4 ("PIN already set in the app"), R16 "the same PIN as the app", W-04 step 4 "or push in the app", push as a channel in §4.

**Inconsistencies inside the standard itself (found while reading)**

- Section 8 points to "events (§3)" and "policy (§4)" (lines 1073, 1075); the events are §4 and the policy is §5.
- R3 says "3 numbers" (line 93); the W-04 screens show one 2-digit number, 42 (lines 720–721). Presumably the old device offers three choices; the web caption does not say so.
- §5 "Phone OTP channel" (line 151) keeps SMS for forgot password and new device "in the screens" while first login uses WhatsApp first.
- W-08 row 3 step 4 and row 4 step 3 send the user to "M-15" (lines 849, 855); for a web-only system the target is W-11.

## 5. Data model

Today (`prisma/schema.prisma`): `User` (lines 100–143) with `email` unique, `phone` optional free text, `googleSub`, `role`, `isActive`, `lastLoginAt`, and the five password columns added by migration `20261107000000_password_login` — `passwordHash`, `mustChangePassword`, `passwordChangedAt`, `failedLoginCount`, `lockedUntil` (lines 119–126). `AuditLog` (lines 267–281): actor, action, entity, entityId, summary, time. There is **no** session, device, OTP, notification, policy or help-desk table.

| Needed for | Would have to be added | Have now |
|---|---|---|
| Phone as a login identifier (W-01, W-10) | Normalised, unique phone (one format, e.g. E.164) | `phone String?`, not unique, free text |
| Verified contacts (R20, W-08, W-11) | `phoneVerifiedAt`, `emailVerifiedAt`; reset when an admin edits the contact | Nothing |
| 2FA (W-02, W-03, W-05, R5) | TOTP secret (encrypted at rest), `enabledAt`, last accepted time-step (replay guard), cleared-by / cleared-at / reason | Nothing |
| 2FA enforcement and grace (R10, W-01 rows 3–4) | Per-user grace start date (or role-change date); policy fields below | Nothing |
| Half-signed-in state (password ok, code pending; first-login steps 2–4; forgot-password steps) | A short-lived challenge record or a typed pre-auth token | Nothing; a session is all-or-nothing |
| Sessions and devices (W-04, W-05, W-06 step 4, R8, R13, R15, R22 "log out every device") | `Session` table: user, device / browser label, IP, created, last seen, expires, revoked, "remember me" flag, trusted flag; the cookie carries a session id | Stateless JWT; revocation only through `passwordChangedAt` |
| New-device confirmation (R3, W-04 A) | `LoginApproval`: user, new-device info, the number, expiry (5 min), status approved / denied / expired | Nothing |
| OTP (R2, R12, W-04 B, W-10, W-11) | `OtpCode`: user or typed destination, purpose, code hash, Ref (4 chars), channel, expires (5 min), attempts, last sent (60 s resend), request counters per account and IP | Nothing |
| Temp password lifecycle (R11, W-08 row 3, W-11 1a) | `tempPasswordExpiresAt` (or issued-at), issued-by; delivery log per channel: who · channel · sent / failed · time | `mustChangePassword` only; `AuditLog` row `PASSWORD_RESET` without channel |
| Lock history (R1 permanent lock, "unlock all") | Lock events or a rolling counter; a permanent-lock flag | `failedLoginCount`, `lockedUntil` |
| PIN (W-09, R16) | PIN hash, set-at, set-from (web / app + device label), failed-PIN counter, "PIN lock on for web" flag | Nothing |
| Security policy (§5, W-08 row 5) | One settings row or key-value table: 2FA enforcement mode + roles + grace days, lock tries + minutes, permanent lock on/off, idle on/off + minutes, PIN idle minutes, session days, temp-password hours, OTP channel order, new-device confirmation on/off, help-desk contact phone / WhatsApp / hours / SLA / limits | Nothing (constants in code) |
| Notifications (W-07, §4) | `Notification`: user, event type, level, text parameters, read-at, created; an outbox / queue row per external message (channel, template, status, attempts) | Nothing |
| Security event history ("ກິດຈະກຳລ່າສຸດ", W-05 step 4, W-08 history) | Either the `Notification` table or more `AuditLog` actions (login success / failure, lock, 2FA on / cleared, PIN, device approved / denied) with IP and device | `AuditLog` with 10 actions, 2 of them about passwords (`src/lib/audit.ts:7-18`); `actorId` is required, so an event with no signed-in actor cannot be written |
| 2FA-reset and urgent requests (R22, W-03 4b–4e, W-08 rows 1–2) | Request record: user, reason, note, urgent flag, "SIM stolen" flag, callback number, status, handled-by | Nothing |
| Help desk (R24, R25, W-12, W-13) | `HelpRequest`: number, category, subject, detail, status (waiting / in progress / done), priority, requester user **or** typed phone / email + callback number, matched account, assignee, SLA due, identity-check ticks, closed-at; `HelpMessage`: author, body, internal flag; attachments (up to 3 screenshots) and captured browser / page info; action history | Nothing for account help. `ServiceRequest` / `RequestComment` / `RequestEvent` serve service requests and require a signed-in requester |
| File storage for screenshots (R24) | Somewhere to keep uploads | No upload handling found in `src/` (searched for file inputs and multipart; none) |

## 6. External dependencies

| Dependency | Needed by | In the repository today |
|---|---|---|
| **SMS gateway** (Lao numbers; one Lao OTP ≈ 2 SMS; sender ID = system name) | W-04 B, W-10 phone path, W-11 fallback, optional temp-password delivery, results of logged-out help requests | No client, no configuration. Provider not chosen (standard, line 217). |
| **Email sender** (SMTP or an API) | W-04 B, W-10 email path, W-11 email verification, temp-password delivery, `password_changed` after forgot password | No client. The only outbound HTTP calls are to Google for sign-in (`src/lib/google.ts:9-11`). |
| **WhatsApp Business API account + Meta-approved Lao templates** (Utility for notifications; Authentication template for OTP, fixed text) | W-07 and every "ແຈ້ງເຕືອນ + WhatsApp" step, W-11 phone OTP first choice, temp-password delivery, alerts to Super Admins | No client, no templates. Open questions Q4 and Q10. |
| **Push** | App only (§4 column "Push (app)"). The web flows name push only as "or push in the app" | Not applicable: no mobile app, no web-push code. |
| **TOTP library and QR-code renderer** | W-02, W-03, W-05, W-06 A, W-08 (admin's own code), W-09 row 5, W-10 step 5 | Not installed. Dependencies are only `@prisma/client`, `jose`, `lucide-react`, `next`, `react`, `react-dom`, `server-only`, `zod` (`package.json:26-35`). An npm package, not an outside service. |
| **Background jobs / scheduler** | WhatsApp queue with retry, "1 day left" 2FA notice, urgent re-notify after 30 min, help-desk SLA reminders, auto-close after 3 days, clean-up of expired OTPs and approvals | None found: no queue or cron library in `package.json`, and no recurring job in `src/` (searched for cron and `setInterval`). Deployment is `next start` under pm2 or systemd (README line 448). |
| **File storage** for help-desk screenshots | W-12 | None found. |
| **Help-desk contact details** (IT phone, WhatsApp number, office hours) | W-12, R24 | Not configured anywhere. |
| **Figma file** `91MN9rl40auA0ZaAXAsq1y` for the exact look | Definition of done item 1 | Not opened in this analysis — screen look **not verified**; this report compares behaviour, copy sources, rules and values only. |

## 7. Proposed phases

Ordered so that everything that needs no outside provider comes first. Sizes: S ≈ days, M ≈ 1–2 weeks, L ≈ 2–4 weeks, XL ≈ more than a month, for one developer; they are rough.

| # | Phase | What a user gets | Flows / rules | Depends on | Size |
|---|---|---|---|---|---|
| 1 | **Policy store, password rules, lock values** | Passwords must have upper + lower + digit (+ symbol in the checklist); one shared new-password field with strength bar, checklist, red rows and the generator; "attempts left" from the 3rd wrong try; a 15-minute lock with countdown; "ຈື່ການເຂົ້າສູ່ລະບົບ"; 30-day session. Values come from a policy row an administrator can change, with "unlock all". | W-01 rows 1–2 (without notifications and the forgot link) · W-06 form and rows 5–6 · W-08 row 5 · R1, R6, R13, R18, R21 · DoD item 5 | Decisions on Super Admin role, languages, Google and dev sign-in | M |
| 2 | **Server-side sessions, in-app notifications, idle logout** | A list of signed-in devices; "log out other devices?" when changing a password; warning after 9 idle minutes and logout at 10 with the reason on the login page; a bell with "recent activity" and green toasts. All events go through one sender whose WhatsApp / SMS / email side is a queue with no provider yet. | W-01 rows 5–6 · W-06 steps 4–5 (2FA-off path complete) · W-07 in-app half · R8, R13, R15 · §4 sender | Phase 1 (policy values) | L |
| 3 | **Temporary password done the standard's way** | An administrator resets or adds a user and the system makes a 24-hour password, shown once to copy (logged); the list shows "must change" / "expired"; the user lands on a forced screen with only "log out", then sees the suggested security setup. | W-08 rows 3–4 (copy path) · W-11 steps 1, 4, 5, 1a, 4a, 4f, rows 3–8 (**without** OTP steps 2–3) · R10, R11 (copy), R23 | Phases 1–2 | M |
| 4 | **Authenticator 2FA** | Turn on 2-step sign-in with Google Authenticator from settings; a code at every password sign-in; "can't use Google Authenticator?" with a reset request and the urgent lost / stolen path; an administrator clears 2FA with their own code; roles under enforcement see the 7-day banner and then the blocking dialog; 2FA before changing a password. | W-02 · W-03 · W-05 (code path and info notice) · W-06 path A · W-08 rows 1–2 (inside the user screen) · W-01 rows 3–4 · R4, R5, R10, R19, R22 | Phase 2 (sessions for the pending-code state and "log out everywhere"), a TOTP + QR package | L |
| 5 | **PIN lock screen** | Set a 6-digit PIN in settings; after 30 idle minutes the page locks instead of logging out and unlocks from the keyboard without 2FA and without losing open work. | W-09 rows 1–2, 5–8 · R14, R15, R16 | Phases 2 and 4. Needs the decision whether SRM wants a PIN at all without an app | M |
| 6 | **Contact Admin and the help desk** | One "ຕິດຕໍ່ Admin" dialog everywhere; a short request form when locked out; "report a problem" and "my requests" when signed in; an inbox for administrators with priorities, SLA, identity checks and direct account actions. | W-12 · W-13 · W-08 row 2 as inbox entry · R24, R25 | Phases 2–4 (notifications, account actions), a scheduler for SLA and auto-close, file storage. Decision on how it sits next to SRM's own requests | L–XL |
| 7 | **OTP and outside channels** | Sign in with phone or email; forgot password by SMS or email; first login verifies the phone and the email; a new browser is confirmed from another device or by OTP; temporary passwords and security notices arrive by WhatsApp / email / SMS. | W-10 · W-04 · W-11 steps 2–3 · W-08 delivery options and results · W-07 WhatsApp half · W-01 phone identifier · R2, R3, R12, R17, R20, R11 (delivery) | **SMS gateway, email sender, WhatsApp Business account with approved templates** — none chosen. Also a normalised unique phone for every account | XL |

Phase 7 can be split per channel once providers exist: email alone already unlocks the email path of W-10, W-04 B and W-11 step 3.

## 8. Decisions needed

**Still open in the standard (section 6, lines 211–218)**

| # | Question | Standard's assumed value |
|---|---|---|
| Q4 | Is there a WhatsApp Business API account with Meta-approved Lao templates, and do messages go to the account phone? | Yes; queue the messages, never block sign-in. |
| Q10 | Can a WhatsApp OTP (Authentication template, fixed text) carry the purpose and Ref? | Send the code only by WhatsApp; SMS and email carry purpose + Ref. |
| — | Which SMS and email providers send OTPs (a Lao OTP ≈ 2 SMS)? | Not chosen; make the sender pluggable. |
| — | Help-desk SLA and limits? | Urgent 30 min · account 2 h · system 1 day · feedback 5 days (office hours) · 3 requests / hour / phone · auto-close after 3 days without reply — all configurable. |

**Found in this analysis (the standard gives no value unless stated)**

1. Does Google sign-in stay? If it stays: does a Google sign-in ask for the 2FA code, count as a "new device", and respect role enforcement?
2. Do accounts keep being created automatically from allowed Google domains and from `ADMIN_EMAILS` / `IT_STAFF_EMAILS`, or only by an administrator (R11)?
3. What happens to accounts that have no password (Google-only) — must they set one, and how do forgot-password and first-login apply to them?
4. Does the development "pick a name" sign-in stay for local work and the e2e suite, and may it still be switched on in production?
5. Which SRM role is "Super Admin"? May a MANAGER keep adding and editing users? Who may clear 2FA, edit the policy and work the help-desk inbox (ADMIN only, or IT_STAFF too)?
6. Which roles are under 2FA enforcement? (Standard: none / some roles / everyone, 7-day grace.)
7. Is "phone or email" wanted as the sign-in identifier in SRM? If yes: phone format, uniqueness, and what to do with accounts that have no phone or share one. R20 skips the email step when there is no email but says nothing about an account with no phone.
8. May users keep editing their own phone on the profile page? If yes, does an edit make it unverified and need a new OTP?
9. Languages: are the auth screens Lao only, or does someone supply Thai and English for every new text (the code and a unit test require all three)?
10. May an administrator still type a temporary password, or system-generated only (R11)? Same question for `users:import` and `admin:create`.
11. Confirm the two value changes on existing behaviour: lock 10 → 15 minutes, session 7 → 30 days. (Standard: 15 min and 30 days, changeable by Super Admin.)
12. Help desk: a separate module as in W-12 / W-13, or built on SRM's own requests? What is the list called, given that "ຄຳຂໍຂອງຂ້ອຍ" is already the menu name for service requests?
13. Is the web PIN lock (W-09) wanted in a system with no mobile app? If not, idle is always "10 minutes → logout".
14. New-device confirmation A (tap the number on an existing device) in a web-only system: keep it between two browsers, or offer OTP only? Or switch new-device confirmation off in the policy until phase 7?
15. Rollout for existing users: passwords that do not meet R6 / R21, contacts that were never verified, sessions issued under the old cookie — force a change at next sign-in, or apply the rules only to new passwords?
16. Help-desk contact values for SRM: IT phone, WhatsApp number, office hours.
17. Permanent lock after 3 locks in 24 h (standard: off) — build the switch now or leave it out?
18. Where do scheduled jobs run (SLA reminders, auto-close, "1 day left", message queue)? The current deployment is a single `next start` process.
19. Are installations over plain http (`COOKIE_SECURE="false"`) still allowed once OTPs, 2FA codes and PINs are in use?
20. Date format: dd/mm/yyyy HH:mm on the auth screens only, or across SRM?
21. Does the "Version Test" banner stay on the login card?
22. Clarifications to ask the standard's owner: the section 8 cross-references (§3 / §4 vs §4 / §5), "3 numbers" in R3 vs one 2-digit number in W-04, and which channel new-device and forgot-password OTPs use for a phone (SMS in the screens vs WhatsApp-first in the policy).

## 9. Line index of the standard

File: `C:\Users\Atech-0089\Pictures\ATECH-Auth-Skill.md` (1,075 lines).

| Part | Lines |
|---|---|
| Front matter and introduction | 1–16 |
| §1 How to use (find the flows, build, check mode, report) | 18–60 |
| §2 Scenario matrix | 62–83 |
| §3 Security rules R1–R25 | 85–115 |
| §4 Notification events 1–15, toasts | 117–140 |
| §5 Security policy | 142–155 |
| §6 Flow index, decisions, open questions | 157–218 (decided 179–209 · still open 211–218) |
| **§7 Screens — every row and step** | **220–1067** |
| §7a Mobile app, M-01 … M-17 (out of scope) | 224–629 |
| §7b Web, W-01 … W-13 | 631–1067 |
| W-01 Login, 2FA off · enforced 2FA · idle logout | 633–667 |
| W-02 Enable Google Authenticator | 669–683 |
| W-03 Login with 2FA · can't use Authenticator · lost / stolen | 685–712 |
| W-04 New device, 2FA off | 714–739 |
| W-05 New device, 2FA on | 741–770 |
| W-06 Change password | 772–813 |
| W-07 Security notifications | 815–827 |
| W-08 Super Admin · users · clear 2FA · reset · add user · policy | 829–860 |
| W-09 PIN lock screen | 862–908 |
| W-10 Forgot password | 910–980 |
| W-11 First login with a temporary password | 982–1028 |
| W-12 Contact Admin & report a problem | 1030–1059 |
| W-13 Admin help desk inbox | 1061–1067 |
| **§8 Definition of done** | **1069–1075** |

Mobile parts that web flows point at: M-03 2FA login and reset branches 281–305 · M-04 new device (push / WhatsApp side of number match) 307–333 · M-13 row 2 OTP message formats for SMS, email, WhatsApp 501–508 · M-15 first login with a temporary password 547–569 · M-16 forgot password (SMS and email shown in step 3) 571–611 · M-17 contact Admin 613–629.
