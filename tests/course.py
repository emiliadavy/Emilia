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
    assert page.evaluate('state.base') == 'hi'
    result = page.evaluate("""() => {
      const codes = LANGS.map(row=>row[0])
      const stats = {levels:0,topicsTested:0,cards:0,empty:0,duplicates:0,production:0,missing:0}
      for(const base of codes)for(const target of codes){
        if(base===target)continue
        Object.assign(state,{base,target})
        const topics=availableCourse()
        for(const c of topics){
          stats.cards+=c.items.length
          if(!c.items.length)stats.empty++
          const seen=new Set()
          for(const i of c.items){
            if(!native(i)?.trim()||!t(i)?.trim())stats.missing++
            const signature=JSON.stringify([norm(native(i)),norm(t(i))])
            if(seen.has(signature))stats.duplicates++
            seen.add(signature)
          }
        }
        for(const level of ['A1','A2','B1','B2','C1']){
          state.level=level
          const candidates=topics.filter(c=>c.level===level&&c.items.length>=5)
          if(!candidates.length)throw Error([base,target,level])
          for(const topic of candidates){
          active=topic
          stats.topicsTested++
          const bank=questionSet(active.items)
          for(const q of bank)secureOptions225(q)
          const writing=bank.some(q=>['type','order','dictation'].includes(q.kind))
          if(['ja','zh','hi','ar','ru'].includes(target)&&['A1','A2'].includes(level)){
            if(writing)stats.production++
          }else if(!writing)throw Error('Missing writing '+[base,target,level])
          }
          stats.levels++
        }
      }
      return stats
    }""")
    print(result,errors)
    assert result['levels']==550 and not errors
    assert not any(result[k] for k in ('empty','duplicates','production','missing'))
    browser.close()
    server.shutdown()
