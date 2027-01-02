"""Browser integration: all 110 directions, all five bands, and false-positive regression."""
import http.server, threading, shutil, json
from pathlib import Path
from playwright.sync_api import sync_playwright

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args): pass

bank,_=json.JSONDecoder().raw_decode(Path('gate236.js').read_text().split('const bank=',1)[1])
codes=list(bank)
with http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet) as server,sync_playwright() as pw:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    page=browser.new_page(locale='ru-RU',viewport={'width':320,'height':568})
    errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    page.wait_for_function('window.Course236 && typeof Placement260 !== "undefined"')
    # Real French interaction after a previously inflated B2 recommendation:
    # four successful multiple-choice items cannot compensate for missing written knowledge.
    page.evaluate("""() => {
        Object.assign(state,{base:'ru',target:'fr',configured:true,level:'B2'});
        state.route236??={};state.route236.fr={entry:3,legacy:['colors'],completed:['colors']};
        state.pathScores??={};state.pathScores['fr:colors~master']=100;
        Course236.intro()
    }""")
    page.locator('#target236').select_option('fr')
    page.locator('.placement236 .primary').click()
    for _ in range(6):
        root=page.locator('.placement236[data-question-id]')
        item=int(root.get_attribute('data-question-id'))
        assert item<6
        assert root.locator('.choice[aria-pressed=true]').count()==0
        assert page.locator('.tip250,.study-tip259,[data-study-tips-open]').count()==0
        if root.get_attribute('data-kind')=='written':
            field=root.locator('#placement-answer260')
            assert field.input_value()==''
            assert field.get_attribute('autocorrect')=='off'
            root.locator('button[onclick$=",-1)"]').click()
        else:
            root.get_by_role('button',name=bank['fr'][item][1],exact=True).click()
            page.wait_for_function('(old)=>document.querySelector(".placement236[data-question-id]")?.dataset.questionId!==String(old)',arg=item)
    assert page.locator('[data-placement-level]').get_attribute('data-placement-level')=='A1'
    page.locator('button[onclick="Course236.accept()"]').click()
    assert page.evaluate("state.route236.fr.entry===0 && state.level==='A1' && state.route236.fr.completed.includes('colors') && state.pathScores['fr:colors~master']===100")
    print('PASS: French multiple-choice-only answers do not confirm A1; retake lowers obsolete B2 placement and preserves progress.',flush=True)
    # Exercise production flow directly in the browser: each source and target,
    # including ordering, written grading, prior/next level gating, and localization.
    # Run one source at a time to keep execution bounded and show progress in CI.
    totals={'pairs':0,'bands':0,'questions':0,'written':0,'order':0}
    for base in codes:
        stats=page.evaluate("""({base,bank,codes})=>{
          const out={pairs:0,bands:0,questions:0,written:0,order:0}
          const check=(v,m)=>{if(!v)throw Error(base+': '+m)}
          for(const target of codes){
            if(base===target)continue
            Object.assign(state,{base,target,configured:true})
            Course236.intro();document.getElementById('target236').value=target;Course236.beginTest()
            const seen=new Set()
            for(let step=0;step<30;step++){
              const root=document.querySelector('.placement236[data-question-id]')
              check(root,'Missing question '+target+' '+step)
              const id=+root.dataset.questionId,band=Math.floor(id/6),slot=id%6,kind=root.dataset.kind
              check(band===Math.floor(step/6),'Incorrect level progression')
              check(!seen.has(id),'Repeated question')
              seen.add(id);out.questions++
              if(step%6===0)out.bands++
              check(!document.querySelector('.tip250,.study-tip259,[data-study-tips-open]'),'Advice present in test')
              check(!root.querySelector('[aria-pressed="true"]'),'Preselected answer')
              if(kind==='written'){
                const input=root.querySelector('input')
                check(input&&input.value===''&&input.lang.startsWith(target),'Written input missing or wrong language')
                check(root.querySelector('label').textContent===Placement260.labels[base][0],'Unlocalized input')
                input.value=Placement260.row(target,band,slot-4)[1]
                Course236.submitWritten(id);out.written++
              }else{
                const row=bank[target][band*4+slot]
                const choices=[...root.querySelectorAll('.choice')]
                check(choices.length===4,'Missing choices')
                if(kind==='order'){
                  const values=choices.map(c=>c.textContent.trim())
                  for(const part of row.slice(1)){
                    const k=values.indexOf(part)
                    check(k>=0,'Missing ordering part')
                    Course236.pick(choices[k],id,k)
                  }
                  Course236.submitOrder();out.order++
                }else{
                  const index=choices.findIndex(c=>c.textContent.trim()===row[1])
                  check(index>=0,'Missing correct response')
                  Course236.answer(id,index)
                }
              }
            }
            check(document.querySelector('[data-placement-level]')?.dataset.placementLevel==='C1','Perfect performance did not reach C1')
            check(document.querySelectorAll('.placement-result260').length===5,'Result incomplete')
            check(!document.querySelector('.tip250,.study-tip259,[data-study-tips-open]'),'Advice on result')
            out.pairs++
          }
          return out
        }""",{'base':base,'bank':bank,'codes':codes})
        for key in totals:totals[key]+=stats[key]
        print(base,stats,flush=True)
    assert totals=={'pairs':110,'bands':550,'questions':3300,'written':1100,'order':110},totals
    # Back and restart: previous answer is replaced, not double counted.
    page.evaluate("""() => {
        Object.assign(state,{base:'ru',target:'fr',configured:true});Course236.intro();Course236.beginTest();
        let id=+document.querySelector('.placement236').dataset.questionId;
        Course236.answer(id,-1);Course236.previous();
        if(+document.querySelector('.placement236').dataset.questionId!==id)throw Error('Previous question not restored')
        window.confirm=()=>true;Course236.restart();
        if(document.querySelector('.placement236 .progress').getAttribute('aria-valuenow')!=='0')throw Error('Restart retained answers')
    }""")
    assert not errors,errors
    print('PASS:',totals,'restart/previous, no selected answers or advice; no JS errors.',flush=True)
    browser.close();server.shutdown()
