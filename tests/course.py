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
      const stats = {levels:0,topicsTested:0,cards:0,empty:0,duplicates:0,production:0,missing:0,semanticDuplicates:0,themeChecks:0,shortTopics:0}
      for(const base of codes)for(const target of codes){
        if(base===target)continue
        Object.assign(state,{base,target})
        const topics=availableCourse()
        const byId=new Map(topics.map(c=>[c.id,c]))
        const english=id=>byId.get(id).items.map(i=>topicKey225(i.text.en))
        for(const [id,forbidden] of Object.entries({greetings:['screen'],transport:['hospital','cinema'],banking:['exam','an exam']})){
          if(forbidden.some(w=>english(id).includes(topicKey225(w))))throw Error('Off-topic audit card '+[base,target,id])
        }
        const foodTopics=['food','breakfast','v14-snacks','fruit'].map(id=>english(id).sort().join('|'))
        if(new Set(foodTopics).size!==4)throw Error('Identical food topic decks '+[base,target])
        for(const id of ['petsvet','weatherplans','problem','transportpolicy','futures']){
          if(byId.get(id).items.length<7)throw Error('Undersized corrected topic '+[base,target,id])
        }
        stats.themeChecks++
        for(const c of topics){
          if(c.items.length<5)stats.shortTopics++
          const concepts=new Set()
          for(const i of c.items){const k=topicKey225(i.text.en);if(concepts.has(k))stats.semanticDuplicates++;concepts.add(k)}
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
    assert result['themeChecks']==110
    assert not any(result[k] for k in ('empty','duplicates','production','missing','semanticDuplicates','shortTopics'))
    browser.close()
    server.shutdown()
