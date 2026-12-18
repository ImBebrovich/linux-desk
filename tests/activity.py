"""Browser integration test: run with Python Playwright and Chromium installed."""
from pathlib import Path
from playwright.sync_api import sync_playwright


with sync_playwright() as pw:
    browser = pw.chromium.launch()
    page = browser.new_page(locale='ru', timezone_id='Europe/Berlin')
    page.set_default_timeout(5000)
    page.clock.install(time='2026-03-28T17:59:00Z')
    page.add_init_script('''
        window.alerts = [];
        window.Notification = class {
          static permission = 'default';
          static async requestPermission() { this.permission='granted'; }
          constructor(title, options) { alerts.push(options.body); }
        };
    ''')
    page.goto((Path(__file__).resolve().parents[1] / 'web/index.html').as_uri())
    assert page.inner_text('#streak') == '1 день подряд'
    page.reload()
    assert page.inner_text('#streak') == '1 день подряд'
    assert page.evaluate('Notification.permission') == 'default'
    assert page.evaluate('getComputedStyle(document.querySelector("h1")).userSelect') == 'none'
    assert page.evaluate('getComputedStyle(document.querySelector("#search")).userSelect') == 'text'
    assert not page.evaluate('document.querySelector("nav a").dispatchEvent(new Event("dragstart",{bubbles:true,cancelable:true}))')
    page.click('#streak')
    page.check('#daily')
    page.fill('#at', '19:00')
    with page.expect_download() as download:
        page.click('#calendar')
    event = download.value.path().read_text()
    assert 'DTSTART:20260328T190000' in event and 'RRULE:FREQ=DAILY' in event
    page.click('#store')
    page.clock.fast_forward(65000)
    page.wait_for_function('alerts.length === 1')
    page.clock.fast_forward(60000)
    assert page.evaluate('alerts.length') == 1
    page.clock.fast_forward(23 * 3600000)
    page.click('#streak')
    assert page.inner_text('#streak') == '2 дня подряд'
    page.uncheck('#daily')
    page.click('#store')
    page.clock.fast_forward(48 * 3600000)
    page.click('#streak')
    assert page.inner_text('#streak') == '1 день подряд'
    assert 'Рекорд: 2' in page.inner_text('#record')
    assert not page.is_checked('#daily')
    page.click('#dismiss')
    page.emulate_media(reduced_motion='reduce')
    levels = []
    for _ in range(8):
        levels.append(page.eval_on_selector('#fire-level', 'el=>parseFloat(el.style.clipPath.slice(6))'))
        page.clock.fast_forward(86400000)
        page.keyboard.press('Escape')
    assert all(a > b for a,b in zip(levels[:6],levels[1:7]))
    assert levels[6] == levels[7]
    page.evaluate('''() => {
        for (const c of chapters.slice(1)) done.add(c.id);
        save();render();
    }''')
    page.get_by_role('button',name='APT',exact=True).click()
    assert page.is_visible('#graduation')
    assert page.locator('#seal i').count() == 0
    page.click('#diplomas')
    page.wait_for_url('**#progress')
    assert page.locator('nav .checkmark').count() == 42
    page.click('.brand')
    page.get_by_role('button',name='APT',exact=True).click()
    assert not page.is_visible('#graduation')
    browser.close()
