# Specification

## Summary
**Goal:** Fix the 'Unable to load redirect configuration' error on the redirect page.

**Planned changes:**
- Ensure backend redirectUrl stable variable is initialized with a default value
- Verify the getRedirectUrl query function returns the stored URL correctly
- Fix frontend useRedirectUrl hook to properly deserialize backend response
- Add comprehensive error logging to the redirect query hook
- Confirm the query retry logic (3 retries with exponential backoff) functions correctly

**User-visible outcome:** The redirect page loads without errors and users are automatically redirected after the 5-second countdown completes.
