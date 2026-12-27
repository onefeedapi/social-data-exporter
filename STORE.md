# OneFeedAPI Social Data Exporter

Convert saved RedNote, Douyin and WeChat results to spreadsheets. Open a JSON file, check the first record and export CSV or JSON. Repeated IDs are collapsed. Rows without identifiers stay separate. CSV includes Unicode support and protects common formula prefixes.

## Privacy and permissions

Sample data and imported files stay on this device. The extension reads only the file you choose. It does not read open tabs, page contents, cookies or browsing history. There are no analytics, advertisements or background tasks. Saved downloads stay on disk until you delete them.

The Chrome and Edge versions use access to https://onefeedapi.com/ for an optional live query. After you confirm the USD cap, a single request sends your chosen source, keyword or ID, bearer key, price limit and request identifier to OneFeedAPI for authentication, retrieval and billing. The service receives normal network metadata. The extension does not persist the key. [Service privacy policy](https://onefeedapi.com/privacy/). Live queries require an account and may cost credits. No other host is granted API access.

The Firefox offline edition has no host permissions and sends no data. It omits live queries entirely.

## Review steps

Choose Try sample. Two synthetic records appear in the export. Save CSV and inspect the Chinese titles. Open the saved JSON export again to reproduce the table. These actions need no account. In Chromium you can inspect Review cost and cancel before a request is sent.

Support is available at support@onefeedapi.com.

## Finding posts from smaller creators

Try the sample and enable the filter. A post with 180 likes and 550 followers passes the default 100-like minimum and 0.2 likes per follower threshold. Adjust the 10,000 follower ceiling for your niche. This ratio can exceed one, since viewers need not follow the author. It does not measure reach. Exports contain only matches while enabled. RedNote search omits follower counts and Douyin can omit them. Import saved JSON with numeric author.followers and metrics.likes to include such posts. No profile lookups are made. Chromium requests carry a fixed browser-exporter label.

低粉高赞筛选只使用本地数据。缺少点赞数、粉丝数或粉丝为零的记录单独计数，关闭筛选可恢复原始列表。不会自动付费查询作者资料。
