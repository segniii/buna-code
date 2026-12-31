// Cloud save settings (see supabase/SETUP.md).
// Leave both values empty and cloud save stays switched off; everything else still works.
//
// The publishable key (it starts with sb_publishable_) is MEANT to be public: it can only call
// the three save functions in supabase/schema.sql, so it's safe to commit here.
// NEVER put a secret key (sb_secret_...), the old service_role key or your database password
// in this file or anywhere in the repo. The app refuses to start cloud save with a secret key.
window.BUNA_CLOUD = {
  url: 'https://fpxsirybrjvhzrmnovjt.supabase.co',
  publishableKey: 'sb_publishable_Y3XcFbWeEpCjKsqzC1yhrg_5e8GGTEi'
};

// Anonymous visitor counting with GoatCounter (no cookies, no personal data). See PRIVACY.md.
// Put your GoatCounter address here, like 'https://bunacode.goatcounter.com/count'. Leave it empty to switch counting off.
window.BUNA_ANALYTICS = {
  goatcounter: 'https://bunacode.goatcounter.com/count'
};

// Invite people to contribute? While this is false, the site hides the "Free and open source" section on the home page
// and the note asking for help with translation. Change it to true when you're ready for contributors.
window.BUNA_OPEN_FOR_CONTRIBUTORS = false;
