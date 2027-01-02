"""Real browser regression for optional, localized advice and placement isolation."""
import http.server, threading, shutil, json
from pathlib import Path
from playwright.sync_api import sync_playwright

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args): pass

codes=['en','it','ru','es','fr','de','pt','zh','ar','hi','ja']
bank,_=json.JSONDecoder().raw_decode(Path('gate236.js').read_text().split('const bank=',1)[1])
assert set(bank)==set(codes)

with http.server.ThreadingHTTPServer(('127.0.0.1',0), Quiet) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    page=browser.new_page(locale='it-IT',viewport={'width':320,'height':568})
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    page.wait_for_function('window.StudyTips259 && window.Companion257?.ready()')
    tip=page.locator('#study-tips259')
    for i,base in enumerate(codes):
        target=codes[(i+1)%len(codes)]
        print('Checking:',base,'→',target,flush=True)
        page.evaluate('([base,target])=>{Object.assign(state,{base,target,level:"A1",configured:true});levelFilter="A1";home()}',[base,target])
        assert tip.count()==0
        # The profile is a separate destination, reachable from the companion.
        page.evaluate('profile220()')
        menu=page.locator('dialog.profile220[open]').last
        opener=menu.locator('[data-study-tips-open]')
        assert opener.count()==1
        assert opener.inner_text()==page.evaluate('StudyTips259.labels(state.base)[0]')
        opener.click()
        assert tip.is_visible()
        assert tip.get_attribute('dir')==('rtl' if base=='ar' else 'ltr')
        assert tip.get_attribute('lang')==base
        assert tip.locator('#study-tips-desc259').inner_text()==page.evaluate('StudyTips259.labels(state.base)[1]')
        text=tip.locator('.study-tip259');before=text.inner_text()
        assert before
        tip.locator('[data-study-tip-next]').click()
        assert text.inner_text()!=before
        assert tip.evaluate('(d)=>d.scrollWidth<=d.clientWidth+1')
        box=tip.bounding_box()
        assert box['x']>=-1 and box['x']+box['width']<=321
        tip.locator('[data-study-tip-close]').click()
        tip.wait_for(state='detached')
        assert menu.is_visible()
        menu.evaluate('(d)=>d.close()')
        page.locator('dialog.profile220').wait_for(state='detached')
        key='goeasy:tips:'+base
        queue=page.evaluate('(key)=>localStorage.getItem(key)',key)
        # No tip, button, or accidental rotation on intro, questions, or result.
        page.evaluate('Course236.intro()')
        assert page.locator('#target236').count()==1
        page.locator('#target236').select_option(target)
        assert page.locator('.placement236 .primary').count()==1
        assert page.locator('.tip250,.study-tip259,[data-study-tips-open]').count()==0
        page.evaluate('StudyTips259.open();profile220()')
        assert tip.count()==0
        assert page.locator('dialog.profile220 [data-study-tips-open]').count()==0
        page.locator('dialog.profile220[open]').last.evaluate('(d)=>d.close()')
        page.locator('dialog.profile220').wait_for(state='detached')
        page.locator('.placement236 .primary').click()
        for _ in range(6):
            question=page.locator('.placement236[data-question-id]')
            assert question.count()==1
            assert tip.count()==0 and page.locator('.tip250,.study-tip259,[data-study-tips-open]').count()==0
            assert question.locator('.choice[aria-pressed=true]').count()==0
            question.locator('button[onclick$=",-1)"]').click()
        assert page.locator('button[onclick="Course236.accept()"]').count()==1
        assert page.locator('.tip250,.study-tip259,[data-study-tips-open]').count()==0
        assert page.evaluate('(key)=>localStorage.getItem(key)',key)==queue
        page.evaluate('Course236.exit()')
    assert not errors,errors
    print('PASS: 11 interface languages, 11 target languages, 320px dialog, optional next/close, no advice on placement intro, questions or results; queues unchanged.')
    browser.close();server.shutdown()
