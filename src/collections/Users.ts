impox'})

 E   E],
 E   E],
/collections/Users.ts << 'EOF'
OF'
# payload-multipart-bug

Minimal reproduction for: Admin panel sends multipart/form-data for all save operations even when no files are attached.

## Steps to reproduce

1. `pnpm install`
2. `pnpm dev`
3. Open http://localhost:3000/admin
4. Create a user, log in
5. Go to Articles collection, create a new article
6. Fill in any fields (text only, no files)
7. Open browser DevTools → Network tab
8. Click Save
9. Observe the PATCH request uses `content-type: multipart/form-data` with the JSON wrapped in a `_payload` form field

## Expected behavior

Since no File or Blob objects are present in the form submission, the request should be sent as `application/json` with the JSON body directly.

## Actual behavior

The request is always sent as `multipart/form-data` regardless of whether files are present, wrapping the JSON in a boundary like:

```
------WebKitFormBoundary...
Content-Disposition: form-data; name="_payload"

{"title":"test","subtitle":"..."}
------WebKitFormBoundary...--
```

This causes false positives in WAF systems that inspect multipart bodies more aggressively than JSON bodies.
