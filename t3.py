import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();errs=[];c=await b.new_context(viewport={'width':390,'height':844});g=await c.new_page();g.on('pageerror',lambda e:errs.append(str(e)));g.on('response',lambda r:print(r.status,r.url) if r.status>399 else 0)
    await g.goto('http://localhost:8131/');await g.wait_for_selector('#cols .card');print((await g.inner_text('#lojas')).replace('\n',' '))
    await g.click('nav [data-tab=result]');await g.fill('#rc','7')
    print(await g.evaluate("[...document.querySelectorAll('#fres input,#fres select')].map(i=>[i.id,i.value,i.checkValidity()])"),await g.inner_text('#fres button >> nth=-1'))
    await g.click('#fres button');await g.wait_for_timeout(400);print(await g.evaluate("Object.keys(localStorage)"),await g.evaluate("localStorage.getItem('radar-achados:resultados')"))
    print(errs);await b.close()
asyncio.run(m())
