"""Run from repository root with Python Playwright and system Chromium."""
import http.server
import threading
import shutil
from playwright.sync_api import sync_playwright

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

with http.server.ThreadingHTTPServer(('127.0.0.1', 0), Quiet) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(locale='hi-IN', viewport={'width': 360, 'height': 740})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    page.set_default_timeout(4000)
    page.evaluate("""() => {
      for(const [code,answer,value,expected] of [
        ['en','a tree','tree',true],['en','I’m fine','I am fine',true],
        ['en','centre','center',true],['hi','ख़र्च','खर्च',true],
        ['hi','हूँ','हूं',true],['en','I am fine','I am not fine',false]
      ]){
        state.target=code
        const item={text:{en:answer}}
        if(answer225({kind:'type',item,answer},value,-1)!==expected)throw Error(value)
      }
      state.target='ja'
      Course236.intro()
      Course236.beginTest()
    }""")
    while page.locator('.placement236[data-kind=written]').count():
        page.locator('.placement236 button[onclick$=",-1)"]').click()
    choices = page.locator('.choice')
    assert choices.count() >= 2
    assert all(v=='false' for v in choices.evaluate_all("els=>els.map(e=>e.getAttribute('aria-pressed'))"))
    choices.first.click()
    page.wait_for_timeout(350)
    assert page.locator('.choice[aria-pressed=true]').count() == 0
    for width,height in [(360,740),(320,568),(1024,768)]:
        page.set_viewport_size(dict(width=width,height=height))
        for base,target in [('hi','ja'),('ar','en'),('de','zh')]:
            page.evaluate("""([base,target])=>{
              Object.assign(state,{base,target,level:'A1'})
              active=availableCourse().find(c=>c.id==='colors')
              startMatch()
            }""",[base,target])
            grid=page.locator('.match-grid')
            assert grid.count(), (width,base,target,page.evaluate('page'))
            box=grid.bounding_box()
            assert box['y']+box['height']<=height+1 and box['y']>=0, box
            left=grid.locator('.matching').first.locator('button').first
            assert left.get_attribute('lang').startswith(target)
            left.click()
            assert left.get_attribute('aria-pressed')=='true'
    page.evaluate("""() => {
      Object.assign(state,{base:'hi',target:'en',level:'A1'})
      const item=availableCourse().find(c=>c.id==='colors').items[0]
      active={id:'colors',items:[item]}
      window.SpeechRecognition=class {
        start(){this.onresult({results:[[{transcript:t(item)}]]});this.onend()}
      }
      window.confirm=()=>true
      startSpeaking()
      recognise225()
      const status=document.getElementById('voice-status')
      if(!status.textContent.startsWith('✓'))throw Error(status.textContent)
      status.querySelector('button').click()
      if(!state.memory[key(item)])throw Error('Missing review')
      window.SpeechRecognition=window.webkitSpeechRecognition=undefined
      showSpeaking()
      if(document.querySelector('[onclick="recognise225()"]')||!document.getElementById('record'))throw Error('Recording fallback')
    }""")
    page.wait_for_function("!!navigator.serviceWorker.controller", timeout=15000)
    page.context.set_offline(True)
    page.reload()
    assert page.evaluate("state.base==='hi' && state.target==='en' && Object.keys(state.memory).length>0 && availableCourse().length>0")
    assert not errors, errors
    print('Passed grading, placement, matching, simulated speech, review and offline reload')
    browser.close()
    server.shutdown()
