"""Browser and material isolation regression for the companion wardrobe."""
import http.server, threading, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args): pass
with http.server.ThreadingHTTPServer(('127.0.0.1',0), Quiet) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    page=browser.new_page(locale='it-IT',viewport={'width':390,'height':844})
    failures=[];page.on('pageerror',lambda e:failures.append(str(e)))
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    page.wait_for_function('window.Companion257?.ready()')
    assert page.evaluate('PULSE_AVATARS.map(x=>x[0])')==['maya','kai','chameleon','yorkie']
    # Pixel-level proof: colour change may alter pixels only in its exclusive source mask.
    result=page.evaluate('''() => {
      let checks=0,changedPixels=0;
      for(const id of ['maya','kai','chameleon','yorkie'])for(let style=0;style<(id==='maya'||id==='kai'?3:1);style++){
        const p=Companion257.preferences(id);p.style=style;
        const index=id==='maya'?style:id==='kai'?3+style:id==='chameleon'?6:7;
        const s=Companion257.source(index),original=Companion257.recolor(s.art.data,s.mask.data,id,p);
        const material={hair:1,skin:2,outfit:3,bottom:4,shoes:5,bandana:6};
        for(const [k,m] of Object.entries(material)){
          if(!(k in p)||k==='bottom'&&id==='maya'&&style===2)continue;
          const q={...p,[k]:k==='hair'?2:k==='skin'?3:1};
          const output=Companion257.recolor(s.art.data,s.mask.data,id,q);let count=0;
          for(let i=0;i<original.length;i+=4)if(original[i]!==output[i]||original[i+1]!==output[i+1]||original[i+2]!==output[i+2]){
            if(Math.round(s.mask.data[i]/32)!==m)throw Error('Bleed '+[id,style,k,i]);count++;
          }
          if(count<100)throw Error('Invisible material '+[id,style,k,count]);checks++;changedPixels+=count;
        }
      }return {checks,changedPixels}
    }''')
    assert result['checks']==31,result
    print('Isolated material checks:',result)
    # Independent visual landmarks (not derived from the mask labels) and
    # actual raster accessory coverage/fabric variation in every human pose.
    landmark_test=Path('tests/wardrobe-landmarks.js').read_text()
    report=page.evaluate('() => ('+landmark_test+')(Companion257)')
    assert report['landmarks']>=50 and report['isolations']>=125 and report['accessoryChecks']==12,report
    print('Wardrobe visual landmarks:',report)
    dialog=page.locator('#companion-picker22')
    page.evaluate('showCompanionPicker22()');dialog.wait_for()
    assert dialog.locator('[data-choice257]').count()==4
    assert dialog.get_by_role('button',name='Emilia').count()==1
    dialog.locator('[data-choice257=maya]').click()
    assert dialog.locator('[data-field257=style]').get_attribute('aria-pressed')=='true'
    before=page.evaluate('Companion257.preferences("maya")')
    dialog.locator('[data-field257=hair]').click();dialog.locator('[data-option257="2"]').click()
    after=page.evaluate('Companion257.preferences("maya")')
    assert after==dict(before,hair=2),(before,after)
    assert dialog.locator('.wardrobe-preview257 img').count()==1
    dialog.locator('[data-field257=skin]').click();dialog.locator('[data-option257="3"]').click()
    assert page.evaluate('Companion257.preferences("maya")')==dict(after,skin=3)
    dialog.locator('[data-field257=style]').click();dialog.locator('[data-option257="2"]').click()
    assert dialog.locator('[data-field257=bottom]').count()==0
    dialog.locator('[data-field257=accessory]').click();dialog.locator('[data-option257="2"]').click()
    assert dialog.locator('[data-field257=scarf]').count()==1
    dialog.locator('[data-field257=shoes]').click();dialog.locator('[data-option257="3"]').click()
    page.screenshot(path='/tmp/goeasy-wardrobe-desktop.png')
    # Full body preview stays visible as control options scroll, without horizontal clipping.
    for w,h in [(320,568),(390,844),(1024,768)]:
        page.set_viewport_size({'width':w,'height':h})
        stage=dialog.locator('.wardrobe-preview257').bounding_box(); box=dialog.bounding_box();footer=dialog.locator('footer').bounding_box()
        assert stage and stage['height']>=140,(w,h,stage)
        assert stage['y']+stage['height']<=footer['y'],(w,h,stage,footer)
        assert box['x']>=-1 and box['x']+box['width']<=w+1,(w,h,box)
        assert dialog.evaluate('(d)=>d.scrollWidth<=d.clientWidth+1')
        if w==320:page.screenshot(path='/tmp/goeasy-wardrobe-mobile.png')
    saved=page.evaluate('Companion257.preferences("maya")')
    dialog.locator('[data-choice257=yorkie]').click();assert dialog.locator('[data-field257=bandana]').count()==1
    dialog.locator('[data-option257="2"]').click();dialog.locator('[data-choice257=maya]').click()
    assert page.evaluate('Companion257.preferences("maya")')==saved
    dialog.locator('footer button').click();assert dialog.count()==0
    assert page.evaluate('state.avatar')=='maya'
    page.reload();page.wait_for_function('window.Companion257?.ready()')
    assert page.evaluate('Companion257.preferences("maya")')==saved
    # The same editor, optional continue and translated controls for all 11 learner languages.
    for code in ['en','it','ru','es','fr','de','pt','zh','ar','hi','ja']:
        page.evaluate('(code)=>{state.base=code;header();showCompanionPicker22()}',code)
        assert dialog.locator('[data-choice257]').count()==4
        assert dialog.locator('[data-field257=hair]').inner_text()==page.evaluate("Companion257.label('hair')")
        assert dialog.locator('footer button').is_visible()
        assert dialog.get_attribute('dir')==('rtl' if code=='ar' else 'ltr')
        dialog.locator('footer button').click()
    page.evaluate('state.base="it";profile220()')
    assert page.get_by_role('button',name='Personalizza personaggio').is_visible()
    page.get_by_role('button',name='Personalizza personaggio').click()
    assert dialog.is_visible()
    assert dialog.locator('[data-field257=outfit]').get_attribute('aria-pressed')=='true'
    print('Four characters; all 11 locales; live colours, optional continue, profile menu, persistent preferences; tested 320/390/1024 px.')
    assert not failures,failures
    browser.close();server.shutdown()
