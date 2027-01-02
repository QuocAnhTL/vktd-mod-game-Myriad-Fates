"""Rebuild the single game entry from the three versioned upstream snapshots."""
import json, re
from pathlib import Path
root = Path(__file__).resolve().parent
VERSION = re.search(r"^version:\s*(\S+)", (root.parent / 'mod.yaml').read_text(encoding='utf-8'), re.M).group(1)
parts = ["(function () {\n'use strict';\nlet readCustomNpcPortrait,mountCreationPill;\n"]
ITEM_IDS = [m for f in sorted((root.parent/'content'/'items').glob('*.yaml')) for m in re.findall(r'(?m)^- id:\s*(item\.\w+)', f.read_text(encoding='utf-8'))]
assert len(ITEM_IDS) > 50 and len(set(ITEM_IDS)) == len(ITEM_IDS)
parts.append((root/'notice.js.part').read_text(encoding='utf-8').replace('__VKT_VERSION__', VERSION).replace('__VKT_ITEM_IDS__', ' '.join(ITEM_IDS)))
for name, variable, marker in [
    ('base','base','window.tuTienMods.push('),
    ('ta_mach','taMach','(window.tuTienMods ??= []).push('),
    ('khai_tong','khaiTong','(window.tuTienMods ??= []).push('),
    ('am_thuc','amThuc','(window.tuTienMods ??= []).push('),
]:
    source = (root / (name+'.js.part')).read_text()
    assert source.count(marker)==1, 'Upstream loader changed: '+name
    source=source.replace(marker, 'capture(')
    if name=='base':
        for tag,filename in [('  // __PET_PAINT__','tranh_ca_nhan'),('  // __PILL__','tao_hoa_dan'),('  // __BAN__','ngu_linh_bau_ban')]:
            assert source.count(tag)==1
            source=source.replace(tag,(root/(filename+'.js.part')).read_text(encoding='utf-8'))
        source = source.replace('  capture({', "  readCustomNpcPortrait = id => vkt36ImageOf('npc', id);\n  capture({", 1)
        source=source.replace('2.0.0-beta.2-rc.30',VERSION)
        # Tranh TD120 đặt trong ui/ thì tự được đăng ký: thêm lô mới chỉ cần chép tệp vào ui/ rồi dựng lại.
        assert source.count('__VKT_TD120_LOCAL__')==1
        source=source.replace('__VKT_TD120_LOCAL__', json.dumps(sorted(p.name for p in (root.parent/'ui').glob('td120_*.webp'))))
        # Lời kể ba ngôn ngữ được đóng cùng mã, không có yêu cầu mạng khi tương tác.
        stories = json.loads((root/'loi_ke_tuong_tac_moi.json').read_text(encoding='utf-8'))
        assert source.count('__VKT_PET_STORIES__') == 1
        source = source.replace('__VKT_PET_STORIES__', json.dumps(stories, ensure_ascii=False))
        ban = json.loads((root/'loi_ke_ngu_linh.json').read_text(encoding='utf-8'))
        assert source.count('__VKT_BAN_STORIES__') == 1
        source = source.replace('__VKT_BAN_STORIES__', json.dumps(ban, ensure_ascii=False, separators=(',', ':')))
        anchor = '          // The HUD may clip a mod panel.'
        assert source.count(anchor) == 1, 'Tiên Tài panel mount changed'
        source = source.replace(anchor, '          installModuleShortcut(el, mod.ui, mod.options);\n          vkt36InstallArtShortcut(el, mod.ui);\n          installVkt39HubShortcut(el);\n' + anchor)
        old_dock = "el.querySelectorAll('button')[0]?.addEventListener('click', () => mod.ui.openPanel('bang_tien_tai'));"
        assert source.count(old_dock)==1, 'Tiên Duyên dock changed'
        source=source.replace(old_dock,"el.querySelectorAll('button')[0]?.addEventListener('click', () => (window.vktTienDuyenHub?.open || (() => mod.ui.openPanel('bang_tien_tai')))());")
        source=source.replace('>Mở Tiên Tài</button>', '>Mở Trung tâm Tiên Duyên</button>')
        tabs = '    const nativeTabs = () => {'
        assert source.count(tabs) == 1, 'Ngự Linh tab lookup changed'
        source = source.replace(tabs, tabs + '\n' + (root/'familiar_tabs.js.part').read_text())
        old_layout = '@media(min-width:630px){.vkt-ui-tabs{grid-template-columns:repeat(4,minmax(0,1fr))}}'
        assert source.count(old_layout) == 1, 'Tiên Tài tab layout changed'
        source = source.replace(old_layout, '.vkt-panel{container:tdpanel / inline-size}.vkt-panel .vkt-ui-tabs button{white-space:normal;overflow:visible;overflow-wrap:anywhere}@container tdpanel (min-width:490px){.vkt-ui-tabs{grid-template-columns:repeat(4,minmax(0,1fr))}}')
    parts.extend(['let '+variable+';\n', '(function(capture){\n',source,
                  '\n})(entry => { '+variable+' = entry; });\n'])
parts.append((root/'module_menu.js.part').read_text())
parts.append((root/'rc37_extensions.js.part').read_text())
update_src = (root/'update_check.js.part').read_text(encoding='utf-8')
update_cfg = json.loads((root/'update_config.json').read_text(encoding='utf-8'))
update_src = update_src.replace('__VKT_UPDATE_CONFIG__', json.dumps(update_cfg, ensure_ascii=False)).replace('__VKT_VERSION__', VERSION)
parts.append(update_src)
parts.append((root/'polls.js.part').read_text(encoding='utf-8'))
parts.append((root/'tu_lam_mod.js.part').read_text(encoding='utf-8'))
parts.append((root/'nghi_su.js.part').read_text(encoding='utf-8'))
parts.append((root/'tang_phuong.js.part').read_text(encoding='utf-8'))
parts.append((root/'goi_y_cong_phap.js.part').read_text(encoding='utf-8'))
# Thêm lối vào trước Ngự Trù, giữ nguyên phần còn lại của trung tâm trên nhánh ghép.
hub = (root/'rc39_hub.js.part').read_text(encoding='utf-8')
anchor = "      {id:'kitchen',"
assert hub.count(anchor) == 1, 'Tu luyện menu changed'
parts.append(hub.replace(anchor, "      vktTechniqueGuide.menu(),\n"+anchor))
i18n_src = (root/'i18n.js.part').read_text(encoding='utf-8')
i18n_data = (root/'i18n_data.json').read_text(encoding='utf-8')
assert i18n_src.count('__VKT_I18N_DATA__')==1
parts.append(i18n_src.replace('__VKT_I18N_DATA__', json.dumps(i18n_data, ensure_ascii=False)))
parts.extend([(root/'compose.js.part').read_text(),'\n})();\n'])
RC_LABEL = 'RC' + (re.search(r'rc\.(\d+)', VERSION).group(1) if re.search(r'rc\.(\d+)', VERSION) else VERSION)
# RC103: ghi chú đầu tệp cho người làm mod con và trợ lý AI của họ.
note = (root/'ghi_chu_mod_con.txt').read_text(encoding='utf-8').replace('__VERSION__', RC_LABEL)
assert note.count('*/') == 1 and note.rstrip().endswith('*/'), 'Ghi chú đầu tệp bị đóng sớm'
(root.parent/'main.js').write_text(note + ''.join(parts).replace('__VKT_RC__', RC_LABEL))  # nhãn RC tự theo mod.yaml

# RC103: LAM_MOD_CON.md dựng từ bản mẫu, nên phiên bản, danh sách vật phẩm và mã mẫu luôn khớp với mod.
def guide():
    base = (root/'base.js.part').read_text(encoding='utf-8')
    fw = re.search(r"schema:FRAMEWORK_SCHEMA,version:'([\d.]+)'", base).group(1)
    ids = re.search(r'FRAMEWORK_RESIDENCE_ZONE_IDS = new Set\(\[(.*?)\]', base).group(1).replace("'", '').split(',')
    zones = [f"`{z}` ({re.search(z + r":Object.freeze\(\{name:'([^']+)'", base).group(1)})" for z in ids]
    rows = []
    for f in sorted((root.parent/'content'/'items').glob('*.yaml')):
        for block in re.split(r'(?m)^- ', f.read_text(encoding='utf-8'))[1:]:
            get = lambda k: (re.search(r'(?m)^\s*' + k + r':\s*(.+?)\s*$', block) or [None, ''])[1].strip('\'"')
            rows.append((get('id'), get('ten')))
    assert len(rows) > 50 and all(a.startswith('item.') and b for a, b in rows), 'Đọc danh sách vật phẩm hỏng'
    sample = root.parent/'mau_mod_con'/'so_tay_linh_thu'
    second = root.parent/'mau_mod_con'/'qua_linh_thu'
    text = (root/'LAM_MOD_CON.mau.md').read_text(encoding='utf-8')
    for k, v in {'VERSION': VERSION, 'FW': fw, 'ZONES': ', '.join(zones),
                 'ITEMS': '| Mã | Tên |\n|---|---|\n' + '\n'.join(f'| `{a}` | {b} |' for a, b in rows),
                 'MAU2_YAML': (second/'mod.yaml').read_text(encoding='utf-8').rstrip(),
                 'MAU2_ITEM': (second/'content'/'items'/'nguyet_nha_boi.yaml').read_text(encoding='utf-8').rstrip(),
                 'MAU2_JS': (second/'main.js').read_text(encoding='utf-8').rstrip(),
                 'MAU_YAML': (sample/'mod.yaml').read_text(encoding='utf-8').rstrip(),
                 'MAU_JS': (sample/'main.js').read_text(encoding='utf-8').rstrip()}.items():
        assert text.count('{{'+k+'}}') == 1, k
        text = text.replace('{{'+k+'}}', v)
    return text
(root.parent/'LAM_MOD_CON.md').write_text(guide(), encoding='utf-8')
