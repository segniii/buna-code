# Setting up cloud save

Cloud save lets learners keep their progress and code on a server and continue on another device, using a private save code. It stores no names, emails or accounts. Until it's set up, the rest of the app works normally and the Cloud save screen stays hidden.

It takes about 10 minutes, once.

## 1. Create a Supabase project (free)

1. Go to **supabase.com** and sign up. Signing in with GitHub works.
2. Click **New project**.
3. **Name:** `buna-code`.
4. **Database password:** click **Generate a password**, then save it in a password manager. You won't need it for the app. **Never** put it in the code or share it.
5. **Region:** pick the one closest to most of your learners.
6. Click **Create new project** and wait a minute or two.

## 2. Create the database table and functions

1. In your project, open **SQL Editor** in the left menu and click **New query**.
2. Copy everything from `supabase/schema.sql` in this repository and paste it in.
3. Click **Run**. You should see "Success. No rows returned".

You can run it again later. It's safe and only updates what changed.

## 3. Copy the two public values into `config.js`

1. Open **Project Settings → API Keys**. Copy the **Publishable key**, which starts with `sb_publishable_`.
2. Open **Project Settings → Data API** (or **API**). Copy the **Project URL**, which looks like `https://abcdefghijklmnop.supabase.co`.
3. Put them in `config.js`:

```js
window.BUNA_CLOUD = {
  url: 'https://abcdefghijklmnop.supabase.co',
  publishableKey: 'sb_publishable_...'
};
```

4. Commit and push. The site updates itself, and a **Cloud save** item appears in the menu.

**Only ever use the publishable key.** A secret key (`sb_secret_...`), the old `service_role` key or the database password must never go into this repository, which is public. The app refuses to start cloud save if it's given a secret key.

## Good to know

- **Free projects pause after about a week without visits.** If that happens, the app keeps saving on each device and shows "Couldn't save". Restore the project from the Supabase dashboard. Paid plans don't pause.
- **To see how many saves exist,** open **Table Editor → saves**. Each row is one learner's progress, under a scrambled (hashed) form of their code. Nobody, including you, can work out the code from it.
- **If a learner asks to delete their data,** they can do it themselves on the Cloud save screen ("Delete cloud copy").
- **To turn cloud save off,** empty the two values in `config.js` and push. Saved data stays in Supabase until you delete the project or the `saves` table.
