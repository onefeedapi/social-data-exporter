# OneFeedAPI Social Data Exporter

Export RedNote notes and comments, Douyin videos and comments, or WeChat Official Account articles from a Chromium browser. No page scraping, tracking, background jobs or build step.

## Browser editions

Chrome and Edge share the Chromium package. The Firefox edition is an unsigned review build for local files only. Use temporary installation in about:debugging for Firefox testing. [Privacy and submission details](STORE.md). Run python3 package.py to build both archives.

## Try it offline

1. Download [the Chromium release ZIP](https://github.com/onefeedapi/social-data-exporter/releases/latest), unzip it and open `chrome://extensions`. Enable Developer mode, select **Load unpacked** and choose the folder containing manifest.json. This is a manual install.
2. Click the extension and choose **Try sample**. The two example posts contain different metrics. Save JSON for lossless item fields or CSV for a spreadsheet.
3. Choose **Open JSON** to load a saved response under 5 MB. Accepts an array, `items` or `data.items`. Try a [WeChat fixture](https://github.com/onefeedapi/wechat-api/blob/main/sample.json). Its two entries have the same ID, so the export keeps the first.

Import one source at a time. Rows without IDs are preserved. Quote long IDs in JSON. CSV uses UTF-8 with BOM, serializes nested values as JSON and prefixes potentially executable cells and sensitive numeric strings with an apostrophe. Import ID columns as text. JSON export contains the selected rows only, without pagination or billing metadata. Check the data before sharing files.

## Optional live request in Chrome and Edge

Get a key from the [console](https://onefeedapi.com/en/console/?utm_source=github&utm_medium=referral&utm_campaign=browser-exporter). Choose **Fetch one page**, pick the source, enter a keyword or ID and set the maximum USD charge per request. Approve the price cap only if you want to spend credits. Empty successful pages may be billable. No retries or automatic pagination. Check usage before retrying a timeout.

Only the live action uses the host permission for https://onefeedapi.com/. The request includes the input, bearer key, price cap and a fresh idempotency key. No account cookies or permanent key storage. Keep the popup open until you save the file. Closing it clears the preview and does not guarantee cancellation.

[RedNote search](https://onefeedapi.com/apis/xiaohongshu/notes/search/?utm_source=github&utm_medium=referral&utm_campaign=browser-exporter) · [Douyin search](https://onefeedapi.com/apis/douyin/videos/search/?utm_source=github&utm_medium=referral&utm_campaign=browser-exporter) · [WeChat articles](https://onefeedapi.com/apis/wechat_mp/accounts/articles/list/?utm_source=github&utm_medium=referral&utm_campaign=browser-exporter)

## Test

Run `node --test core.test.mjs` with Node.js 22. All requests in the tests use local fixtures.

## Finding posts from smaller creators

Try the sample and enable the filter. A post with 180 likes and 550 followers passes the default 100-like minimum and 0.2 likes per follower threshold. Adjust the 10,000 follower ceiling for your niche. This ratio can exceed one, since viewers need not follow the author. It does not measure reach. Exports contain only matches while enabled. RedNote search omits follower counts and Douyin can omit them. Import saved JSON with numeric author.followers and metrics.likes to include such posts. No profile lookups are made. Chromium requests carry a fixed browser-exporter label.

低粉高赞筛选只使用本地数据。缺少点赞数、粉丝数或粉丝为零的记录单独计数，关闭筛选可恢复原始列表。不会自动付费查询作者资料。
