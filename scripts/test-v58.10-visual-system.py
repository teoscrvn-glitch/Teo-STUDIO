from pathlib import Path
import re
ROOT=Path(__file__).resolve().parents[1]
front=ROOT/'frontend'
css=front/'assets/css/teo-visual-system.css'
js=front/'assets/js/teo-visual-system.js'
assert css.exists() and css.stat().st_size>9000, 'visual system CSS missing or unexpectedly small'
assert js.exists() and js.stat().st_size>1800, 'visual system JS missing or unexpectedly small'
c=css.read_text(); j=js.read_text()
for skin in ['home','share','master','studio','seller','download','note','wallet','earn','free','rental','product','legal','builder','ai']:
    assert f'data-teo-skin="{skin}"' in c, f'missing CSS skin: {skin}'
    assert f"'{skin}'" in j, f'missing JS mapping: {skin}'
assert 'prefers-reduced-motion:reduce' in c and 'prefers-reduced-motion: reduce' in j
assert '(hover: hover) and (pointer: fine)' in j
assert 'const max=4.2' in j, '3D tilt must stay subtle'
assert 'length>=8' in j, '3D tilt must be capped to eight elements'
assert 'WebGL' not in j and 'three.js' not in j.lower(), 'heavy 3D engine must not be added'
assert 'https://' not in j and 'http://' not in j, 'visual behavior must not request remote scripts'
htmls=list(front.glob('*.html'))
assert htmls, 'no frontend HTML pages found'
for p in htmls:
    s=p.read_text()
    if p.name == 'index.html':
        # Homepage is migrated to the V61 bundle; preserve foundation source order in the bundle.
        assert 'core-home-v61.css?v=60.9' in s and 'shell-v61.css?v=60.9' in s, 'index.html missing V61 page bundle/shell'
        bundle=(front/'assets/css/core-home-v61.css').read_text()
        for asset in ['BEGIN tokens.css', 'BEGIN components.css', 'BEGIN motion.css', 'BEGIN page-home.css']:
            assert asset in bundle, f'home CSS bundle missing {asset}'
        assert 'teo-visual-system.css?v=60.9' not in s and 'teo-visual-system.js?v=60.9' not in s, 'index.html must not load legacy visual system after migration'
    elif p.name == 'account.html':
        # Account migration bundles its prior CSS sequence without dropping page skins.
        assert 'core-account-v61.css?v=60.9' in s and 'shell-v61.css?v=60.9' in s, 'account.html missing V61 page bundle/shell'
        bundle=(front/'assets/css/core-account-v61.css').read_text()
        assert 'BEGIN teo-visual-system.css' in bundle and 'teo-visual-system.js?v=60.9' in s, 'account visual system must remain wired after bundling'
    elif p.name == '2.html':
        bundle=(front/'assets/css/core-2-v62.css').read_text()
        for asset in ['BEGIN teo-visual-system.css', 'BEGIN teo-experience.css', 'BEGIN community-dock.css', 'BEGIN performance-guard.css', 'BEGIN catalog-mobile-v609.css']:
            assert asset in bundle, f'2.html V62 CSS bundle missing {asset}'
        assert 'teo-visual-system.js?v=60.9' in s, '2.html visual system JS must remain wired'
    elif p.name == 'intro.html':
        bundle=(front/'assets/css/core-intro-v62.css').read_text()
        for asset in ['BEGIN teo-visual-system.css', 'BEGIN teo-experience.css', 'BEGIN community-dock.css', 'BEGIN performance-guard.css']:
            assert asset in bundle, f'intro.html V62 CSS bundle missing {asset}'
        assert 'teo-visual-system.js?v=60.9' in s, 'intro.html visual system JS must remain wired'
    elif p.name in {'detail.html', 'product-detail-view.html'}:
        # Step 2 migration: new page-specific design replaces legacy visual CSS.
        for asset in ['detail-foundation.css?v=60.9', 'membership-commerce.css?v=60.9', 'page-detail.css?v=60.9']:
            assert asset in s, f'{p.name} missing redesigned asset: {asset}'
        css_refs = re.findall(r'href="([^"]+\.css[^"]*)"', s)
        assert len(css_refs) == 3, f'{p.name} must stay within the 3-file CSS budget'
        for legacy in ['style.css', 'teo-experience.css', 'pre-public-polish.css', 'v60-theme.css', 'patch-v604.css']:
            assert legacy not in s, f'{p.name} still loads legacy stylesheet {legacy}'
        assert 'teo-visual-system.css?v=60.9' not in s, f'{p.name} must not load legacy visual CSS after migration'
    else:
        assert 'teo-visual-system.css?v=60.9' in s, f'{p.name} missing legacy visual CSS before its migration'
        assert 'teo-visual-system.js?v=60.9' in s, f'{p.name} missing legacy visual JS before its migration'
for asset in ['visual-home.svg','visual-share.svg','visual-admin.svg','visual-studio.svg','visual-download.svg','visual-wallet.svg','visual-earn.svg','visual-builder.svg','visual-ai.svg']:
    assert (front/'assets/img/teo'/asset).exists(), f'missing local page artwork: {asset}'
print(f'PASS: V58.10 visual system is wired into {len(htmls)} frontend pages; page skins, reduced-motion, capped depth and no heavy 3D dependency verified.')
