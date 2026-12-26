# OneFeedAPI Social Data Exporter

Convert saved RedNote, Douyin and WeChat results to spreadsheets. Open a JSON file, check the first record and export CSV or JSON. Repeated IDs are collapsed. Rows without identifiers stay separate. CSV includes Unicode support and protects common formula prefixes.

## Privacy and permissions

Sample data and imported files stay on this device. The extension reads only the file you choose. It does not read open tabs, page contents, cookies or browsing history. There are no analytics, advertisements or background tasks. Saved downloads stay on disk until you delete them.

The Chrome and Edge versions use access to https://onefeedapi.com/ for an optional live query. After you confirm the USD cap, a single request sends your chosen source, keyword or ID, bearer key, price limit and request identifier to OneFeedAPI for authentication, retrieval and billing. The service receives normal network metadata. The extension does not persist the key. [Service privacy policy](https://onefeedapi.com/privacy/). Live queries require an account and may cost credits. No other host is granted API access.

The Firefox offline edition has no host permissions and sends no data. It omits live queries entirely.

## Review steps

Choose Try sample. Two synthetic records appear in the export. Save CSV and inspect the Chinese titles. Open the saved JSON export again to reproduce the table. These actions need no account. In Chromium you can inspect Review cost and cancel before a request is sent.

Support is available at support@onefeedapi.com.
