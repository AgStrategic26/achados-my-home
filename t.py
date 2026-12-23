import asyncio
from playwright.async_api import async_playwright
P=open('senha.txt').read().strip()
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();errs=[];c=await b.new_context(viewport={'width':390,'height':844},accept_downloads=True);g=await c.new_page();g.on('pageerror',lambda e:errs.append(str(e)))
    await g.goto('http://localhost:8123/');await g.screenshot(path='login.png')
    await g.fill('#s','errada');await g.click('button');await g.wait_for_function("document.getElementById('m').textContent.includes('incorreta')");print('senha errada barrada')
    await g.fill('#s',P);await g.click('button');await g.wait_for_selector('#cols .card',timeout=20000);print(await g.inner_text('#lojas'))
    await g.screenshot(path='dentro.png');await g.click('#minerar');print(await g.inner_text('#aviso'))
    await g.click('nav [data-tab=criar]');await g.wait_for_timeout(500)
    async with g.expect_download() as d: await g.click('#baixar')
    print('baixou',(await d.value).suggested_filename)
    await g.click('nav [data-tab=result]');await g.fill('#rc','7');await g.click('#fres button');await g.wait_for_timeout(200)
    await g.reload();await g.wait_for_selector('#cols .card',timeout=20000);print('lembrou a senha; resultados salvos:',await g.evaluate("localStorage.getItem('radar-achados:resultados')"))
    print(errs);await b.close()
asyncio.run(m())
