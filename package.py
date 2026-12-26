"""Build store packages from reviewed source, using only the Python standard library."""
import json
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parent
for edition in ('chromium','firefox'):
    manifest = json.loads((root/'manifest.json').read_text())
    files = {f:(root/f).read_text() for f in ('popup.html','popup.mjs','core.mjs')}
    if edition == 'firefox':
        del manifest['host_permissions']
        manifest['name'] = 'OneFeedAPI Social Data Exporter Offline'
        manifest['description'] = 'Convert saved RedNote, Douyin and WeChat JSON to CSV locally. No account or network access required.'
        manifest['browser_specific_settings'] = {'gecko':{
            'id':'exporter@onefeedapi.com','strict_min_version':'140.0',
            'data_collection_permissions':{'required':['none']}}}
        html=files['popup.html']
        files['popup.html']=(html[:html.index('<details>')]+html[html.index('</details>')+10:]).replace('a saved file or a live source','a saved file')
        js=files['popup.mjs']
        files['popup.mjs']=(js[:js.index('sources.forEach')]+js[js.index('async function load'):js.index("el('run').onclick")]+js[js.index('for (const format'):]).replace('sources,selectRows,csv,query','selectRows,csv')
        core=files['core.mjs']
        files['core.mjs']=core[core.index('export function selectRows'):core.index('export async function query')]
        assert not any('fetch(' in v or 'https://' in v for v in files.values())
    with ZipFile(root/('onefeedapi-'+edition+'.zip'),'w',ZIP_DEFLATED) as z:
        z.writestr('manifest.json',json.dumps(manifest,indent=2))
        for name,text in files.items():
            z.writestr(name,text)
        for icon in manifest['icons'].values():
            z.write(root/icon,icon)
